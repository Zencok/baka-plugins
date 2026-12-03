/**
 * BakaMusic 插件下载接口
 * 功能: 下载插件文件并动态生成请求处理器，按音源配置注入请求逻辑和音质
 */

const fs = require('fs');
const path = require('path');
const { distributionBaseUrl } = require('../../functions/distribution-url');
const {
  SOURCE_CONFIG,
  FREE_PLUGINS,
  DEFAULT_SOURCE,
  resolveSourceId,
  isSourcePlugin,
  sourceSupportsPlugin,
  getQualityOverride,
} = require('../../functions/source-config');

/**
 * 验证插件文件名（防止路径遍历攻击）
 */
function isValidPluginName(pluginName) {
  return pluginName &&
    pluginName.endsWith('.js') &&
    !pluginName.includes('..') &&
    !pluginName.includes('/') &&
    !pluginName.includes('\\');
}

/**
 * 读取插件文件
 */
function readPluginFile(pluginName) {
  const pluginPath = process.env.IN_EDGE_ONE ? path.join('included_files', 'plugins', pluginName) : path.join('..', 'plugins', pluginName);
  console.log(`Attempting to read plugin from: ${pluginPath}`);
  if (!fs.existsSync(pluginPath)) {
    throw new Error(`Plugin file not found: ${pluginName}`);
  }
  return fs.readFileSync(pluginPath, 'utf-8');
}

/**
 * 替换插件中 module.exports 的 supportedQualities 数组
 * 仅匹配属性赋值形式 (key: [...])，不影响局部变量 (const x = [...])
 */
function replaceQualities(content, qualities) {
  if (!qualities) return content;
  const json = JSON.stringify(qualities);
  return content.replace(
    /("?supportedQualities"?\s*:\s*)\[[^\]]*\]/,
    `$1${json}`
  );
}

// v3.2.17: 令牌由服务端签发；独立源与聚合线路共用刷新和重试规则。
function generateXinghaiClient() {
  return `
var _XH_DEVICE = "lx-online-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
var _XH_CLIENT = "XingHaiMusicSource/v3.2.17 (unknown)";
var _XH_TOKEN = "";
var _XH_TOKEN_TIME = 0;
var _XH_TOKEN_PROMISE = null;
async function _xhEnsureToken(apiUrl) {
  if (_XH_TOKEN && Date.now() - _XH_TOKEN_TIME <= 240000) return;
  if (!_XH_TOKEN_PROMISE) {
    _XH_TOKEN = "";
    _XH_TOKEN_PROMISE = (async function() {
      var response = await axios_1.default.get(apiUrl + (apiUrl.endsWith("/") ? "" : "/") + "token.php", {
        params: { device_id: _XH_DEVICE },
        headers: { "X-Client": _XH_CLIENT, "User-Agent": "lx-music" }, timeout: 6000
      });
      var token = response.data && response.data.data && response.data.data.token;
      if (typeof token !== "string" || !token.trim()) throw new Error("星海: 获取服务端令牌失败");
      _XH_TOKEN = token.trim();
      _XH_TOKEN_TIME = Date.now();
    })().finally(function() { _XH_TOKEN_PROMISE = null; });
  }
  await _XH_TOKEN_PROMISE;
}
async function _xhGet(apiUrl, params, timeout) {
  for (var attempt = 0; attempt < 2; attempt++) {
    await _xhEnsureToken(apiUrl);
    var token = _XH_TOKEN;
    var response = await axios_1.default.get(apiUrl, {
      params: params, headers: { "X-Token": token, "X-Client": _XH_CLIENT, "User-Agent": "lx-music" },
      timeout: timeout,
      validateStatus: function(status) { return (status >= 200 && status < 300) || status === 401 || status === 403; }
    });
    var auth = response.data && response.data.auth;
    if (auth && (auth.tk_mismatch === true || auth.device_id === "untrusted-token" || auth.tk_error)) {
      if (_XH_TOKEN === token) { _XH_TOKEN = ""; _XH_TOKEN_TIME = 0; }
      if (attempt === 0) continue;
      throw new Error("星海: 服务端令牌鉴权失败");
    }
    return response;
  }
}
`;
}

/**
 * 根据音源类型生成请求处理器代码 (constants + requestMusicUrl 函数)
 * 所有类型统一返回 {code: 200, url: "..."} 格式，确保插件 getMediaSource 的
 * `res.code === 200 && res.url` 检查在所有音源下都能正常工作
 *
 * @param {object} sourceConfig - 音源配置对象
 * @param {string} pluginName  - 插件文件名 (如 'wy.js')
 * @param {string} apiUrl      - API 基础地址
 * @param {string} effectiveKey - 有效 API Key
 * @param {string} updateUrl   - 插件更新地址
 */
function generateRequestHandler(sourceConfig, pluginName, apiUrl, effectiveKey, updateUrl) {
  const apiType = sourceConfig.apiType || 'query';

  // 始终声明三个常量 (UPDATE_URL 被 module.exports.srcUrl 引用)
  let code = `const API_URL = ${JSON.stringify(apiUrl)};\n`;
  code += `const API_KEY = ${JSON.stringify(effectiveKey)};\n`;
  code += `const UPDATE_URL = ${JSON.stringify(updateUrl)};\n`;

  if (apiType === 'ikun') {
    // Kunyin keeps catalog/key requests on /music/*; only media uses body authst.
    if (pluginName === 'am.js') code += `
async function requestAppleMusicApi(path, body) {
  if (!API_KEY) throw new Error("Apple Music: missing source key");
  return (await (axios_1.default || axios_1).post(API_URL.replace(/\\/$/, "") + path, body, {
    headers: { "X-API-Key": API_KEY, "Content-Type": "application/json" }, timeout: 12000
  })).data;
}
`;
    code += `
var _IKUN_PLATFORMS = { wy: "wyy", tx: "qq", qq: "qq", kg: "kugou", kw: "kuwo", am: "apple" };
var _IKUN_QUALITIES = ${JSON.stringify(sourceConfig.plugins[pluginName])};
function _ikunQuality(quality, platform) {
  if (platform !== "wyy") return quality;
  return quality === "atmos" ? "atmos_plus" : quality === "atmos_plus" ? "atmos" : quality;
}
async function requestMusicUrl(source, songId, quality, musicItem) {
  if (typeof API_KEY !== "string" || !API_KEY.trim()) throw new Error("ikun: 请填写坤音卡密");
  var platform = Object.prototype.hasOwnProperty.call(_IKUN_PLATFORMS, source) ? _IKUN_PLATFORMS[source] : "";
  if (!platform) throw new Error("ikun: 不支持的平台");
  if (!_IKUN_QUALITIES || !_IKUN_QUALITIES.includes(quality)) throw new Error("ikun: 不支持此音质");
  if (source === "kg" && musicItem) songId = musicItem.hash || musicItem.id || songId;
  if (songId === undefined || songId === null) throw new Error("ikun: 缺少歌曲 ID");
  var musicId = String(songId).trim();
  if (source === "kg") musicId = musicId.toLowerCase();
  if (source === "kw") musicId = musicId.replace(/^MUSIC_/, "");
  if (!musicId) throw new Error("ikun: 缺少歌曲 ID");
  var body;
  try {
    // undefined Accept suppresses Axios defaults and is omitted by the V2 SDK.
    body = (await (axios_1.default || axios_1).post(API_URL.replace(/\\/$/, "") + "/app/getUrl", {
      platform: platform, musicId: musicId, quality: _ikunQuality(quality, platform), authst: API_KEY
    }, { headers: { "Content-Type": "application/json", "User-Agent": "okhttp/5.5.1", "Accept-Encoding": "gzip", "Accept": undefined }, timeout: 10000 })).data;
  } catch (_) {
    throw new Error("ikun: 取流失败，请检查坤音卡密或稍后重试");
  }
  if (!body || Number(body.code) !== 200) throw new Error("ikun: 取流失败，请检查坤音卡密或稍后重试");
  var url = typeof body.url === "string" ? body.url.trim() : "";
  if (!/^https?:\\/\\/\\S+$/i.test(url)) throw new Error("ikun: 未返回有效播放链接");
  var result = Object.assign({}, body, { code: 200, url: url, quality: body.quality ? _ikunQuality(body.quality, platform) : quality });
  delete result.ekey;
  var ekey = typeof body.ekey === "string" ? body.ekey.trim() : "";
  if ((platform === "qq" || platform === "kuwo") && ekey && ekey !== "null") result.ekey = ekey;
  return result;
}`;
    return code;
  }

  switch (apiType) {
    case 'oi':
      code += `
async function requestMusicUrl(source, songId, quality) {
  if (!/^[0-9a-f]{32}$/.test(API_KEY)) throw new Error("OI 卡密必须为 32 位小写十六进制签名盐");
  var server = source === "tx" ? "qq" : source;
  var patterns = { wy: /^[0-9]+$/, qq: /^[A-Za-z0-9]{14}$/, kg: /^[0-9a-f]{32}$/i, kw: /^[0-9]+$/ };
  var levels = {
    wy: { "128k": "standard", "320k": "exhigh", flac: "lossless", hires: "hires", atmos: "sky", atmos_plus: "jyeffect", master: "jymaster" },
    qq: { "128k": "standard", "320k": "exhigh", flac: "lossless", hires: "hires", atmos: "zpyz", atmos_plus: "zpqj", master: "jymaster" },
    kg: { "128k": "standard", "320k": "exhigh", flac: "lossless", hires: "hires", atmos: "zpqj", master: "zpyz" },
    kw: { "128k": "standard", "320k": "exhigh", flac: "lossless", hires: "hires", atmos: "zpyz", atmos_plus: "zpqj", master: "jymaster" }
  };
  var identifier = String(songId);
  if (!patterns[server] || !patterns[server].test(identifier)) throw new Error("OI 歌曲 ID 格式无效");
  var level = levels[server][quality];
  if (!level) throw new Error("OI 不支持该平台音质: " + quality);
  var crypto = require("crypto-js");
  var digest = crypto.SHA256(identifier + API_KEY).toString(crypto.enc.Hex);
  var indices = [7, 15, 3, 21, 45, 36, 18, 27, 55, 14, 26, 39, 40, 8, 19, 48];
  var core = indices.map(function(index) { return digest[index]; }).join("");
  var input = "server=" + server + "&id=" + identifier + "&type=song&level=" + level + "&format=json&getEekey=1&onlyGetUrl=1";
  var plain = input + "&sign=" + core;
  var randomHex = crypto.lib && crypto.lib.WordArray && typeof crypto.lib.WordArray.random === "function"
    ? crypto.lib.WordArray.random(5).toString(crypto.enc.Hex) : "";
  var shift = randomHex ? Math.floor(parseInt(randomHex.slice(0, 8), 16) / 4294967296 * 9) : Math.floor(Math.random() * 9);
  var randomByte = randomHex ? parseInt(randomHex.slice(8, 10), 16) : Math.floor(Math.random() * 256);
  var encrypted = randomByte.toString(16).padStart(2, "0");
  for (var index = 0; index < plain.length; index++) {
    encrypted += (plain.charCodeAt(index) ^ core.charCodeAt(index % core.length) ^ randomByte).toString(16).padStart(2, "0");
  }
  var timestamp = String(Date.now());
  if (!/^[0-9]{13}$/.test(timestamp)) throw new Error("OI 时间戳格式无效");
  var mappedTimestamp = timestamp.split("").map(function(digit) { return ((Number(digit) + shift) % 16).toString(16); }).join("");
  var tail = crypto.MD5(encrypted + core + API_KEY).toString(crypto.enc.Hex);
  var oimc = "v2" + shift.toString(16) + mappedTimestamp + encrypted + core + tail;
  var response = await axios_1.default.get(API_URL, {
    params: { Oimc: oimc },
    timeout: 10000
  });
  var body = response.data;
  if (!body || Number(body.code) !== 200) throw new Error(body && body.msg || "OI 音源获取失败");
  var data = body.data;
  if (!data || typeof data.url !== "string" || !/^https?:\\/\\/\\S+$/i.test(data.url)) throw new Error("OI 音源未返回有效播放链接");
  return { code: 200, url: data.url, quality: data.quality, ekey: data.ekey };
}`;
      break;

    // ── query: GET ${url}/url?source=&songId=&quality=, X-API-Key, {code:200} ──
    case 'query':
      code += `
async function requestMusicUrl(source, songId, quality) {
  return (await axios_1.default.get(\`\${API_URL}/url?source=\${source}&songId=\${songId}&quality=\${quality}\`, {
    headers: { "X-API-Key": API_KEY, "Content-Type": "application/json" },
    timeout: 10000
  })).data;
}`;
      break;

    // ── lxmusic: GET ${url}/url/${source}/${songId}/${quality}, {code:0} → 标准化为 {code:200} ──
    case 'lxmusic': {
      const authHeaderName = sourceConfig.authHeader || 'X-API-Key';
      // 有 Key 时发送认证头，无 Key 时不发送
      const headersCode = effectiveKey
        ? `{ ${JSON.stringify(authHeaderName)}: API_KEY, "Content-Type": "application/json" }`
        : `{ "Content-Type": "application/json" }`;
      // 可选 sourceMap: 将插件 source 名映射为 API 期望的名称 (如 qq → tx)
      const sourceMapCode = sourceConfig.sourceMap
        ? `var _LX_SRC_MAP = ${JSON.stringify(sourceConfig.sourceMap)};\n`
        : '';
      const resolveSource = sourceConfig.sourceMap
        ? '(_LX_SRC_MAP[source] || source)'
        : 'source';
      code += `
${sourceMapCode}async function requestMusicUrl(source, songId, quality) {
  var apiSource = ${resolveSource};
  var resp = await axios_1.default.get(\`\${API_URL}/url/\${apiSource}/\${songId}/\${quality}\`, {
    headers: ${headersCode},
    timeout: 10000
  });
  var body = resp.data;
  if (body && body.code === 0 && body.url) return { code: 200, url: body.url };
  if (body && body.url) return { code: 200, url: body.url };
  return body;
}`;
      break;
    }

    // 星海独立源：一个解析后端，不接入其他解析服务或官方备用线路。
    case 'xinghai': {
      const platform = pluginName === 'qq.js' ? 'tx' : pluginName.replace('.js', '');
      code += generateXinghaiClient();
      code += `
var _XH_PLATFORM = ${JSON.stringify(platform)};
var _XH_QUALITIES = ${JSON.stringify(sourceConfig.plugins[pluginName])};
async function requestMusicUrl(source, songId, quality) {
  if (source !== _XH_PLATFORM) throw new Error("星海: 不支持的平台 " + source);
  if (!_XH_QUALITIES.includes(quality)) throw new Error("星海: 不支持的音质 " + quality);
  if (songId === undefined || songId === null || String(songId).trim() === "") throw new Error("星海: 缺少歌曲 ID");
  var response = await _xhGet(API_URL, {
    source: source === "tx" ? "qq" : source, songmid: String(songId), quality: quality
  }, 10000);
  var body = response.data;
  if (!body || Number(body.code) !== 200) throw new Error("星海: " + (body && (body.msg || body.message) || "解析失败"));
  var url = typeof body.url === "string" ? body.url.trim() : "";
  if (!/^https?:\\/\\/\\S+$/i.test(url)) throw new Error("星海: 未返回有效播放链接");
  // kwplay.php 是音频转发入口，按实际音频内容校验，不按扩展名拒绝。
  var audioResponse = await axios_1.default.get(url, {
    headers: { Range: "bytes=0-1023", "User-Agent": "Mozilla/5.0" },
    responseType: "arraybuffer", timeout: 5000, maxContentLength: 65536
  });
  var bytes = new Uint8Array(audioResponse.data);
  var signature = String.fromCharCode.apply(null, bytes.subarray(0, 4));
  var audio = signature === "fLaC" || signature.slice(0, 3) === "ID3" || signature === "OggS"
    || (bytes[0] === 255 && (bytes[1] & 224) === 224)
    || String.fromCharCode.apply(null, bytes.subarray(4, 8)) === "ftyp";
  if (!audio) throw new Error("星海: 播放链接未返回音频数据");
  return { code: 200, url: url, quality: body.quality };
}`;
      break;
    }

    // ── cihedai/quandouyao: K×H 念心/星海聚合，QQ 保留 s01s ──
    case 'cihedai':
    case 'quandouyao': {
      code += `
async function _khCheckAudio(url) {
  var response = await axios_1.default.get(url, {
    headers: { Range: "bytes=0-1023", "User-Agent": "Mozilla/5.0" }, responseType: "arraybuffer",
    timeout: 5000, maxContentLength: 65536
  });
  var bytes = new Uint8Array(response.data);
  var signature = String.fromCharCode.apply(null, bytes.subarray(0, 4));
  var audio = signature === "fLaC" || signature.slice(0, 3) === "ID3" || signature === "OggS"
    || (bytes[0] === 255 && (bytes[1] & 224) === 224)
    || String.fromCharCode.apply(null, bytes.subarray(4, 8)) === "ftyp";
  if (!audio) throw new Error("播放链接未返回音频数据");
}`;
      if (pluginName === 'qq.js') {
        code += `
var _KH_QQ_FIELDS = {"128k":"song_play_url_standard","320k":"song_play_url_hq","flac":"song_play_url_sq"};
async function requestMusicUrl(source, songId, quality) {
  if (source !== "tx" && source !== "qq") throw new Error("QQ: 不支持的平台 " + source);
  if (songId === undefined || songId === null || String(songId).trim() === "") throw new Error("QQ: 缺少歌曲 mid");
  var field = _KH_QQ_FIELDS[quality];
  if (!field) throw new Error("QQ: 不支持的音质 " + quality);
  var response = await axios_1.default.get("https://tang.api.s01s.cn/music_open_api.php", {
    params: { mid: String(songId) }, timeout: 8000
  });
  var body = response.data;
  var url = body && body[field];
  if (typeof url === "string" && /^https?:\\/\\/\\S+$/i.test(url.trim())) {
    url = url.trim();
    await _khCheckAudio(url);
    return { code: 200, url: url };
  }
  throw new Error("QQ: s01s 未返回请求音质的播放链接");
}`;
      } else {
        const providers = sourceConfig.platformProviders && sourceConfig.platformProviders[pluginName];
        if (!providers || !providers.length) throw new Error('聚合音源未配置平台: ' + pluginName);
        code += generateXinghaiClient();
        code += `
var _KH_PROVIDERS = ${JSON.stringify(providers)};
var _KH_PLATFORM = ${JSON.stringify(pluginName.replace('.js', ''))};
async function requestMusicUrl(source, songId, quality) {
  if (source !== _KH_PLATFORM) throw new Error("聚合音源: 不支持的平台 " + source);
  if (songId === undefined || songId === null || String(songId).trim() === "") throw new Error("聚合音源: 缺少歌曲 ID");
  var errors = [];
  for (var index = 0; index < _KH_PROVIDERS.length; index++) {
    var provider = _KH_PROVIDERS[index];
    var level = provider.qualityMap[quality];
    if (!level) continue;
    try {
      var params = provider.type === "xinghai"
        ? { source: provider.source, name: "", songmid: String(songId), quality: level }
        : { id: String(songId), level: level };
      var response = provider.type === "xinghai"
        ? await _xhGet(provider.url, params, 8000)
        : await axios_1.default.get(provider.url, { params: params, timeout: 8000 });
      var body = response.data;
      if (!body || body.code !== 200) throw new Error("接口未成功返回");
      var url = body.url || (body.data && body.data.url);
      if (typeof url !== "string" || !/^https?:\\/\\/\\S+$/i.test(url.trim())) throw new Error("无有效播放链接");
      url = url.trim();
      if (/music\\.163\\.com\\/song\\/media\\/outer|\\.(?:html?|php)(?:[?#]|$)|\\/songDetail\\//i.test(url)) throw new Error("返回页面或伪直链");
      await _khCheckAudio(url);
      return { code: 200, url: url };
    } catch (error) {
      errors.push(provider.type + ": " + error.message);
    }
  }
  throw new Error("聚合音源获取失败 (" + source + "/" + quality + "): " + errors.join("; "));
}`;
      }
      break;
    }

    // ── 默认: 同 query 类型 ──
    default:
      code += `
async function requestMusicUrl(source, songId, quality) {
  return (await axios_1.default.get(\`\${API_URL}/url?source=\${source}&songId=\${songId}&quality=\${quality}\`, {
    headers: { "X-API-Key": API_KEY, "Content-Type": "application/json" },
    timeout: 10000
  })).data;
}`;
  }

  return code;
}

exports.handler = async (event, context) => {
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Allow-Methods': 'GET, OPTIONS'
  };

  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method Not Allowed' })
    };
  }

  try {
    // ── 提取插件名 ──
    let pluginName = event.queryStringParameters?.plugin;
    if (!pluginName) {
      const reqPath = event.path || event.rawUrl || '';
      const match = reqPath.match(/\/plugins?\/([^/?]+\.js)/);
      if (match) pluginName = match[1];
    }

    if (!pluginName) {
      return {
        statusCode: 400,
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Missing plugin name' })
      };
    }

    if (!isValidPluginName(pluginName)) {
      return {
        statusCode: 400,
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'Invalid plugin name' })
      };
    }

    // ── 免密插件: 直接返回原文件 ──
    if (!isSourcePlugin(pluginName)) {
      let content;
      try {
        content = readPluginFile(pluginName);
      } catch (error) {
        return {
          statusCode: 404,
          headers: { ...headers, 'Content-Type': 'application/json' },
          body: JSON.stringify({ error: `Plugin '${pluginName}' not found` })
        };
      }
      console.log(`Serving free plugin: ${pluginName}`);
      return {
        statusCode: 200,
        headers: {
          ...headers,
          'Content-Type': 'application/javascript; charset=utf-8',
          'Content-Disposition': `inline; filename=${pluginName}`,
          'Cache-Control': 'no-cache'
        },
        body: content
      };
    }

    // ── 音源相关插件: 需要 source 参数 ──
    let source = resolveSourceId(event.queryStringParameters?.source || DEFAULT_SOURCE);

    const sourceConfig = SOURCE_CONFIG[source];
    if (!sourceConfig) {
      return {
        statusCode: 400,
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: `Invalid source: ${source}` })
      };
    }

    // 检查此音源是否支持该插件
    if (!sourceSupportsPlugin(source, pluginName)) {
      return {
        statusCode: 404,
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: `Source '${source}' does not support plugin '${pluginName}'` })
      };
    }

    const apiUrl = sourceConfig.url;
    console.log(`Using source: ${source} -> ${apiUrl}`);

    // ── 确定有效 Key ──
    let effectiveKey;
    if (sourceConfig.requiresKey) {
      // 用户提供的 Key
      let key = event.queryStringParameters?.key;
      if (key && key.endsWith('.json')) {
        key = key.slice(0, -5);
      }
      effectiveKey = key || '';
    } else {
      // 内置 Key
      effectiveKey = sourceConfig.builtinKey || '';
    }

    if (source === 'oi' && !/^[0-9a-f]{32}$/.test(effectiveKey)) {
      return {
        statusCode: 400,
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: 'OI 卡密必须为 32 位小写十六进制签名盐' })
      };
    }

    // ── 读取插件文件 ──
    let pluginContent;
    try {
      pluginContent = readPluginFile(pluginName);
    } catch (error) {
      return {
        statusCode: 404,
        headers: { ...headers, 'Content-Type': 'application/json' },
        body: JSON.stringify({ error: `Plugin '${pluginName}' not found` })
      };
    }

    // ── 构建更新 URL ──
    const baseUrl = distributionBaseUrl(event);
    let updateUrl = `${baseUrl}/v1/plugins/${pluginName}?source=${source}`;
    if (sourceConfig.requiresKey && effectiveKey) {
      updateUrl += `&key=${encodeURIComponent(effectiveKey)}`;
    }

    // ── 生成并注入请求处理器 ──
    let modifiedContent = pluginContent;

    const handlerCode = generateRequestHandler(sourceConfig, pluginName, apiUrl, effectiveKey, updateUrl);
    modifiedContent = modifiedContent.replace('// {{REQUEST_HANDLER}}', () => handlerCode);

    // ── 音质覆盖 (按音源配置) ──
    const qualities = getQualityOverride(source, pluginName);
    modifiedContent = replaceQualities(modifiedContent, qualities);

    console.log(`Serving plugin: ${pluginName}, source: ${source}, apiType: ${sourceConfig.apiType || 'query'}, key: ${source === 'oi' || source === 'ikun' ? '(user-provided)' : sourceConfig.requiresKey ? (effectiveKey ? effectiveKey.substring(0, 8) + '...' : '(none)') : '(builtin)'}, qualities: ${qualities ? JSON.stringify(qualities) : 'default'}`);

    return {
      statusCode: 200,
      headers: {
        ...headers,
        'Content-Type': 'application/javascript; charset=utf-8',
        'Content-Disposition': `inline; filename=${pluginName}`,
        'Cache-Control': 'no-cache'
      },
      body: modifiedContent
    };

  } catch (error) {
    console.error('Plugin download error:', error);
    return {
      statusCode: 500,
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({ error: 'Internal server error' })
    };
  }
};
