// @baka-provider 2
// {{REQUEST_HANDLER}}
// Original provider attribution: JanYun & Toskysun.
"use strict";
const manifest = {
  apiVersion: 2,
  kind: "provider",
  sourceId: "soda.v1",
  id: "cc.baka.soda",
  name: "汽水音乐",
  version: "1.1.1",
  author: "BakaMusic",
  appVersion: ">0.1.0-alpha.0",
  srcUrl: typeof UPDATE_URL === "string" ? UPDATE_URL : "",
  cacheControl: "no-cache",
  supportedSearchType: ["music", "album", "artist", "sheet"],
  supportedQualities: ["128k", "192k", "320k", "flac", "hires", "atmos", "atmos_plus"],
  supportedVideoQualities: ["360p", "480p", "720p", "1080p"],
  capabilities: [
    "search",
    "entities.get",
    "collections.get",
    "collections.members",
    "discovery.charts",
    "discovery.playlistTags",
    "discovery.playlists",
    "discovery.hotSearch",
    "media.prepare",
    "media.resolve",
    "media.video",
    "lyrics.get",
    "comments.list",
    "links.resolve",
    "links.share",
  ],
  userVariables: [
    { key: "key", name: "X-Headers", hint: "留空使用默认配置，可填写自己的 X-Headers 密钥" },
    { key: "sessionid", name: "PC sessionid", hint: "留空使用默认配置，可填写 PC 登录 Cookie 中的 sessionid" },
    { key: "xheadersDomain", name: "签名服务域名", hint: "留空使用默认签名服务" },
  ],
  hints: {
    importMusicSheet: [
      "汽水APP：歌单-分享-分享链接；手动访问链接后再复制链接粘贴即可",
      "网页：复制URL并粘贴，或者直接输入纯数字歌单ID即可",
      "导入时间和歌单大小有关，请耐心等待",
    ],
    importMusicItem: ["汽水APP：歌曲-分享-分享链接；也可以直接输入纯数字歌曲ID"],
  },
};

function createProvider(sdk, request) {
  // Byte views are local protocol values. Encoding and cryptography run in Rust.
  const hex = (bytes) =>
    Array.from(
      new Uint8Array(
        bytes instanceof ArrayBuffer ? bytes : bytes.buffer || bytes,
        bytes.byteOffset || 0,
        bytes.byteLength,
      ),
      (x) => x.toString(16).padStart(2, "0"),
    ).join("");
  class ProtocolBytes extends Uint8Array {
    toString(encoding = "utf8") {
      return sdk.bytes.decode(hex(this), encoding);
    }
    slice(start, end) {
      return new ProtocolBytes(super.slice(start, end));
    }
    subarray(start, end) {
      return new ProtocolBytes(super.subarray(start, end));
    }
  }
  function bytesFrom(value, encoding = "utf8") {
    if (typeof value === "string")
      return new ProtocolBytes(
        (sdk.bytes.encode(value, encoding).match(/../g) || []).map((x) => parseInt(x, 16)),
      );
    return new ProtocolBytes(value instanceof ArrayBuffer ? new Uint8Array(value) : value);
  }
  const bytesAlloc = (size, fill = 0) => new ProtocolBytes(size).fill(fill);
  function bytesConcat(parts) {
    const result = bytesAlloc(parts.reduce((n, p) => n + p.length, 0));
    let offset = 0;
    for (const part of parts) {
      result.set(part, offset);
      offset += part.length;
    }
    return result;
  }
  function requestUrl({ url, params = {} }) {
    const entries = Object.keys(params)
      .filter((k) => params[k] != null)
      .map((k) => [k, params[k]]);
    const query = entries
      .map(([k, v]) => encodeURIComponent(k) + "=" + encodeURIComponent(String(v)))
      .join("&");
    return url + (query ? (url.includes("?") ? "&" : "?") + query : "");
  }
  async function nativeRequest(method, url, data, options = {}) {
    const binary = data instanceof ArrayBuffer || ArrayBuffer.isView(data);
    const responseType =
      options.responseType === "arraybuffer" ? "bytes" : options.responseType || "text";
    const response = await sdk.http.request({
      url: requestUrl({ url, params: options.params }),
      method,
      headers: options.headers || {},
      timeoutMs: options.timeout || 15000,
      maxRedirects: options.maxRedirects,
      responseType,
      ...(data == null
        ? {}
        : binary
          ? { bodyHex: hex(data) }
          : { body: typeof data === "string" ? data : JSON.stringify(data) }),
    });
    if (
      response.status < 200 ||
      response.status >= 400 ||
      (response.status >= 300 && options.maxRedirects !== 0)
    )
      throw new Error("Source HTTP request failed (" + response.status + ")");
    let body = responseType === "bytes" ? bytesFrom(response.body, "hex") : response.body;
    if (responseType === "text" && typeof body === "string") {
      try {
        body = JSON.parse(body);
      } catch {}
    }
    return { data: body, headers: response.headers || {}, status: response.status };
  }
  const http = {
    getUri: requestUrl,
    get: (url, options = {}) => nativeRequest("GET", url, options.data, options),
    post: (url, data, options) => nativeRequest("POST", url, data, options),
    head: (url, options) => nativeRequest("HEAD", url, null, options),
  };

  const PAGE_SIZE = request.limit || 30;
  const DOUYIN_IMAGE_BASE_URL = "https://p3-luna.douyinpic.com/img/";
  const DOUYIN_VIDEO_MUSIC_URL = "https://music.douyin.com/qishui/share/ugc_video";
  const QISHUI_API_HEADERS = {
    Accept: "*/*",
    "Content-Type": "application/json; charset=UTF-8",
    "User-Agent":
      "com.luna.music/100159040 (Linux; U; Android 11; zh_CN; Cronet/TTNetVersion:dd1b0931 2024-06-28 QuicVersion:d299248d 2024-04-09)",
    "X-Argus": "=",
    "x-common-params-v2": "channel=appstore&aid=8478&device_id=4016949383673627",
  };
  const QISHUI_PC_API_BASE = "https://api.qishui.com/luna/pc";
  const QISHUI_XHEADERS_DEFAULT_DOMAIN = "mc.vsaa.cn";
  const BUILTIN_XHEADERS_KEY = "xh_PS_9tWLq-a1rJ9d63MvONdFf-hJtFjEE";
  const BUILTIN_PC_SESSIONID = "0569001da3d17a08c2200d7430dcb9dd";
  const QISHUI_XHEADERS_ANDROID_INSTANCE = "soda-8478-android";
  const QISHUI_XHEADERS_PC_INSTANCE = "soda-386088-pc";
  const QISHUI_XHEADERS_SIGN_ATTEMPTS = 6;
  const QISHUI_XHEADERS_CLIENT_USER_AGENT =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/140.0.0.0 Safari/537.36";
  const QISHUI_ANDROID_XHEADERS_NAMES = [
    "x-khronos",
    "x-argus",
    "x-gorgon",
    "x-helios",
    "x-ladon",
    "x-ss-stub",
    "x-medusa",
  ];
  const QISHUI_PC_XHEADERS_NAMES = ["x-ss-stub", "x-helios", "x-medusa"];
  const QISHUI_PC_API_HEADERS = {
    Accept: "*/*",
    "Content-Type": "application/json; charset=utf-8",
    "Accept-Encoding": "gzip, deflate",
    "User-Agent": "LunaPC/3.8.0(467160162)",
    "x-luna-background-type": "foreground",
    "x-luna-is-background-req": "0",
    "x-luna-is-local-user": "1",
  };
  const QISHUI_PC_API_PARAMS = {
    aid: "386088",
    app_name: "luna_pc",
    region: "cn",
    geo_region: "cn",
    os_region: "cn",
    sim_region: "",
    device_id: "2081836196178571",
    cdid: "",
    iid: "2081836196182667",
    version_name: "3.8.0",
    version_code: "30080000",
    channel: "official",
    build_mode: "master",
    network_carrier: "",
    ac: "wifi",
    tz_name: "Asia/Shanghai",
    resolution: "",
    device_platform: "windows",
    device_type: "Windows",
    os_version: "Windows 11 Pro for Workstations",
    fp: "2081836196178571",
  };
  const AUDIO_PLAYBACK_HEADERS = {
    Accept: "*/*",
    "Accept-Language": "zh-CN,zh;q=0.9",
    "Cache-Control": "no-cache",
    Pragma: "no-cache",
    Range: "bytes=0-",
    Referer: "https://www.douyin.com/",
    "User-Agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/95.0.4638.69 Safari/537.36",
  };
  const QISHUI_WEB_SHARE_HEADERS = {
    Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
    "User-Agent": "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)",
  };
  const QISHUI_WEB_SHARE_URL = "https://music.douyin.com/qishui/share/playlist";
  const QISHUI_SEARCH_TYPE_MAP = {
    music: "track",
    album: "album",
    artist: "artist",
    sheet: "playlist",
  };
  const QISHUI_QUALITY_TO_BAKA = {
    medium: "128k",
    higher: "192k",
    highest: "320k",
    lossless: "flac",
    hi_res: "hires",
    spatial: "atmos",
  };
  const BAKA_QUALITY_TO_QISHUI = {
    "128k": "medium",
    "192k": "higher",
    "320k": "highest",
    flac: "lossless",
    hires: "hi_res",
    atmos: "spatial",
    atmos_plus: "spatial",
  };
  const QISHUI_QUALITY_FALLBACK_BITRATE = {
    medium: 128000,
    higher: 192000,
    highest: 320000,
    lossless: 1411000,
    hi_res: 2304000,
    spatial: 324000,
  };
  const QISHUI_QUALITY_PRIORITY = ["medium", "higher", "highest", "lossless", "hi_res", "spatial"];
  const VIDEO_QUALITY_PICK_ORDER = ["320k", "192k", "128k", "flac", "hires", "atmos", "atmos_plus"];
  const QISHUI_NO_LYRIC = "[00:00.000]暂无歌词，请欣赏";
  const QISHUI_TOP_LIST_ITEMS = [
    {
      id: "7036274230471712007",
      description: "汽水音乐内每周热度最高的50首歌，每周四更新",
      coverImg:
        "https://p3-luna.douyinpic.com/img/tos-cn-i-b829550vbb/d0d8d48461a62748e84689cdf049b19a.png~tplv-b829550vbb-resize:960:960.png",
      title: "热歌榜",
    },
    {
      id: "7060812597884869927",
      description: "近期发行的热度最高的50首新歌，每周四更新",
      coverImg:
        "https://p3-luna.douyinpic.com/img/tos-cn-i-b829550vbb/f12f7eb5b54d0899c7c724df009668a8.png~tplv-b829550vbb-resize:960:960.png",
      title: "新歌榜",
    },
    {
      id: "7061475546400005410",
      description: "汽水音乐内每周热度最高的50首外文歌曲，每周四更新",
      coverImg:
        "https://p3-luna.douyinpic.com/img/tos-cn-i-b829550vbb/33747550ed5499b58feda42a21748637.png~tplv-b829550vbb-resize:960:960.png",
      title: "欧美榜",
    },
    {
      id: "7415959718721494311",
      description: "抖音音乐人开放平台上传歌曲，综合每周站内热度进行排序展示",
      coverImg:
        "https://p3-luna.douyinpic.com/img/tos-cn-v-2774c002/o8FQKiQQBxHWa2hzsBNAgYOX6iEHEAibADAbfB~tplv-b829550vbb-resize:960:960.png",
      title: "音乐人歌曲榜",
    },
  ];
  const QISHUI_TOP_LIST_IDS = new Set(QISHUI_TOP_LIST_ITEMS.map((item) => String(item.id)));
  const QISHUI_FALLBACK_PLAYLISTS = [
    {
      id: "7434476168507637799",
      title: "旅行者必听｜原神全部专辑上线✨",
      artist: "汽水音乐APP",
      createUserId: "2331429247649368",
      description: "汽水音乐公开歌单",
      artwork:
        "https://p3-luna.douyinpic.com/img/tos-cn-i-b829550vbb/c2da1ff20dcb4a168117392c7964b6d0~tplv-b829550vbb-crop-center:720:720.jpg",
      createTime: 1730981418,
      fee: 0,
      _bakaSourceType: "playlist",
    },
  ];
  const qishuiDeviceByInstance = {};
  const qishuiMediaDeviceByInstance = {};
  const QISHUI_MEDIA_API_HEADERS = {
    "User-Agent": "com.luna.music/100213030 (Linux; U; Android; zh_CN;tt-ok/3.12.13.19)",
    Accept: "*/*",
    "Accept-Encoding": "gzip, deflate",
    "Content-Type": "application/json",
    "x-luna-api-version": "2023-01-04",
    "x-luna-is-background-req": "0",
    "x-luna-personal-recommend-status": "1",
    "x-luna-base-mode": "0",
    "x-luna-teen-mode": "0",
    "x-webcast-sdk-version": "4370",
    "x-luna-is-login": "0",
    "x-luna-is-android-pad": "0",
    "x-vc-bdturing-sdk-version": "4.0.5.cn",
    "bd-ticket-guard-version": "3",
    "sdk-version": "2",
    "bd-ticket-guard-iteration-version": "3",
    "passport-sdk-version": "60651",
    "x-ss-dp": "8478",
    "x-bd-kmsv": "1",
  };
  const QISHUI_MEDIA_API_PARAMS = {
    save_power: "0",
    font_size: "1.15",
    luna_first_launch_apk_type: "normal_apk",
    diversion_channel_name: "huawei_8478_64",
    is_car_play: "0",
    battery: "0.29",
    network_speed: "1604",
    luna_register_time: "1792665018",
    diversion_category_level_two: "Huawei%E5%95%86%E5%BA%97-%E8%87%AA%E7%84%B6",
    charge: "1",
    luna_apk_type: "normal_apk",
    volume: "0.00",
    brightness: "0.27",
    need_personal_recommend: "1",
    is_teen_mode: "0",
    sim_region: "ee",
    diversion_category_level_one: "%E5%8E%82%E5%95%86%E5%95%86%E5%BA%97-%E8%87%AA%E7%84%B6",
    android_device_type: "default",
    device_platform: "android",
    os: "android",
    ssmix: "a",
    aid: "8478",
    app_name: "luna",
    version_code: "100213030",
    version_name: "21.3.0",
    manifest_version_code: "100213030",
    update_version_code: "100213030",
    hybrid_version_code: "100213030",
  };
  const QISHUI_MEDIA_COMMON_PARAM_ORDER = [
    "device_platform",
    "os",
    "ssmix",
    "cdid",
    "channel",
    "aid",
    "app_name",
    "version_code",
    "version_name",
    "manifest_version_code",
    "update_version_code",
    "resolution",
    "dpi",
    "device_type",
    "device_brand",
    "language",
    "os_api",
    "os_version",
    "ac",
    "package",
    "hybrid_version_code",
    "device_model",
    "tz_name",
    "tz_offset",
    "output_device_type",
    "iid",
    "device_id",
    "_rticket",
  ];
  const QISHUI_MEDIA_COMMON_PARAM_NAMES = new Set(QISHUI_MEDIA_COMMON_PARAM_ORDER);
  const QISHUI_MEDIA_BUSINESS_PARAM_ORDER = [
    "save_power",
    "font_size",
    "luna_first_launch_apk_type",
    "diversion_channel_name",
    "is_car_play",
    "battery",
    "network_speed",
    "luna_register_time",
    "diversion_category_level_two",
    "charge",
    "luna_apk_type",
    "volume",
    "brightness",
    "need_personal_recommend",
    "is_teen_mode",
    "sim_region",
    "diversion_category_level_one",
    "android_device_type",
  ];

  // 配置读取
  function getQishuiUserVariables() {
    try {
      return sdk.settings?.userVariables || sdk.settings || {};
    } catch (error) {
      return {};
    }
  }

  function getQishuiXHeadersSignUrl() {
    const raw = readQishuiUserVariable(["xheadersDomain"]).trim().toLowerCase();
    const domain = raw.replace(/^https?:\/\//, "").replace(/\/+$/, "");
    const selected = ["mc.vsaa.cn", "qm.xww.ccwu.cc"].includes(domain) ? domain : "";
    const fallback = `https://${selected || QISHUI_XHEADERS_DEFAULT_DOMAIN}/api/xheaders/sign`;
    return fallback;
  }

  function credentialOverride(names, configured, builtin) {
    const variables = getQishuiUserVariables();
    for (const name of names) {
      if (variables[name] != null && variables[name] !== "") return variables[name];
    }
    return configured != null && configured !== "" ? configured : builtin;
  }

  function getQishuiXHeadersKey() {
    const raw = credentialOverride(
      ["key", "xheadersKey", "xheaders_key", "XHEADERS_KEY"],
      typeof SODA_DEFAULT_KEY === "string" ? SODA_DEFAULT_KEY : "",
      BUILTIN_XHEADERS_KEY,
    );
    if (typeof raw !== "string" || !/^xh_[A-Za-z0-9_-]+$/.test(raw.trim())) {
      throw new Error("X-Headers 密钥无效，请检查设置");
    }
    return raw.trim();
  }

  function readQishuiUserVariable(names) {
    const userVariables = getQishuiUserVariables();
    for (const name of names) {
      const value = userVariables[name];
      if (typeof value === "string" && value.trim()) {
        return value;
      }
    }
    return "";
  }

  // 请求与协议
  function decodeSpadeValue(ch) {
    const code = Number(ch);
    if (code >= 48 && code <= 57) {
      return code - 48;
    }
    if (code >= 97 && code <= 122) {
      return code - 97 + 10;
    }
    return 0xff;
  }

  function decodeSpadePlayAuth(playAuth) {
    if (!playAuth || typeof playAuth !== "string") {
      return "";
    }
    let raw;
    try {
      raw = bytesFrom(playAuth, "base64");
    } catch {
      return "";
    }
    if (raw.length < 3) {
      return "";
    }
    const pad = (raw[0] ^ raw[1] ^ raw[2]) - 48;
    const dml = raw.length - pad - 2;
    if (pad < 0 || dml <= 1 || raw.length < pad + 2) {
      return "";
    }
    const end = raw.length - pad;
    const source = raw.slice(1, end);
    const candidate = bytesFrom(source);
    const buff = bytesConcat([bytesFrom([0xfa, 0x55]), source]);
    for (let i = 0; i < source.length; i++) {
      let v = (candidate[i] ^ buff[i]) - popcount32(i) - 21;
      while (v < 0) {
        v += 0xff;
      }
      candidate[i] = v;
    }
    const skip = decodeSpadeValue(candidate[0]);
    const decoded = candidate.slice(1, 1 + dml - skip);
    return decoded.toString("utf8");
  }

  function createSearchId() {
    return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (char) => {
      const value = Math.floor(Math.random() * 16);
      return (char === "x" ? value : (value & 3) | 8).toString(16);
    });
  }

  function rememberQishuiDevice(instance, device) {
    if (!device || typeof device !== "object") {
      return;
    }
    const next = Object.assign({}, qishuiDeviceByInstance[instance]);
    Object.entries(device).forEach(([key, value]) => {
      if (value == null || value === "") {
        return;
      }
      next[key] = String(value);
    });
    qishuiDeviceByInstance[instance] = next;
  }

  function qishuiDeviceDrift(params, device) {
    if (!device || typeof device !== "object") {
      return false;
    }
    return Object.entries(device).some(([key, value]) => {
      if (value == null || value === "") {
        return false;
      }
      return String(params[key] ?? "") !== String(value);
    });
  }

  function getPcApiParams(extraParams = {}) {
    return Object.assign(
      {},
      QISHUI_PC_API_PARAMS,
      qishuiDeviceByInstance[QISHUI_XHEADERS_PC_INSTANCE] || {},
      extraParams,
    );
  }

  function normalizeSignedXHeaders(headers, requiredNames) {
    const normalized = {};
    Object.entries(headers || {}).forEach(([name, value]) => {
      normalized[String(name).toLowerCase()] = String(value);
    });
    const missing = requiredNames.filter((name) => !normalized[name]);
    if (missing.length > 0) {
      throw new Error("X-Headers 签名结果不完整");
    }
    const signed = {
      "X-Helios": normalized["x-helios"],
      "X-SS-STUB": normalized["x-ss-stub"],
      "X-Medusa": normalized["x-medusa"],
    };
    if (normalized["x-khronos"]) {
      signed["X-Khronos"] = normalized["x-khronos"];
    }
    if (normalized["x-argus"]) {
      signed["X-Argus"] = normalized["x-argus"];
    }
    if (normalized["x-gorgon"]) {
      signed["X-Gorgon"] = normalized["x-gorgon"];
    }
    if (normalized["x-ladon"]) {
      signed["X-Ladon"] = normalized["x-ladon"];
    }
    return signed;
  }

  async function signQishuiRequest(instance, url, bodyBytes, khronos) {
    const key = getQishuiXHeadersKey();
    const payload = {
      instance,
      url,
      body_b64: bodyBytes.toString("base64"),
    };
    if (khronos) {
      payload.options = {
        khronos: Number(khronos),
      };
    }
    const response = await http.post(getQishuiXHeadersSignUrl(), payload, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${key}`,
        "User-Agent": QISHUI_XHEADERS_CLIENT_USER_AGENT,
      },
      timeout: 15000,
    });
    const requiredNames =
      instance === QISHUI_XHEADERS_PC_INSTANCE
        ? QISHUI_PC_XHEADERS_NAMES
        : QISHUI_ANDROID_XHEADERS_NAMES;
    return {
      headers: normalizeSignedXHeaders(response.data?.headers, requiredNames),
      device:
        response.data?.device && typeof response.data.device === "object"
          ? response.data.device
          : null,
    };
  }

  function rememberQishuiMediaDevice(instance, device) {
    if (!device || typeof device !== "object") {
      return;
    }
    const next = Object.assign({}, qishuiMediaDeviceByInstance[instance]);
    Object.entries(device).forEach(([key, value]) => {
      if (value == null || value === "") {
        return;
      }
      next[key] = String(value);
    });
    qishuiMediaDeviceByInstance[instance] = next;
  }

  function getMediaV2ApiParams(extraParams = {}, requestTicket = String(Date.now())) {
    return Object.assign(
      {},
      QISHUI_MEDIA_API_PARAMS,
      qishuiMediaDeviceByInstance[QISHUI_XHEADERS_ANDROID_INSTANCE] || {},
      {
        _rticket: requestTicket,
      },
      extraParams,
    );
  }

  function getMediaV2ApiHeaders() {
    const headers = Object.assign({}, QISHUI_MEDIA_API_HEADERS);
    const device = qishuiMediaDeviceByInstance[QISHUI_XHEADERS_ANDROID_INSTANCE] || {};
    if (device.os_version && device.device_model) {
      headers["User-Agent"] =
        `com.luna.music/${device.version_code || "100213030"} (Linux; U; Android ${device.os_version}; zh_CN; ${device.device_model};tt-ok/3.12.13.19)`;
    }
    const sessionId = getQishuiAndroidSessionId();
    headers["x-luna-is-login"] = sessionId ? "1" : "0";
    if (sessionId) {
      headers["Cookie"] = `sessionid=${sessionId}`;
    }
    return headers;
  }

  function encodeQishuiMediaQueryValue(value) {
    return encodeURIComponent(String(value)).replace(
      /[!'()*]/g,
      (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
    );
  }

  function orderedQishuiMediaQuery(params, order) {
    const keys = [...order, ...Object.keys(params).filter((key) => !order.includes(key))];
    return keys
      .filter((key) => params[key] != null)
      .map(
        (key) => `${encodeQishuiMediaQueryValue(key)}=${encodeQishuiMediaQueryValue(params[key])}`,
      )
      .join("&");
  }

  function splitQishuiMediaParams(endpoint, params) {
    const common = {},
      business = {};
    Object.entries(params).forEach(([key, value]) => {
      (QISHUI_MEDIA_COMMON_PARAM_NAMES.has(key) ? common : business)[key] = value;
    });
    const query = orderedQishuiMediaQuery(business, QISHUI_MEDIA_BUSINESS_PARAM_ORDER);
    return {
      url: `https://api5-lq.qishui.com/luna/${endpoint}?${query}${query ? "&" : ""}`,
      common: orderedQishuiMediaQuery(common, QISHUI_MEDIA_COMMON_PARAM_ORDER),
    };
  }

  async function signQishuiMediaRequest(
    instance,
    url,
    bodyBytes,
    khronos,
    commonParams,
    includeDevice = false,
  ) {
    const key = getQishuiXHeadersKey();
    const payload = {
      instance,
      url,
      body_b64: bodyBytes.toString("base64"),
    };
    if (khronos) {
      payload.options = {
        khronos: Number(khronos),
      };
    }
    if (commonParams) {
      payload.options = Object.assign({}, payload.options, {
        common_params: commonParams,
      });
    }
    if (
      instance === QISHUI_XHEADERS_ANDROID_INSTANCE &&
      (includeDevice || !qishuiMediaDeviceByInstance[instance]?.iid)
    ) {
      payload.options = Object.assign({}, payload.options, {
        include_device: true,
      });
    }
    const response = await http.post(getQishuiXHeadersSignUrl(), payload, {
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Authorization: `Bearer ${key}`,
        "User-Agent": QISHUI_XHEADERS_CLIENT_USER_AGENT,
      },
      timeout: 15000,
    });
    const returnedDevice = response.data?.device;
    const cachedDevice = qishuiMediaDeviceByInstance[instance];
    if (
      instance === QISHUI_XHEADERS_ANDROID_INSTANCE &&
      !includeDevice &&
      cachedDevice?.device_id &&
      returnedDevice?.device_id &&
      cachedDevice.device_id !== returnedDevice.device_id &&
      !returnedDevice.iid
    ) {
      return signQishuiMediaRequest(instance, url, bodyBytes, khronos, commonParams, true);
    }
    const requiredNames =
      instance === QISHUI_XHEADERS_PC_INSTANCE
        ? QISHUI_PC_XHEADERS_NAMES
        : QISHUI_ANDROID_XHEADERS_NAMES.filter((name) => bodyBytes.length || name !== "x-ss-stub");
    return {
      headers: normalizeSignedXHeaders(response.data?.headers, requiredNames),
      device:
        response.data?.device && typeof response.data.device === "object"
          ? Object.assign({}, qishuiMediaDeviceByInstance[instance] || {}, response.data.device)
          : null,
    };
  }

  async function prepareSignedQishuiAndroidRequest(endpoint, bodyBytes, extraParams = {}) {
    if (
      endpoint !== "comments" &&
      !/^comments\/[A-Za-z0-9_-]{1,128}\/replies$/.test(endpoint)
    )
      throw new Error("Android signer endpoint mismatch");
    if (
      !getQishuiXHeadersKey({
        allowEmpty: true,
      })
    ) {
      return null;
    }
    let lastError = null;
    for (let attempt = 0; attempt < QISHUI_XHEADERS_SIGN_ATTEMPTS; attempt++) {
      const requestTicket = String(Date.now() + attempt);
      const params = getMediaV2ApiParams(extraParams, requestTicket);
      let activeParams = params;
      let wire = splitQishuiMediaParams(endpoint, params);
      let requestUrl = wire.url;
      try {
        let signed = await signQishuiMediaRequest(
          QISHUI_XHEADERS_ANDROID_INSTANCE,
          requestUrl,
          bodyBytes,
          null,
          wire.common,
        );
        if (qishuiDeviceDrift(params, signed.device)) {
          rememberQishuiMediaDevice(QISHUI_XHEADERS_ANDROID_INSTANCE, signed.device);
          const replaced = getMediaV2ApiParams(extraParams, requestTicket);
          activeParams = replaced;
          wire = splitQishuiMediaParams(endpoint, replaced);
          requestUrl = wire.url;
          signed = await signQishuiMediaRequest(
            QISHUI_XHEADERS_ANDROID_INSTANCE,
            requestUrl,
            bodyBytes,
            null,
            wire.common,
          );
        }
        rememberQishuiMediaDevice(QISHUI_XHEADERS_ANDROID_INSTANCE, signed.device);
        if (
          !signed.device?.device_id ||
          !signed.device?.iid ||
          qishuiDeviceDrift(activeParams, signed.device)
        ) {
          throw new Error("Android device changed during signing");
        }
        const signedHeaders = signed.headers;
        const expectedKhronos = String(Math.floor(Number(requestTicket) / 1000));
        if (signedHeaders["X-Khronos"] !== expectedKhronos) {
          lastError = new Error("X-Headers 时间参数不一致");
          continue;
        }
        return {
          requestUrl,
          requestTicket,
          headers: Object.assign(
            {},
            getMediaV2ApiHeaders(),
            {
              "X-SS-Req-Ticket": requestTicket,
              "x-common-params-v2": wire.common,
            },
            signedHeaders,
          ),
        };
      } catch (error) {
        if (!isRetryableQishuiSignError(error)) {
          throw error;
        }
        lastError = error;
      }
    }
    throw lastError || new Error("X-Headers 签名失败，请稍后重试");
  }

  function getPcApiHeaders() {
    const headers = Object.assign({}, QISHUI_PC_API_HEADERS);
    const sessionId = getQishuiPcSessionId();
    if (sessionId) {
      headers["Cookie"] = `sessionid=${sessionId}`;
    }
    return headers;
  }

  async function prepareSignedQishuiPcRequest(endpoint, bodyBytes, extraParams = {}) {
    getQishuiPcSessionId();
    if (
      !getQishuiXHeadersKey({
        allowEmpty: true,
      })
    ) {
      return null;
    }
    const khronos = Math.floor(Date.now() / 1000);
    let requestUrl = http.getUri({
      url: `${QISHUI_PC_API_BASE}/${endpoint}`,
      params: getPcApiParams(extraParams),
    });
    let signed = await signQishuiRequest(
      QISHUI_XHEADERS_PC_INSTANCE,
      requestUrl,
      bodyBytes,
      khronos,
    );
    if (qishuiDeviceDrift(getPcApiParams(extraParams), signed.device)) {
      rememberQishuiDevice(QISHUI_XHEADERS_PC_INSTANCE, signed.device);
      requestUrl = http.getUri({
        url: `${QISHUI_PC_API_BASE}/${endpoint}`,
        params: getPcApiParams(extraParams),
      });
      signed = await signQishuiRequest(QISHUI_XHEADERS_PC_INSTANCE, requestUrl, bodyBytes, khronos);
    }
    if (
      !signed.device?.device_id ||
      !signed.device?.iid ||
      qishuiDeviceDrift(getPcApiParams(extraParams), signed.device)
    ) {
      throw new Error("设备信息已变化，请重试");
    }
    rememberQishuiDevice(QISHUI_XHEADERS_PC_INSTANCE, signed.device);
    return {
      requestUrl,
      headers: Object.assign(
        {},
        getPcApiHeaders(),
        {
          "x-khronos": String(khronos),
        },
        signed.headers,
      ),
    };
  }

  async function fetchPcTrackV2(trackId) {
    const bodyText = JSON.stringify({
      track_id: String(trackId),
      media_type: "track",
      queue_type: "daily_mix",
      scene_name: "track_reco",
    });
    const bodyBytes = bytesFrom(bodyText, "utf8");
    const signedRequest = await prepareSignedQishuiPcRequest("track_v2", bodyBytes);
    if (!signedRequest) {
      return null;
    }
    const response = await http.post(signedRequest.requestUrl, bodyBytes, {
      headers: signedRequest.headers,
      timeout: 20000,
      transformRequest: [(data) => data],
    });
    const data = response.data;
    const status = data?.status_code ?? data?.status_info?.status_code;
    if (!data || typeof data !== "object" || (status != null && Number(status) !== 0)) {
      throw new Error("PC 音源请求失败，请检查登录状态后重试");
    }
    return normalizeMediaV2Data(data, trackId);
  }

  async function fetchTrackPlaybackData(trackId) {
    const pcData = await fetchPcTrackV2(trackId);
    const videoModel = pcData?.track_player?.video_model;
    if (isPreviewVideoModel(videoModel)) {
      throw new Error("当前账号仅返回试听，请检查 PC 登录状态");
    }
    const playInfoList = parseVideoModelToPlayInfoList(videoModel);
    if (!playInfoList.length) throw new Error("未返回可播放音源，请检查 PC 登录状态");
    return { trackData: pcData, playInfoList, source: "pc_track_v2" };
  }

  async function qishuiPcGet(path, params = {}, includeSession = false, timeout = 0) {
    const sessionId = includeSession ? getQishuiPcSessionId() : "";
    const headers = sessionId
      ? Object.assign({}, QISHUI_PC_API_HEADERS, {
          Cookie: `sessionid=${sessionId}`,
        })
      : QISHUI_PC_API_HEADERS;
    const response = await http.get(`${QISHUI_PC_API_BASE}${path}`, {
      params: getPcApiParams(params),
      headers,
      ...(timeout
        ? {
            timeout,
          }
        : {}),
    });
    return response.data;
  }

  async function qishuiPcPost(path, data = {}, params = {}) {
    const response = await http.post(`${QISHUI_PC_API_BASE}${path}`, data, {
      params: getPcApiParams(params),
      headers: QISHUI_PC_API_HEADERS,
    });
    return response.data;
  }

  async function fetchTrackDetail(trackId) {
    return fetchPcTrackV2(trackId);
  }

  async function qishuiPcArtistGet(artistId, collection = "", params = {}) {
    if (!/^\d{1,20}$/.test(String(artistId)) || !["", "tracks", "albums"].includes(collection)) {
      throw new Error("作者信息无效，请重新搜索");
    }
    const signed = await prepareSignedQishuiPcRequest(
      `artists/${artistId}${collection ? `/${collection}` : ""}`,
      bytesAlloc(0),
      params,
    );
    if (!signed) throw new Error("请配置有效的 X-Headers Key");
    const response = await http.get(signed.requestUrl, {
      headers: Object.assign({}, getPcApiHeaders(), {
        "X-Helios": signed.headers["X-Helios"],
        "X-Medusa": signed.headers["X-Medusa"],
      }),
      timeout: 15000,
    });
    const data = response.data;
    const statusCode = data?.status_code ?? data?.status_info?.status_code;
    if (
      !data ||
      typeof data !== "object" ||
      (statusCode != null && Number(statusCode) !== 0) ||
      (collection &&
        !Array.isArray(data[collection]) &&
        !(data[collection] == null && data.next_cursor != null && !data.has_more))
    ) {
      throw new Error("作者作品获取失败，请稍后重试");
    }
    return data;
  }

  async function fetchArtistAlbumsPage(artistId, page, artist = {}) {
    const apiData = await qishuiPcArtistGet(artistId, "albums", {
      cursor: request._sourceCursor || "0",
      count: String(PAGE_SIZE),
    });
    request._next = apiData.has_more
      ? String(apiData.next_cursor ?? request._offset + PAGE_SIZE)
      : null;
    return {
      isEnd: !apiData.has_more,
      artistItem: artistWorksItem(artist, "album", apiData.total_count, apiData.total),
      data: (apiData.albums || []).map(parseAlbumItem).filter(Boolean),
    };
  }

  async function requestPlaylistDetailPage(playlistId, cursor) {
    let lastError;
    for (let attempt = 0; attempt < 2; attempt++) {
      try {
        const data = await qishuiPcGet(
          "/playlist/detail",
          {
            playlist_id: playlistId,
            cursor,
            count: String(PAGE_SIZE),
          },
          false,
          15000,
        );
        if (!data || Number(data.status_code || 0) !== 0 || !Array.isArray(data.media_resources)) {
          throw new Error("汽水歌单分页响应无效");
        }
        return data;
      } catch (error) {
        lastError = error;
      }
    }
    throw lastError;
  }

  let collectionSnapshotWriteError;
  async function saveCollectionSnapshot(key, saved) {
    try {
      if (sdk.bytes.encode(saved, "utf8").length / 2 > 4 * 1024 * 1024)
        throw new Error("Playlist snapshot exceeds supported size; use a smaller playlist");
      const candidates = [
        "v2-playlist-batch:0",
        "v2-playlist-batch:1",
        "v2-web-playlist:0",
        "v2-web-playlist:1",
        "v2-playlist-recommendations:0",
        "v2-playlist-recommendations:1",
        ...Array.from({ length: 16 }, (_, slot) => "v2-search-batch:" + slot),
      ].filter((candidate) => candidate !== key);
      let index = 0;
      for (;;) {
        try {
          await sdk.storage.set(key, saved);
          return;
        } catch (error) {
          if (
            !String(error?.message || error).includes("plugin storage quota exceeded") ||
            index >= candidates.length
          )
            throw error;
          // The host has a shared 10 MiB quota. Evicted cursors retain revision checks.
          await sdk.storage.remove(candidates[index++]);
        }
      }
    } catch (error) {
      collectionSnapshotWriteError = error;
      throw error;
    }
  }

  async function fetchPlaylistDetailFromApi(playlistId) {
    const source = request._sourceCursor || "";
    const batch = request._playlistBatch;
    let page;
    let revision;
    if (batch) {
      let snapshot;
      try {
        const saved = await sdk.storage.get("v2-playlist-batch:" + batch.slot);
        if (
          typeof saved === "string" &&
          sdk.bytes.encode(saved, "utf8").length / 2 <= 4 * 1024 * 1024
        )
          snapshot = JSON.parse(saved);
      } catch {}
      if (
        !snapshot ||
        snapshot.binding !== request._binding ||
        snapshot.source !== source ||
        snapshot.revision !== batch.revision ||
        !Number.isFinite(snapshot.expiresAt) ||
        snapshot.expiresAt <= Date.now() ||
        !Array.isArray(snapshot.page?.media_resources) ||
        snapshot.page.media_resources.length > 10000 ||
        batch.index >= snapshot.page.media_resources.length
      )
        throw new Error("Playlist snapshot expired; restart the import");
      page = snapshot.page;
      revision = snapshot.revision;
    } else {
      page = await requestPlaylistDetailPage(playlistId, source);
    }
    if (request._metadataOnly) {
      request._end = true;
      request._next = null;
      return {
        playlistInfo: page.playlist || null,
        media_resources: page.media_resources.slice(0, 1),
        has_more: false,
        next_cursor: null,
      };
    }
    const more = page.has_more === true || page.has_more === 1 || page.has_more === "1";
    const next = more ? String(page.next_cursor ?? "") : null;
    if (more && (!next || next === source || !page.media_resources.length))
      throw new Error("Invalid playlist cursor");
    // Preserve a native batch when the source returns more than the requested count.
    // Advance its native cursor only after every buffered member has been returned.
    // Keep two size-limited snapshots for 15 minutes; eviction fails explicitly.
    const index = batch?.index || 0;
    const resources = page.media_resources.slice(index, index + PAGE_SIZE);
    const within = index + resources.length < page.media_resources.length;
    request._end = !within && !more;
    request._next = within ? source : next;
    request._playlistBatch = undefined;
    if (within) {
      let slot = batch?.slot;
      if (!batch) {
        if (page.media_resources.length > 10000)
          throw new Error("Playlist batch exceeds supported size");
        revision = sdk.crypto.randomBytes(32);
        const saved = JSON.stringify({
          binding: request._binding,
          source,
          revision,
          expiresAt: Date.now() + 900000,
          page,
        });
        slot = parseInt(request._binding.slice(0, 8), 16) % 2;
        await saveCollectionSnapshot("v2-playlist-batch:" + slot, saved);
      }
      request._playlistBatch = { slot, index: index + resources.length, revision };
    }
    return {
      playlistInfo: page.playlist || null,
      media_resources: resources,
      has_more: more,
      next_cursor: page.next_cursor,
    };
  }

  async function fetchPlaylistDetailFromWeb(playlistId) {
    try {
      const response = await http.get(QISHUI_WEB_SHARE_URL, {
        params: {
          playlist_id: playlistId,
        },
        headers: QISHUI_WEB_SHARE_HEADERS,
        responseType: "text",
        transformResponse: [(data) => data],
        validateStatus: (status) => status >= 200 && status < 500,
      });
      const playlistDetail = parseWebPlaylistDetail(response.data);
      if (
        hasValidPlaylistDetail(playlistDetail) &&
        String(playlistDetail?.playlistInfo?.id || "") === String(playlistId)
      ) {
        return playlistDetail;
      }
    } catch (error) {
      return null;
    }
    return null;
  }

  async function fetchPlaylistDetail(playlistId) {
    const snapshotKey =
      "v2-web-playlist:" + (parseInt(String(request._binding || "0").slice(0, 8), 16) % 2);
    if (request._sourceCursor === "web") {
      let snapshot;
      try {
        const saved = await sdk.storage.get(snapshotKey);
        if (
          typeof saved === "string" &&
          sdk.bytes.encode(saved, "utf8").length / 2 <= 4 * 1024 * 1024
        )
          snapshot = JSON.parse(saved);
      } catch {}
      if (
        !snapshot ||
        snapshot.binding !== request._binding ||
        snapshot.revision !== request._webRevision ||
        snapshot.playlistId !== String(playlistId) ||
        snapshot.expiresAt <= Date.now() ||
        !hasValidPlaylistDetail(snapshot.detail)
      )
        throw new Error("Playlist snapshot expired; restart the import");
      request._end = undefined;
      request._next = "web";
      return { ...snapshot.detail, _static: true };
    }
    let apiDetail, apiError;
    try {
      if (request._sourceCursor !== "web") apiDetail = await fetchPlaylistDetailFromApi(playlistId);
    } catch (error) {
      // A source continuation must fail, never silently switch its index.
      if (error === collectionSnapshotWriteError || request._offset || request._sourceCursor)
        throw error;
      apiError = error;
    }
    if (hasValidPlaylistDetail(apiDetail)) {
      return apiDetail;
    }
    if (request._sourceCursor !== "web" && (request._offset || request._sourceCursor))
      throw new Error("Invalid playlist continuation response");
    const webDetail = await fetchPlaylistDetailFromWeb(playlistId);
    if (hasValidPlaylistDetail(webDetail)) {
      if (request._metadataOnly)
        return {
          ...webDetail,
          media_resources: webDetail.media_resources.slice(0, 1),
          _static: true,
        };
      const playlist = normalizePlaylist(webDetail.playlistInfo);
      const total = playlistSheetItem(
        {},
        playlist?.count_tracks,
        playlist?.resource_cnt?.track_cnt,
      ).worksNum;
      if (total != null && webDetail.media_resources.length < total) {
        throw new Error("汽水网页歌单返回不完整，请重试");
      }
      request._webRevision = sdk.crypto.randomBytes(16);
      const saved = JSON.stringify({
        binding: request._binding,
        revision: request._webRevision,
        playlistId: String(playlistId),
        expiresAt: Date.now() + 900000,
        detail: webDetail,
      });
      await saveCollectionSnapshot(snapshotKey, saved);
      request._end = undefined;
      request._next = "web";
      return { ...webDetail, _static: true };
    }
    if (apiError) throw apiError;
    throw new Error("汽水歌单读取失败，请重试");
  }

  // 数据转换
  function isEncryptedPlayback(playInfo) {
    const method = String(playInfo?.EncryptionMethod || "").toLowerCase();
    return Boolean(playInfo?.PlayAuth) || method.includes("cenc");
  }

  function buildDouyinImageUrl(uri, templatePrefix, size = "960:960") {
    return `${DOUYIN_IMAGE_BASE_URL}${uri}~${templatePrefix}-resize:${size}.png`;
  }

  function buildImageUrlFromCover(urlCover, size = "960:960") {
    if (!urlCover) return "";
    if (typeof urlCover === "string") return urlCover;
    if (urlCover.uri && urlCover.template_prefix) {
      return buildDouyinImageUrl(urlCover.uri, urlCover.template_prefix, size);
    }
    if (Array.isArray(urlCover.urls) && urlCover.urls.length > 0) {
      const firstUrl = urlCover.urls[0];
      if (!urlCover.uri || String(firstUrl).includes(urlCover.uri)) {
        return firstUrl;
      }
      return `${firstUrl}${urlCover.uri}`;
    }
    return "";
  }

  function buildSingerList(artists = []) {
    return artists
      .map((artist) => {
        const artistInfo = artist?.user_info || artist?.author_info || artist || {};
        return {
          id: artist?.id || artistInfo.artist_id || artistInfo.id || "",
          name: artist?.name || artistInfo.name || artistInfo.nickname || "",
          avatar:
            artistInfo.avatar ||
            buildImageUrlFromCover(artistInfo.url_avatar, "100:100") ||
            buildImageUrlFromCover(artistInfo.medium_avatar_url, "100:100") ||
            buildImageUrlFromCover(artistInfo.thumb_avatar_url, "100:100") ||
            "",
        };
      })
      .filter((artist) => artist.id || artist.name);
  }

  function parseQishuiSessionValue(raw) {
    if (!raw || typeof raw !== "string") {
      return "";
    }
    const trimmed = raw.trim();
    const match = trimmed.match(/(?:^|[;\s])sessionid=([^;]+)/i);
    if (match) {
      return match[1].trim();
    }
    if (trimmed && !trimmed.includes("=")) {
      return trimmed;
    }
    return "";
  }

  function isRetryableQishuiSignError(error) {
    const status = Number(error?.response?.status || 0);
    const code = String(error?.response?.data?.code || "");
    return (
      (status === 400 || status === 500) && (code === "invalid_request" || code === "signing_error")
    );
  }

  function parseVideoModelToPlayInfoList(videoModel) {
    if (!videoModel) {
      return [];
    }
    let videoModelObj = videoModel;
    if (typeof videoModel === "string") {
      try {
        videoModelObj = JSON.parse(videoModel);
      } catch (error) {
        sdk.log.error(`[汽水音乐] video_model 解析失败: ${error.message}`);
        return [];
      }
    }
    if (!Array.isArray(videoModelObj?.video_list)) {
      return [];
    }
    return videoModelObj.video_list.map((video) => ({
      Bitrate: video.video_meta?.bitrate || 0,
      FileHash: video.video_meta?.file_hash || "",
      Size: video.video_meta?.size || 0,
      Height: 0,
      Width: 0,
      Format: video.video_meta?.vtype || "",
      Codec: video.video_meta?.codec_type || "",
      Logo: "",
      Definition: "",
      Quality: video.video_meta?.quality || "",
      Duration: video.video_duration || 0,
      EncryptionMethod: video.encrypt_info?.encryption_method || "",
      PlayAuth: video.encrypt_info?.spade_a || "",
      PlayAuthID: video.encrypt_info?.kid || "",
      MainPlayUrl: video.main_url || "",
      BackupPlayUrl: video.backup_url || "",
      UrlExpire: video.url_expire || 0,
      FileID: video.video_meta?.file_id || "",
      P2pVerifyURL: "",
      PreloadInterval: 60,
      PreloadMaxStep: 10,
      PreloadMinStep: 5,
      PreloadSize: 327680,
      CheckInfo: "",
    }));
  }

  function resolveReturnedQuality(playInfo, requestedQuality) {
    const qishuiQuality = playInfo?.Quality;
    if (qishuiQuality === "spatial") {
      return requestedQuality === "atmos_plus" ? "atmos_plus" : "atmos";
    }
    return QISHUI_QUALITY_TO_BAKA[qishuiQuality] || requestedQuality;
  }

  function isFixedPreviewDuration(value) {
    return value === 60 || value === 30 || value === "60" || value === "30";
  }

  function parseVideoModelObject(videoModel) {
    if (!videoModel) {
      return null;
    }
    if (typeof videoModel === "string") {
      try {
        return JSON.parse(videoModel);
      } catch (error) {
        sdk.log.error(`[汽水音乐] video_model 解析失败: ${error.message}`);
        return null;
      }
    }
    return videoModel;
  }

  function isPreviewVideoModel(videoModel) {
    const videoModelObj = parseVideoModelObject(videoModel);
    const videoList = videoModelObj?.video_list;
    if (!Array.isArray(videoList) || videoList.length === 0) {
      return false;
    }
    return videoList.some((video) => isFixedPreviewDuration(video?.video_duration));
  }

  function normalizeMediaV2Data(apiData, trackId) {
    const media = Array.isArray(apiData?.media)
      ? apiData.media.find((item) => String(item?.id) === String(trackId)) || apiData.media[0]
      : null;
    const item = Array.isArray(apiData?.items)
      ? apiData.items.find((entry) => String(entry?.id) === String(trackId)) || apiData.items[0]
      : null;
    const wrapper = media?.entity?.track_wrapper || item?.entity?.track_wrapper || {};
    const track =
      wrapper.track || media?.entity?.track || item?.entity?.track || media?.track || apiData?.track || null;
    return {
      status_info: apiData?.status_info,
      track,
      track_player: track?.player_info || wrapper.player_info || media?.track_player || apiData?.track_player || null,
      lyric: track?.lyric || wrapper.lyric || media?.lyric || apiData?.lyric || null,
      media,
    };
  }

  function getPositiveNumber(value) {
    const number = Number(value);
    return Number.isFinite(number) && number > 0 ? number : 0;
  }

  function normalizeDurationSeconds(duration) {
    const number = getPositiveNumber(duration);
    if (!number) {
      return undefined;
    }
    return Math.floor(number > 10000 ? number / 1000 : number);
  }

  function getQueryParamFromUrl(url, key) {
    const escapedKey = String(key).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = String(url || "").match(new RegExp(`[?&]${escapedKey}=([^&#]+)`));
    return match ? decodeURIComponent(match[1]) : "";
  }

  function getVideoUrl(videoOptions = {}) {
    return (
      videoOptions.url ||
      videoOptions.play_url ||
      videoOptions.video_url ||
      videoOptions.main_url ||
      ""
    );
  }

  function getVideoBitrate(videoOptions = {}, fallbackBitrate = 192000) {
    return getExplicitVideoBitrate(videoOptions) || fallbackBitrate;
  }

  function getVideoResolution(videoOptions = {}) {
    const width = getPositiveNumber(videoOptions.width);
    const height = getPositiveNumber(videoOptions.height);
    if (width && height) {
      return width >= height ? `${height}p` : `${width}x${height}`;
    }
    if (height) {
      return `${height}p`;
    }
    return "";
  }

  function getVideoDeclaredSize(videoOptions = {}) {
    return getPositiveNumber(
      videoOptions.size || videoOptions.Size || videoOptions.file_size || videoOptions.FileSize,
    );
  }

  function resolveVideoQualityKey(bitrate) {
    if (bitrate >= 300000) {
      return "320k";
    }
    if (bitrate >= 160000) {
      return "192k";
    }
    return "128k";
  }

  function createVideoQualityEntry(videoOptions = {}, size = 0, fallbackBitrate = 192000) {
    const bitrate = getVideoBitrate(videoOptions, fallbackBitrate);
    const resolvedSize =
      getPositiveNumber(size) ||
      getVideoDeclaredSize(videoOptions) ||
      estimateVideoSize(videoOptions, bitrate);
    return {
      size: resolvedSize,
      bitrate,
      qishuiQuality: "ugc_video",
      videoQuality: getVideoResolution(videoOptions),
      width: getPositiveNumber(videoOptions.width) || undefined,
      height: getPositiveNumber(videoOptions.height) || undefined,
      url: videoOptions.url || "",
      vid: videoOptions.video_id || videoOptions.vid || videoOptions.id || "",
    };
  }

  async function createVideoQualitiesFromOptions(videoOptions = {}) {
    const declaredSize = getVideoDeclaredSize(videoOptions);
    const size = declaredSize || (await getRemoteContentLength(videoOptions.url));
    const entry = createVideoQualityEntry(videoOptions, size);
    return {
      [resolveVideoQualityKey(entry.bitrate)]: entry,
    };
  }

  function createVideoQualitiesFromTrack(track = {}) {
    const url = getVideoUrl(track);
    const hasEstimateInput = !!getPositiveNumber(track.duration || track.offsetDuration);
    if (
      !url &&
      !getVideoDeclaredSize(track) &&
      !getExplicitVideoBitrate(track) &&
      !hasEstimateInput
    ) {
      return {};
    }
    const entry = createVideoQualityEntry(
      Object.assign({}, track, {
        url,
        video_id: track.video_id || track.vid || track.id,
      }),
      0,
      128000,
    );
    return {
      [resolveVideoQualityKey(entry.bitrate)]: entry,
    };
  }

  function pickVideoQualityEntry(qualities = {}, requestedQuality) {
    if (requestedQuality && qualities[requestedQuality]) {
      return {
        quality: requestedQuality,
        entry: qualities[requestedQuality],
      };
    }
    for (const quality of VIDEO_QUALITY_PICK_ORDER) {
      if (qualities[quality]) {
        return {
          quality,
          entry: qualities[quality],
        };
      }
    }
    const firstQuality = Object.keys(qualities)[0];
    return firstQuality
      ? {
          quality: firstQuality,
          entry: qualities[firstQuality],
        }
      : null;
  }

  function isUsableVideoQualityEntry(entry) {
    return !!entry?.url && !!getPositiveNumber(entry.size);
  }

  function withQishuiPlatform(...items) {
    return Object.assign({}, ...items, {
      platform: manifest.id,
    });
  }

  function createQualitiesFromBitRates(bitRates = []) {
    const qualities = {};
    if (!Array.isArray(bitRates)) {
      return qualities;
    }
    const spatialEntries = [];
    bitRates.forEach((bitRate) => {
      const qishuiQuality = bitRate?.quality;
      const bitrate = bitRate.br || QISHUI_QUALITY_FALLBACK_BITRATE[qishuiQuality];
      if (qishuiQuality === "spatial") {
        spatialEntries.push({
          size: bitRate.size,
          bitrate,
          qishuiQuality,
        });
        return;
      }
      const qualityKey = QISHUI_QUALITY_TO_BAKA[qishuiQuality];
      if (!qualityKey) {
        return;
      }
      qualities[qualityKey] = {
        size: bitRate.size,
        bitrate,
        qishuiQuality,
      };
    });
    assignSpatialQualities(qualities, spatialEntries);
    return qualities;
  }

  // A declared quality is not proof that this response grants playback access.
  function isUsableQishuiPlayInfo(playInfo) {
    const url = playInfo?.MainPlayUrl || playInfo?.BackupPlayUrl;
    if (typeof url !== "string" || !/^https?:\/\//i.test(url)) return false;
    if (!isEncryptedPlayback(playInfo)) return true;
    try {
      return /^[0-9a-f]{32}$/i.test(decodeSpadePlayAuth(playInfo.PlayAuth));
    } catch {
      return false;
    }
  }

  function assignSpatialQualities(qualities, entries) {
    const sortedEntries = entries
      .filter(Boolean)
      .sort((a, b) => getQualityEntryScore(b) - getQualityEntryScore(a));
    if (sortedEntries.length === 0) {
      return;
    }
    if (sortedEntries.length > 1) {
      qualities["atmos_plus"] = sortedEntries[0];
      qualities["atmos"] = sortedEntries[1];
    } else {
      qualities["atmos"] = sortedEntries[0];
    }
  }

  function normalizeTrack(track) {
    return (
      track?.entity?.track_wrapper?.track ||
      track?.entity?.track ||
      track?.entity?.video ||
      track?.entity?.ugc_video ||
      track?.track ||
      track
    );
  }

  function isVideoTrack(track = {}, rawTrack = track) {
    return !!(
      rawTrack?.entity?.video ||
      rawTrack?.entity?.ugc_video ||
      rawTrack?.type === "video" ||
      rawTrack?.media_type === "video" ||
      track.video_id ||
      track.ugc_video_id ||
      track.type === "ugc_video" ||
      track.video_type === "ugc_video" ||
      track.media_type === "ugc_video" ||
      track.videoName ||
      getVideoUrl(track)
    );
  }

  function normalizeAlbum(album) {
    return album?.entity?.album || album?.album || album;
  }

  function normalizeArtist(artist) {
    return artist?.entity?.artist || artist?.artist || artist;
  }

  function normalizePlaylist(playlist) {
    return playlist?.entity?.playlist || playlist?.playlist || playlist;
  }

  function pickQishuiQuality(musicItem, quality) {
    const exactQuality = musicItem?.qualities?.[quality]?.qishuiQuality;
    if (exactQuality) {
      return exactQuality;
    }
    return BAKA_QUALITY_TO_QISHUI[quality] || "higher";
  }

  function escapeQrcText(text) {
    return String(text || "")
      .replace(/\(/g, "（")
      .replace(/\)/g, "）");
  }

  function parseQishuiKrcToQrc(krcContent) {
    if (!krcContent || typeof krcContent !== "string") {
      return null;
    }
    const qrcLines = [];
    const lines = krcContent.replace(/\r/g, "").split("\n");
    const wordPattern = /<(\d+),(\d+),\d+>([^<]*)/g;
    for (const line of lines) {
      const lineMatch = line.trim().match(/^\[(\d+),(\d+)\](.*)$/);
      if (!lineMatch) {
        continue;
      }
      const lineStartMs = Number(lineMatch[1]);
      const lineDurationMs = Number(lineMatch[2]);
      const content = lineMatch[3] || "";
      const qrcWords = [];
      let match;
      wordPattern.lastIndex = 0;
      while ((match = wordPattern.exec(content)) !== null) {
        const wordOffsetMs = Number(match[1]);
        const wordDurationMs = Number(match[2]);
        const wordText = escapeQrcText(match[3]);
        if (!wordText) {
          continue;
        }
        qrcWords.push(`${wordText}(${lineStartMs + wordOffsetMs},${wordDurationMs})`);
      }
      if (qrcWords.length > 0) {
        qrcLines.push(`[${lineStartMs},${lineDurationMs}]${qrcWords.join("")}`);
      }
    }
    return qrcLines.length > 0 ? qrcLines.join("\n") : null;
  }

  function extractLyricText(value) {
    if (!value) {
      return "";
    }
    if (typeof value === "string") {
      return value;
    }
    if (typeof value.content === "string") {
      return value.content;
    }
    if (typeof value.lyric === "string") {
      return value.lyric;
    }
    return "";
  }

  function pickLangTranslation(lyric, matcher) {
    const langTranslations = lyric?.lang_translations;
    if (!langTranslations || typeof langTranslations !== "object") {
      return "";
    }
    const sourceLang = String(lyric?.lang || "").toUpperCase();
    for (const [key, value] of Object.entries(langTranslations)) {
      const lang = String(key).toUpperCase();
      if (lang === sourceLang || !matcher(lang)) {
        continue;
      }
      const text = extractLyricText(value);
      if (text) {
        return text;
      }
    }
    return "";
  }

  function extractTranslationLyric(lyric) {
    return (
      extractLyricText(lyric?.translations?.cn) ||
      extractLyricText(lyric?.translations?.zh) ||
      extractLyricText(lyric?.translation) ||
      pickLangTranslation(lyric, (lang) => lang.startsWith("ZH")) ||
      ""
    );
  }

  function extractRomanizationLyric(lyric) {
    return (
      extractLyricText(lyric?.romanization) ||
      extractLyricText(lyric?.romaji) ||
      extractLyricText(lyric?.translations?.romanization) ||
      extractLyricText(lyric?.translations?.romaji) ||
      pickLangTranslation(lyric, (lang) => /ROMAJI|ROMAN|LATN|PINYIN|(^|-)RM(-|$)/.test(lang)) ||
      ""
    );
  }

  function extractRouterData(html) {
    if (!html || typeof html !== "string") return null;
    const assignment = "_ROUTER_DATA = ";
    const startIndex = html.indexOf(assignment);
    if (startIndex === -1) return null;
    const jsonStart = startIndex + assignment.length;
    let jsonEnd = html.indexOf(";\nfunction runWindowFn", jsonStart);
    if (jsonEnd === -1) {
      jsonEnd = html.indexOf(";</script>", jsonStart);
    }
    if (jsonEnd === -1) return null;
    try {
      return JSON.parse(html.slice(jsonStart, jsonEnd));
    } catch (error) {
      return null;
    }
  }

  function parseWebPlaylistDetail(html) {
    const routerData = extractRouterData(html);
    const playlistPage = routerData?.loaderData?.playlist_page;
    if (!playlistPage) return null;
    return {
      playlistInfo: playlistPage.playlistInfo || null,
      media_resources: Array.isArray(playlistPage.medias) ? playlistPage.medias : [],
    };
  }

  function hasValidPlaylistDetail(playlistDetail) {
    if (!playlistDetail || !Array.isArray(playlistDetail.media_resources)) return false;
    const playlist = normalizePlaylist(playlistDetail.playlistInfo);
    const total = playlistSheetItem(
      {},
      playlist?.count_tracks,
      playlist?.resource_cnt?.track_cnt,
    ).worksNum;
    return playlistDetail.media_resources.length > 0 || total === 0;
  }

  function createRecommendSheetFromTopList(topListItem) {
    return {
      id: topListItem.id,
      title: topListItem.title,
      artist: "汽水音乐",
      createUserId: "",
      description: topListItem.description,
      artwork: topListItem.coverImg,
      createTime: 0,
      fee: 0,
      _bakaSourceType: "toplist",
    };
  }

  function parseRankTrackItem(rankItem, index = 0) {
    const musicItem = parseTrackItem(rankItem?.track);
    if (musicItem && rankItem?.rank) {
      musicItem.rank = rankItem.rank.rank || index + 1;
      musicItem.rankDelta = rankItem.rank.rank_delta || "0";
    }
    return musicItem;
  }

  function parseTrackItem(track) {
    const rawTrack = track;
    track = normalizeTrack(track);
    if (!track) return null;
    const vipFee = getVipFee(track?.["label_info"]?.["only_vip_playable"]);
    const album = track.album || {};
    const isVideo = isVideoTrack(track, rawTrack);
    const videoId = track.video_id || track.ugc_video_id || track.id || track.vid;
    const videoQuality = isVideo ? getVideoResolution(track) : undefined;
    const artwork = album.url_cover
      ? buildImageUrlFromCover(album.url_cover)
      : buildImageUrlFromCover(track.cover_url) ||
        track.image_url?.urls?.[0] ||
        track.share_cover_url?.urls?.[0] ||
        track.coverURL ||
        track.firstFrameURL ||
        "";
    const audioQualities = createQualitiesFromBitRates(track.bit_rates);
    const videoQualities = isVideo ? createVideoQualitiesFromTrack(track) : {};
    const qualities = isVideo ? videoQualities : audioQualities;
    const artistEntries =
      Array.isArray(track.artists) && track.artists.length > 0
        ? track.artists
        : track.author_info
          ? [track.author_info]
          : [];
    const singerList = buildSingerList(artistEntries);
    const primaryArtist = singerList[0] || {};
    return {
      id: track.id || track.video_id || track.ugc_video_id,
      title: track.name || track.title || track.videoName || track.desc || "",
      artist: primaryArtist.name || track.artistName || track.author || "",
      artistId: primaryArtist.id,
      singerList,
      album: album.name || "",
      albumId: album.id || "",
      artwork,
      duration: normalizeDurationSeconds(track.duration || track.duration_ms),
      qualities,
      fee: vipFee,
      mv: isVideo ? videoId : undefined,
      vid: isVideo ? videoId : track.vid || track.video_id,
      is_video: isVideo || undefined,
      videoId: isVideo ? videoId : undefined,
      videoQuality,
    };
  }

  function parsePlaylistMediaResource(mediaResource) {
    return parseTrackItem(mediaResource);
  }

  function formatAlbumReleaseDate(value) {
    if (value == null || value === "") return "";
    // Qishui supplies epoch seconds; the search UI accepts a display date string.
    if (typeof value === "number" || /^\d{10,13}$/.test(String(value))) {
      const timestamp = Number(value);
      if (!Number.isFinite(timestamp) || timestamp <= 0) return "";
      const date = new Date(timestamp < 1e12 ? timestamp * 1000 : timestamp);
      return Number.isFinite(date.getTime()) ? date.toISOString().slice(0, 10) : "";
    }
    return typeof value === "string" ? value : "";
  }

  function parseAlbumItem(albumItem) {
    const album = normalizeAlbum(albumItem);
    if (!album) return null;
    const description =
      album.intro || (Array.isArray(album.pclines) ? album.pclines.join("\n") : "");
    return {
      id: album.id,
      title: album.name || "",
      artist: buildSingerList(album.artists || [])
        .map((artist) => artist.name)
        .filter(Boolean)
        .join(" / "),
      artwork: buildImageUrlFromCover(album.url_cover),
      date: formatAlbumReleaseDate(album.release_date),
      description,
      worksNum: album.count_tracks,
    };
  }

  function parseArtistItem(artistItem) {
    const artist = normalizeArtist(artistItem);
    if (!artist) return null;
    return {
      id: artist.id,
      name: artist.name || artist.simple_display_name || "",
      avatar:
        buildImageUrlFromCover(artist.url_avatar) ||
        buildImageUrlFromCover(artist.user?.medium_avatar_url),
      description: artist.description || "",
      fans: artist.stats?.count_collected || 0,
      platform: manifest.id,
      albumCount: artist.count_albums,
      songCount: artist.count_tracks,
      trackCount: artist.count_tracks,
    };
  }

  function parsePlaylistItem(playlistItem) {
    const playlist = normalizePlaylist(playlistItem);
    if (!playlist) return null;
    return {
      id: playlist.id,
      title: playlist.title || playlist.public_title || playlist.name || "",
      artist: playlist.owner?.nickname || playlist.user_artist_info?.user_brief?.nickname || "",
      createUserId: playlist.owner?.id || playlist.user_artist_info?.user_brief?.id || "",
      description: playlist.desc || "",
      artwork: buildImageUrlFromCover(playlist.url_cover),
      createTime: playlist.create_time || 0,
      worksNum: playlist.count_tracks || playlist.resource_cnt?.track_cnt || 0,
      fee: getVipFee(playlist?.["label_info"]?.["only_vip_playable"]),
      _bakaSourceType: "playlist",
    };
  }

  function parseRecommendPlaylistBlock(playlistBlock) {
    const playlist = playlistBlock?.resources?.[0]?.entity?.playlist;
    return parsePlaylistItem(playlist);
  }

  function parseCommentItem(comment, depth = 0) {
    const createdAt = Number(comment.time_created);
    const timestamp = createdAt < 1000000000000 ? createdAt * 1000 : createdAt;
    const children = comment.reply_comments || comment.reply_list || comment.replies;
    const referenced = comment.reply_to || comment.replyTo;
    return {
      id: String(comment.id ?? ""),
      nickName: comment.user?.nickname || "",
      avatar: buildImageUrlFromCover(
        comment.user?.medium_avatar_url || comment.user?.thumb_avatar_url,
      ),
      content: comment.content || "",
      comment: comment.content || "",
      like: Number(comment.count_digged) || 0,
      createAt: Number.isFinite(timestamp) && timestamp > 0 ? timestamp : null,
      ...(Number.isSafeInteger(Number(comment.count_reply)) && Number(comment.count_reply) >= 0
        ? { replyCount: Number(comment.count_reply) }
        : {}),
      ...(depth < 8 && referenced && typeof referenced === "object"
        ? { quote: parseCommentItem(referenced, depth + 1) }
        : {}),
      replies:
        depth < 8 && Array.isArray(children)
          ? children.map((child) => parseCommentItem(child, depth + 1))
          : [],
    };
  }

  async function getVideoMusicInfo(ugcVideoId) {
    if (!ugcVideoId) {
      return null;
    }
    try {
      const response = await http.get(DOUYIN_VIDEO_MUSIC_URL, {
        params: {
          ugc_video_id: ugcVideoId,
          __loader: "ugc_video_page",
        },
        headers: QISHUI_WEB_SHARE_HEADERS,
      });
      const apiData = response?.data || {};
      const videoOptions = apiData.videoOptions || {};
      if (!videoOptions?.url || Number(videoOptions.status_code) !== 0) {
        return null;
      }
      const videoId = videoOptions.video_id || apiData.video_id || ugcVideoId;
      const videoQuality = getVideoResolution(videoOptions);
      const qualities = await createVideoQualitiesFromOptions(videoOptions);
      const artistName = videoOptions.artistName || "";
      const singerList = artistName
        ? [
            {
              id: "",
              name: artistName,
              avatar: Array.isArray(videoOptions.artistThumbAvatarArr)
                ? videoOptions.artistThumbAvatarArr[0] || ""
                : "",
            },
          ]
        : [];
      return {
        id: videoId,
        title: videoOptions.videoName || "",
        artist: artistName,
        artistId: "",
        singerList,
        album: "",
        albumId: "",
        artwork: videoOptions.coverURL || videoOptions.firstFrameURL || videoOptions.metaURL || "",
        duration: normalizeDurationSeconds(videoOptions.duration || videoOptions.offsetDuration),
        qualities,
        fee: 0,
        vid: videoId,
        videoId,
        videoQuality,
        url: videoOptions.url,
        is_video: true,
      };
    } catch (error) {
      sdk.log.error(`[汽水音乐] getVideoMusicInfo 错误: ${error.message}`);
      return null;
    }
  }

  function mergeVideoMusicInfo(musicItem, videoInfo) {
    if (!videoInfo) {
      return withQishuiPlatform(musicItem);
    }
    return withQishuiPlatform(musicItem, videoInfo, {
      id: videoInfo.id || musicItem.id,
      title: videoInfo.title || musicItem.title || musicItem.name || "",
      artist: videoInfo.artist || musicItem.artist || "",
      artwork: videoInfo.artwork || musicItem.artwork || "",
      duration: videoInfo.duration || musicItem.duration,
      qualities: Object.keys(videoInfo.qualities || {}).length
        ? videoInfo.qualities
        : musicItem.qualities,
      url: videoInfo.url || musicItem.url,
      is_video: true,
    });
  }

  async function getVideoPlaybackSource(musicItem, quality = "192k") {
    const id = musicItem?.videoId || musicItem?.vid || musicItem?.mv || musicItem?.id;
    let videoItem = musicItem || {};
    let picked = pickVideoQualityEntry(videoItem.qualities, quality);
    if (!isUsableVideoQualityEntry(picked?.entry)) {
      const videoInfo = await getVideoMusicInfo(id);
      if (videoInfo) {
        videoItem = mergeVideoMusicInfo(videoItem, videoInfo);
        picked = pickVideoQualityEntry(videoItem.qualities, quality);
      }
    }
    const playUrl = picked?.entry?.url || videoItem.url;
    if (!playUrl) {
      return null;
    }
    return {
      url: playUrl,
      headers: AUDIO_PLAYBACK_HEADERS,
      quality: picked?.quality || "192k",
      videoQuality: picked?.entry?.videoQuality || videoItem.videoQuality,
      width: picked?.entry?.width,
      height: picked?.entry?.height,
    };
  }

  function artistWorksItem(artist, type, ...totals) {
    const item = {
      ...artist,
    };
    delete item.songCount;
    delete item.albumCount;
    const songs = playlistSheetItem(
      {},
      artist?.songCount,
      artist?.musicSize,
      artist?.trackCount,
      artist?.musicCount,
      artist?.song_count,
      artist?.worksNums,
    ).worksNum;
    const albums = playlistSheetItem(
      {},
      artist?.albumCount,
      artist?.albumSize,
      artist?.albumNum,
      artist?.album_count,
    ).worksNum;
    if (songs != null) item.songCount = songs;
    if (albums != null) item.albumCount = albums;
    const key = type === "album" ? "albumCount" : "songCount";
    const total = playlistSheetItem({}, ...totals, item[key]).worksNum;
    if (total != null) item[key] = total;
    return item;
  }

  function extractIdFromUrl(url, type) {
    const idParam = type === "playlist" ? "playlist_id" : "track_id";
    const pathPattern = type === "playlist" ? "playlist" : "track";
    let extractedId = (url.match(new RegExp(`${pathPattern}\\/([\\d]+)`)) || [])[1];
    if (extractedId) return extractedId;
    extractedId = (url.match(new RegExp(`[?&]${idParam}=([\\d]+)`)) || [])[1];
    if (extractedId) return extractedId;
    extractedId = (url.match(/[?&]ugc_video_id=([\d]+)/) || [])[1];
    if (extractedId) return extractedId;
    extractedId = (url.match(/[?&]id=([\d]+)/) || [])[1];
    if (extractedId) return extractedId;
    return null;
  }

  function qishuiShareUrl(value, base) {
    try {
      const url = base ? new URL(value, base) : new URL(value);
      if (
        url.protocol !== "https:" || url.username || url.password || url.port ||
        !["qishui.douyin.com", "music.douyin.com"].includes(url.hostname)
      ) return null;
      url.hash = "";
      return url;
    } catch { return null; }
  }

  function qishuiLinkEntity(url, fallbackType) {
    const type = /(?:\/playlist(?:\/|$)|[?&]playlist_id=)/i.test(url)
      ? "playlist"
      : /(?:\/(?:track|ugc_video)(?:\/|$)|[?&](?:track_id|ugc_video_id)=)/i.test(url)
        ? "track" : fallbackType;
    const id = extractIdFromUrl(url, type);
    return id ? {
      id, type: type === "playlist" ? "sheet" : "music",
      ...(/(?:\/ugc_video(?:\/|\?|$)|[?&]ugc_video_id=)/i.test(url) ? { is_video: true } : {}),
    } : null;
  }

  async function resolveQishuiLink(input, type = "playlist") {
    if (!input || typeof input !== "string") return null;
    const text = input.trim();
    if (/^\d+$/.test(text)) return { id: text, type: type === "playlist" ? "sheet" : "music" };
    const urls = text.match(/https?:\/\/[^\s<>"'，。！？；（）【】]+/g) || [];
    for (const candidate of urls) {
      let current = qishuiShareUrl(candidate);
      const seen = new Set();
      for (let hop = 0; current && hop <= 5; hop++) {
        if (seen.has(current.href)) break;
        seen.add(current.href);
        const entity = qishuiLinkEntity(current.href, type);
        if (entity) return entity;
        if (hop === 5) break;
        const response = await http.get(current.href, {
          maxRedirects: 0,
          headers: QISHUI_WEB_SHARE_HEADERS,
        });
        if (![301, 302, 303, 307, 308].includes(response.status)) break;
        const location = Object.entries(response.headers).find(([key]) => key.toLowerCase() === "location")?.[1];
        if (typeof location !== "string" || !location.trim()) break;
        current = qishuiShareUrl(location, current.href);
      }
    }
    return null;
  }

  async function extractQishuiId(input, type = "playlist") {
    const entity = await resolveQishuiLink(input, type);
    return entity?.id || null;
  }

  function playlistSheetItem(sheet, ...totals) {
    const item = {
      ...sheet,
    };
    delete item.worksNum;
    for (const value of [...totals, sheet?.worksNum, sheet?.trackCount, sheet?.musicCount]) {
      if (typeof value !== "number" && typeof value !== "string") continue;
      if (String(value).trim() === "") continue;
      const count = Number(value);
      if (Number.isSafeInteger(count) && count >= 0) {
        item.worksNum = count;
        break;
      }
    }
    return item;
  }

  // 功能接口
  function popcount32(value) {
    let x = value & 0xffffffff;
    let count = 0;
    while (x) {
      count += x & 1;
      x >>>= 1;
    }
    return count;
  }

  function getQishuiAndroidSessionId() {
    // Android requests are catalog/comments only; PC credentials stay on PC requests.
    return parseQishuiSessionValue(readQishuiUserVariable(["androidSessionid", "android_sessionid"]));
  }

  function getQishuiPcSessionId() {
    const raw = credentialOverride(
      ["sessionid", "pcSessionid", "pc_sessionid", "PC_SESSIONID"],
      typeof SODA_DEFAULT_SESSIONID === "string" ? SODA_DEFAULT_SESSIONID : "",
      BUILTIN_PC_SESSIONID,
    );
    const session = parseQishuiSessionValue(raw);
    if (!/^[a-f0-9]{32}$/i.test(session)) throw new Error("PC sessionid 无效，请检查设置");
    return session;
  }

  function getExplicitVideoBitrate(videoOptions = {}) {
    const bitrateFromField = getPositiveNumber(
      videoOptions.bitrate || videoOptions.BitRate || videoOptions.br || videoOptions.bt,
    );
    if (bitrateFromField) {
      return bitrateFromField < 10000
        ? Math.round(bitrateFromField * 1000)
        : Math.round(bitrateFromField);
    }
    const bitrateFromUrl =
      getPositiveNumber(getQueryParamFromUrl(videoOptions.url, "br")) ||
      getPositiveNumber(getQueryParamFromUrl(videoOptions.url, "bt"));
    if (bitrateFromUrl) {
      return bitrateFromUrl < 10000
        ? Math.round(bitrateFromUrl * 1000)
        : Math.round(bitrateFromUrl);
    }
    return 0;
  }

  function estimateVideoSize(videoOptions = {}, bitrate = 0) {
    const duration = getPositiveNumber(videoOptions.duration || videoOptions.offsetDuration);
    if (!duration || !bitrate) {
      return 0;
    }
    const durationSeconds = duration > 10000 ? duration / 1000 : duration;
    return Math.round((bitrate * durationSeconds) / 8);
  }

  async function getRemoteContentLength(url) {
    if (!url) {
      return 0;
    }
    try {
      const response = await http.head(url, {
        headers: AUDIO_PLAYBACK_HEADERS,
        timeout: 15000,
        validateStatus: (status) => status >= 200 && status < 400,
      });
      return getPositiveNumber(
        response?.headers?.["content-length"] || response?.headers?.["Content-Length"],
      );
    } catch (error) {
      return 0;
    }
  }

  function getQualityEntryScore(entry) {
    return (
      Number(entry?.bitrate || entry?.Bitrate || entry?.br || 0) * 1000000000 +
      Number(entry?.size || entry?.Size || 0)
    );
  }

  function getBestPlayableInfo(playInfoList, qishuiQuality, bakaQuality) {
    if (!Array.isArray(playInfoList) || playInfoList.length === 0) {
      return null;
    }
    playInfoList = playInfoList.filter(isUsableQishuiPlayInfo);
    if (!playInfoList.length) return null;
    if (qishuiQuality === "spatial") {
      const spatialPlayInfoList = playInfoList
        .filter((item) => item?.Quality === "spatial")
        .sort((a, b) => getQualityEntryScore(b) - getQualityEntryScore(a));
      if (spatialPlayInfoList.length > 0) {
        if (bakaQuality === "atmos_plus") {
          return spatialPlayInfoList[0];
        }
        return spatialPlayInfoList.length > 1 ? spatialPlayInfoList[1] : spatialPlayInfoList[0];
      }
    }
    const exact = playInfoList.find((item) => item?.Quality === qishuiQuality);
    if (exact) {
      return exact;
    }
    const targetIndex = QISHUI_QUALITY_PRIORITY.indexOf(qishuiQuality);
    if (targetIndex !== -1) {
      for (let index = targetIndex - 1; index >= 0; index--) {
        const fallbackQuality = QISHUI_QUALITY_PRIORITY[index];
        const fallback = playInfoList.find((item) => item?.Quality === fallbackQuality);
        if (fallback) {
          return fallback;
        }
      }
    }
    return playInfoList[playInfoList.length - 1];
  }

  function getFallbackRecommendSheets() {
    return QISHUI_FALLBACK_PLAYLISTS.concat(
      QISHUI_TOP_LIST_ITEMS.map(createRecommendSheetFromTopList),
    ).map((item) => Object.assign({}, item));
  }

  function getVipFee(isVipOnly) {
    return isVipOnly === true ? 1 : 0;
  }

  async function searchQishui(keyword, page, type = "music") {
    const searchType = QISHUI_SEARCH_TYPE_MAP[type] || "track";
    page = Math.max(1, Math.floor(Number(page) || 1));
    const state = { searchId: request._searchId || createSearchId() };
    request._searchId = state.searchId;
    const cursor = request._sourceCursor || "0";
    const signed = await prepareSignedQishuiPcRequest("search/" + searchType, bytesAlloc(0), {
      q: keyword,
      cursor,
      count: String(PAGE_SIZE),
      search_id: state.searchId,
      search_method: "input",
      debug_params: "",
      from_search_id: "",
      search_scene: "",
    });
    if (!signed) throw new Error("请填写有效的 X-Headers Key 后重试搜索");
    const response = await http.get(signed.requestUrl, {
      headers: Object.assign({}, getPcApiHeaders(), {
        "X-Helios": signed.headers["X-Helios"],
        "X-Medusa": signed.headers["X-Medusa"],
      }),
      timeout: 15000,
    });
    const apiData = response.data;
    const statusCode = apiData?.status_code ?? apiData?.status_info?.status_code;
    if (
      (statusCode != null && Number(statusCode) !== 0) ||
      Number(apiData?.extra?.empty_search) === 1 ||
      !Array.isArray(apiData?.result_groups)
    ) {
      throw new Error("汽水音乐搜索失败，请稍后重试");
    }
    const groups = apiData.result_groups;
    const data = groups
      .flatMap((group) => (Array.isArray(group.data) ? group.data : []))
      .map((item) => {
        if (type === "album") return parseAlbumItem(item);
        if (type === "artist") return parseArtistItem(item);
        if (type === "sheet") return parsePlaylistItem(item);
        return parseTrackItem(item);
      })
      .filter(Boolean);
    request._next = groups.find((group) => group.has_more === true)?.next_cursor;
    if (
      groups.some((group) => group.has_more === true) &&
      (request._next == null || String(request._next) === cursor)
    )
      throw new Error("Invalid search cursor");
    if (!data.length && groups.some((group) => group.has_more === true))
      throw new Error("Empty source continuation");
    return { isEnd: !groups.some((group) => group.has_more === true), data };
  }

  async function getMusicInfoFromPc(trackId) {
    try {
      const trackData = await fetchTrackDetail(trackId);
      return parseTrackItem(trackData?.track || trackData?.seo_track?.track);
    } catch (error) {
      return null;
    }
  }

  async function getMusicInfoFromSeo(trackId) {
    try {
      const response = await http.get(
        `https://beta-luna.douyin.com/luna/h5/seo_track?track_id=${trackId}&device_platform=web`,
      );
      return parseTrackItem(response.data?.seo_track?.track);
    } catch (error) {
      return null;
    }
  }

  function prepareMusicList(musicList = []) {
    return musicList.map((musicItem) =>
      musicItem?.is_video ? withQishuiPlatform(musicItem) : musicItem,
    );
  }

  async function getMvSource(musicItem, videoQuality = "1080p") {
    if (!musicItem?.is_video && !musicItem?.videoId && !musicItem?.mv) {
      return null;
    }
    const source = await getVideoPlaybackSource(musicItem, videoQuality);
    if (!source?.url) return null;
    const picked = pickVideoQualityEntry(musicItem?.qualities, source.quality);
    const entry = picked?.entry || {};
    const availableVideoQualities = Object.entries(musicItem?.qualities || {})
      .map(([key, value]) => ({
        key,
        label: value?.videoQuality || key,
        width: getPositiveNumber(value?.width) || undefined,
        height: getPositiveNumber(value?.height) || undefined,
        size: getPositiveNumber(value?.size) || undefined,
        codec: value?.codec || value?.codecs || undefined,
        mimeType: "video/mp4",
      }))
      .filter((value) => value.width || value.height || value.size || value.label !== value.key);
    if (!availableVideoQualities.length) {
      availableVideoQualities.push({
        key: source.videoQuality || entry.videoQuality || musicItem.videoQuality || videoQuality,
        label: source.videoQuality || entry.videoQuality || musicItem.videoQuality || videoQuality,
        width: getPositiveNumber(source.width || entry.width) || undefined,
        height: getPositiveNumber(source.height || entry.height) || undefined,
        size: getPositiveNumber(source.size || entry.size) || undefined,
        mimeType: "video/mp4",
      });
    }
    return {
      url: source.url,
      headers: source.headers || AUDIO_PLAYBACK_HEADERS,
      userAgent: AUDIO_PLAYBACK_HEADERS["User-Agent"],
      videoQuality:
        source.videoQuality || entry.videoQuality || musicItem.videoQuality || videoQuality,
      mimeType: "video/mp4",
      duration: normalizeDurationSeconds(musicItem.duration),
      width: getPositiveNumber(source.width || entry.width) || undefined,
      height: getPositiveNumber(source.height || entry.height) || undefined,
      size: getPositiveNumber(source.size || entry.size) || undefined,
      codec: source.codec || entry.codec || entry.codecs || undefined,
      availableVideoQualities,
    };
  }

  async function getMusicPlaybackSource(musicItem, quality = "128k") {
    if (!musicItem?.id) return null;
    if (musicItem.is_video) throw new Error("请使用视频播放功能");
    try {
      if (!/^\d+$/.test(String(musicItem.id))) {
        const resolved = await resolveQishuiLink(String(musicItem.id), "track");
        if (!resolved || resolved.type !== "music" || resolved.is_video)
          throw new Error("Invalid audio track link");
        musicItem = { ...musicItem, id: resolved.id };
      }
      let lastErrorMessage = "";
      let playUrl = "";
      let playInfo = null;
      for (let attempt = 1; attempt <= 3; attempt++) {
        const { playInfoList, source } = await fetchTrackPlaybackData(musicItem.id);
        if (!playInfoList.length) {
          lastErrorMessage = "播放列表为空";
          if (attempt < 3) {
            continue;
          }
          break;
        }
        const qishuiQuality =
          BAKA_QUALITY_TO_QISHUI[quality] || pickQishuiQuality(musicItem, quality);
        playInfo = getBestPlayableInfo(playInfoList, qishuiQuality, quality);
        const actualQuality = resolveReturnedQuality(playInfo, quality);
        sdk.log.info(
          `[汽水音乐] 获取播放源: trackId=${musicItem.id}, req=${quality}, actual=${actualQuality}, qishui=${qishuiQuality}, source=${source}, playInfo.Quality=${playInfo?.Quality}`,
        );
        playUrl = playInfo?.MainPlayUrl || playInfo?.BackupPlayUrl;
        if (!playUrl) {
          lastErrorMessage = "未找到播放地址";
          if (attempt < 3) {
            continue;
          }
          break;
        }
        if (isEncryptedPlayback(playInfo) && !playInfo?.PlayAuth) {
          lastErrorMessage = "该歌曲加密但未返回 PlayAuth";
          if (attempt < 3) {
            continue;
          }
          break;
        }
        if (isEncryptedPlayback(playInfo)) {
          const cek = decodeSpadePlayAuth(playInfo.PlayAuth);
          if (!cek) {
            lastErrorMessage = "解密 PlayAuth 失败";
            if (attempt < 3) {
              continue;
            }
            break;
          }
          return {
            url: playUrl,
            headers: AUDIO_PLAYBACK_HEADERS,
            cek,
            quality: actualQuality,
          };
        }
        return {
          url: playUrl,
          headers: AUDIO_PLAYBACK_HEADERS,
          quality: actualQuality,
        };
      }
      throw new Error(lastErrorMessage || "未找到可播放源");
    } catch (error) {
      sdk.log.error(`[汽水音乐] 获取播放源错误: ${error.message}`);
      return {
        url: "",
      };
    }
  }

  async function getMusicInfo(musicBase) {
    const hasQualities = musicBase.qualities && Object.keys(musicBase.qualities).length > 0;
    if (!musicBase.is_video && musicBase.title && hasQualities) {
      return withQishuiPlatform(musicBase);
    }
    const existingVideoQuality = musicBase.is_video
      ? pickVideoQualityEntry(musicBase.qualities)
      : null;
    if (
      musicBase.is_video &&
      musicBase.artwork &&
      hasQualities &&
      (!musicBase.is_video ||
        (existingVideoQuality?.entry?.url && getPositiveNumber(existingVideoQuality.entry.size)))
    ) {
      return withQishuiPlatform(musicBase);
    }
    const songId = musicBase.id || musicBase.item_id;
    if (!songId) {
      sdk.log.error("[汽水音乐] getMusicInfo: 缺少有效的歌曲ID");
      return null;
    }
    if (musicBase.is_video) {
      const videoMusicInfo = await getVideoMusicInfo(songId);
      if (videoMusicInfo) {
        return withQishuiPlatform(musicBase, videoMusicInfo);
      }
    }
    const pcMusicInfo = await getMusicInfoFromPc(songId);
    if (pcMusicInfo) {
      return withQishuiPlatform(musicBase, pcMusicInfo);
    }
    const seoMusicInfo = await getMusicInfoFromSeo(songId);
    if (seoMusicInfo) {
      return withQishuiPlatform(seoMusicInfo);
    }
    const videoMusicInfo = await getVideoMusicInfo(songId);
    if (videoMusicInfo) {
      return withQishuiPlatform(musicBase, videoMusicInfo);
    }
    try {
      const response = await http.get("https://api-vehicle.volcengine.com/v2/custom/contents", {
        params: {
          sources: "qishui",
          need_author: true,
          need_album: true,
          need_ugc: true,
          need_stat: true,
          item_ids: songId,
        },
      });
      const apiData = response.data;
      if (!apiData.data || !apiData.data.list || apiData.data.list.length === 0) {
        sdk.log.error("[汽水音乐] getMusicInfo: 未找到歌曲信息");
        return null;
      }
      const item = apiData.data.list[0];
      const vipFee = getVipFee(item?.["qishui_label_info"]?.["only_vip_playable"]);
      const authorInfo = item.author_info || {};
      const singerList =
        authorInfo.id || authorInfo.name
          ? [
              {
                id: authorInfo.id,
                name: authorInfo.name,
                avatar: authorInfo.avatar || "",
              },
            ]
          : [];
      return {
        id: songId,
        title: item.title || "",
        artist: item.author_info?.name || "",
        album: item.album_info?.name || "",
        artwork: item.cover_url,
        duration: item.duration,
        qualities: createQualitiesFromBitRates(item.bit_rates),
        fee: vipFee,
        platform: manifest.id,
        singerList,
      };
    } catch (error) {
      sdk.log.error("[汽水音乐] getMusicInfo 错误:", error.message);
      return null;
    }
  }

  async function getLegacyMusicDetailInfo(trackId) {
    const response = await http.get("https://api-vehicle.volcengine.com/v2/custom/contents", {
      params: {
        sources: "qishui",
        need_author: true,
        need_album: true,
        need_ugc: true,
        need_stat: true,
        item_ids: trackId,
      },
    });
    const apiData = response.data;
    const item = apiData?.data?.list?.[0];
    if (!item) {
      return {};
    }
    const rawLrc = item.lyric_info?.lyric_text;
    return {
      artwork: item.cover_url,
      rawLrc: typeof rawLrc === "string" ? rawLrc : "",
    };
  }

  async function getMusicDetailInfo(musicItem) {
    const trackId = musicItem?.id || musicItem?.item_id;
    if (!trackId) {
      return {
        rawLrc: QISHUI_NO_LYRIC,
      };
    }
    let artwork = musicItem?.artwork || "";
    try {
      const detail = await fetchTrackDetail(trackId);
      const lyric = detail?.lyric || {};
      const rawLrc = parseQishuiKrcToQrc(lyric.content);
      const trackInfo = parseTrackItem(detail?.track);
      artwork = trackInfo?.artwork || artwork;
      const result = {
        artwork,
      };
      const translation = extractTranslationLyric(lyric);
      const romanization = extractRomanizationLyric(lyric);
      if (rawLrc) {
        result.rawLrc = rawLrc;
      } else if (
        typeof lyric.content === "string" &&
        /^\[\d{1,2}:\d{2}/.test(lyric.content.trim())
      ) {
        result.rawLrc = lyric.content;
      }
      if (translation) {
        result.translation = translation;
      }
      if (romanization) {
        result.romanization = romanization;
      }
      if (result.rawLrc || result.translation || result.romanization) {
        return result;
      }
    } catch (error) {
      sdk.log.error(`[汽水音乐] track_v2 获取歌词错误: ${error.message}`);
    }
    try {
      const legacyResult = await getLegacyMusicDetailInfo(trackId);
      if (typeof legacyResult.rawLrc === "string" && legacyResult.rawLrc.trim()) {
        return legacyResult;
      }
      return {
        ...legacyResult,
        artwork: legacyResult.artwork || artwork,
        rawLrc: QISHUI_NO_LYRIC,
      };
    } catch (error) {
      sdk.log.error(`[汽水音乐] legacy 获取歌词错误: ${error.message}`);
      return {
        artwork,
        rawLrc: QISHUI_NO_LYRIC,
      };
    }
  }

  async function getAlbumInfo(album) {
    const apiData = await qishuiPcGet(`/albums/${album.id}`, {
      ignore_tracks: "false",
    });
    return {
      isEnd: true,
      albumItem: parseAlbumItem(apiData.album_info) || album,
      musicList: (apiData.tracks || []).map(parseTrackItem).filter(Boolean),
    };
  }

  async function getArtistWorks(artist, page, type) {
    page = Math.max(1, Math.floor(Number(page) || 1));
    let artistInfo = artistWorksItem(artist, type);
    if (page <= 1 && (artistInfo.songCount == null || artistInfo.albumCount == null)) {
      try {
        const response = await qishuiPcArtistGet(artist.id);
        const detail = normalizeArtist(response.artist_info || response.artist || response);
        artistInfo = artistWorksItem(
          {
            ...artistInfo,
            name: detail?.name || artistInfo.name,
            avatar: parseArtistItem(detail)?.avatar || artistInfo.avatar,
            songCount: detail?.count_tracks ?? artistInfo.songCount,
            albumCount: detail?.count_albums ?? artistInfo.albumCount,
          },
          type,
        );
      } catch (error) {}
    }
    if (type === "album") {
      return fetchArtistAlbumsPage(artist.id, page, artistInfo);
    }
    if (type && type !== "music") {
      return {
        isEnd: true,
        data: [],
      };
    }
    const apiData = await qishuiPcArtistGet(artist.id, "tracks", {
      cursor: request._sourceCursor || String(request._offset || 0),
      count: String(PAGE_SIZE),
    });
    return {
      nextSource: apiData.next_cursor,
      isEnd: !apiData.has_more,
      artistItem: artistWorksItem(artistInfo, "music", apiData.total_count, apiData.total),
      data: (apiData.tracks || []).map(parseTrackItem).filter(Boolean),
    };
  }

  async function getMusicPlaylistInfo(playlist) {
    if (playlist?._bakaSourceType === "toplist" || QISHUI_TOP_LIST_IDS.has(String(playlist?.id))) {
      const baseTopList = QISHUI_TOP_LIST_ITEMS.find(
        (item) => String(item.id) === String(playlist.id),
      ) || {
        id: playlist.id,
        title: playlist.title,
        description: playlist.description,
        coverImg: playlist.artwork,
      };
      const topListDetail = await getTopListDetail(baseTopList);
      return {
        isEnd: true,
        sheetItem: playlistSheetItem(playlist, (topListDetail.musicList || []).length),
        musicList: topListDetail.musicList || [],
      };
    }
    const playlistDetail = await fetchPlaylistDetail(playlist.id);
    const playlistInfo = normalizePlaylist(playlistDetail.playlistInfo);
    const musicList = playlistDetail.media_resources
      .map(parsePlaylistMediaResource)
      .filter(Boolean);
    return {
      isEnd: true,
      sheetItem: playlistSheetItem(
        {
          ...playlist,
          ...parsePlaylistItem(playlistDetail.playlistInfo),
        },
        playlistInfo?.count_tracks,
        playlistInfo?.resource_cnt?.track_cnt,
        undefined,
      ),
      musicList: prepareMusicList(musicList),
      _static: playlistDetail._static === true,
    };
  }

  async function getRecommendPlaylistTags() {
    return {
      data: [],
      pinned: [
        {
          id: 0,
          title: "每日推荐",
        },
        {
          id: 14,
          title: "流行",
        },
        {
          id: 8,
          title: "华语",
        },
        {
          id: 9,
          title: "欧美",
        },
        {
          id: 20,
          title: "国风",
        },
        {
          id: 18,
          title: "民谣",
        },
        {
          id: 15,
          title: "摇滚",
        },
        {
          id: 38,
          title: "说唱",
        },
        {
          id: 16,
          title: "电子",
        },
        {
          id: 19,
          title: "R&B",
        },
        {
          id: 69,
          title: "治愈",
        },
        {
          id: 45,
          title: "睡前",
        },
        {
          id: 40,
          title: "学习",
        },
      ],
    };
  }

  async function getRecommendPlaylistsByTag(tag, page) {
    const fallback = () => {
      request._next = "fallback";
      return { isEnd: true, data: getFallbackRecommendSheets(), _static: true };
    };
    if (request._sourceCursor === "fallback") return fallback();
    const snapshotKey =
      "v2-playlist-recommendations:" + (parseInt(request._binding.slice(0, 8), 16) % 2);
    if (request._sourceCursor === "recommendations") {
      let snapshot;
      try {
        const saved = await sdk.storage.get(snapshotKey);
        if (
          typeof saved === "string" &&
          sdk.bytes.encode(saved, "utf8").length / 2 <= 4 * 1024 * 1024
        )
          snapshot = JSON.parse(saved);
      } catch {}
      if (
        !snapshot ||
        snapshot.binding !== request._binding ||
        snapshot.revision !== request._recommendRevision ||
        !Number.isFinite(snapshot.expiresAt) ||
        snapshot.expiresAt <= Date.now() ||
        !Array.isArray(snapshot.items) ||
        snapshot.items.length > 10000
      )
        throw new Error("Recommendation snapshot expired; refresh recommendations");
      request._next = "recommendations";
      return { isEnd: true, data: snapshot.items, _static: true };
    }
    const subChannelId = Number.isNaN(parseInt(tag.id, 10)) ? 0 : parseInt(tag.id, 10);
    let response;
    try {
      response = await qishuiPcPost("/discover/mix", {
        block_type: "discover_playlist_mix",
        feed_discover_extra: {},
        latest_douyin_liked_playlist_show_ts: 0,
        sub_channel_id: subChannelId,
        cursor: request._sourceCursor || "0",
        count: PAGE_SIZE,
      });
    } catch (error) {
      if (request._offset || request._sourceCursor) throw error;
      return fallback();
    }
    if (
      !response ||
      !Array.isArray(response.inner_block) ||
      (!response.inner_block.length && !response.has_more)
    ) {
      if (request._offset || request._sourceCursor)
        throw new Error("Invalid playlist discovery response");
      return fallback();
    }
    const items = response.inner_block.map(parseRecommendPlaylistBlock).filter(Boolean);
    const more = response.has_more === true || response.has_more === 1 || response.has_more === "1";
    const next = response.next_cursor;
    if (more && (next == null || next === "")) {
      if (request._offset || request._sourceCursor)
        throw new Error("Invalid recommendation cursor");
      // Discover mix returns a refreshable sample with has_more but no source cursor.
      // Finish that sample locally instead of inventing an upstream offset.
      if (items.length > PAGE_SIZE) {
        if (items.length > 10000) throw new Error("Recommendation snapshot exceeds supported size");
        request._recommendRevision = sdk.crypto.randomBytes(16);
        await saveCollectionSnapshot(
          snapshotKey,
          JSON.stringify({
            binding: request._binding,
            revision: request._recommendRevision,
            expiresAt: Date.now() + 900000,
            items,
          }),
        );
        request._next = "recommendations";
      }
      return { isEnd: true, data: items, _static: true };
    }
    request._next = next;
    if (more && String(next) === String(request._sourceCursor || "0"))
      throw new Error("Invalid recommendation cursor");
    return {
      isEnd: !more,
      data: items,
    };
  }

  async function getTopLists() {
    return [
      {
        title: "默认排行榜",
        data: QISHUI_TOP_LIST_ITEMS,
      },
    ];
  }

  async function getTopListDetail(topListItem, page = 1) {
    let apiData;
    try {
      apiData = await qishuiPcGet(`/charts/${topListItem.id}`);
    } catch (error) {
      const response = await http.get(
        `https://api5-lf.qishui.com/luna/charts/${topListItem.id}?charge=0`,
        {
          headers: QISHUI_API_HEADERS,
        },
      );
      apiData = response.data;
    }
    const chart = apiData?.chart || {};
    const musicList = (chart.track_ranks || []).map(parseRankTrackItem).filter(Boolean);
    return {
      ...topListItem,
      title: chart.title || topListItem.title,
      musicList: prepareMusicList(musicList),
    };
  }

  async function qishuiCommentGet(endpoint, params) {
    const signed = await prepareSignedQishuiAndroidRequest(endpoint, bytesAlloc(0), params);
    if (!signed) throw new Error("请先在插件设置中配置 X-Headers，再加载评论");
    const response = await http.get(signed.requestUrl, { headers: signed.headers, timeout: 20000 });
    return response.data;
  }

  async function getMusicComments(musicItem, page = 1) {
    const songId = String(musicItem?.id || "");
    if (!songId || songId.length > 128) throw new Error("歌曲信息不完整，请重新打开评论");
    const groupType = musicItem.is_video ? 1 : 0;
    const reply = request.replyContext;
    if (
      reply != null &&
      (typeof reply !== "object" ||
        Array.isArray(reply) ||
        reply.provider !== manifest.id ||
        reply.songId !== songId ||
        reply.groupType !== groupType ||
        typeof reply.rootId !== "string" ||
        !/^[A-Za-z0-9_-]{1,128}$/.test(reply.rootId))
    )
      throw new Error("无效的回复信息，请重新打开评论");
    const sort = request.sort || "hot";
    if (!["hot", "latest", "new", "newest"].includes(sort)) throw new Error("不支持的评论排序方式");
    const cursor = request._sourceCursor || "0";
    const params = {
      group_id: songId,
      group_type: groupType,
      cursor: String(cursor),
      count: Math.min(PAGE_SIZE, 20),
      image_strategy: 2,
      ...(reply ? { ab_param: "{}" } : { sort_type: sort === "hot" ? "smart_hot" : "time" }),
    };
    const apiData = await qishuiCommentGet(
      reply ? `comments/${reply.rootId}/replies` : "comments",
      params,
    );
    const status = apiData?.status_code ?? apiData?.status_info?.status_code;
    const source = reply
      ? (apiData?.reply_infos ?? apiData?.replyInfos ?? apiData?.replies)
      : apiData?.comments;
    const more = apiData?.has_more ?? apiData?.hasMore;
    const total = Number(apiData?.count);
    if (
      (status != null && Number(status) !== 0) ||
      ![true, false, 0, 1].includes(more) ||
      (!Array.isArray(source) && !(total === 0 && !more))
    )
      throw new Error("汽水评论加载失败，请稍后重试");
    const next = apiData.cursor ?? apiData.next_cursor;
    if (
      more &&
      ((typeof next !== "string" && typeof next !== "number") ||
        !String(next) ||
        String(next).length > 1024 ||
        String(next) === String(cursor))
    )
      throw new Error("汽水回复暂时无法继续加载，请稍后重试");
    const comments = (source || []).map((item) => {
      const mapped = parseCommentItem(item);
      if (!reply && Number(item.count_reply) > 0 && /^[A-Za-z0-9_-]{1,128}$/.test(mapped.id))
        mapped.replyContext = { provider: manifest.id, songId, groupType, rootId: mapped.id };
      return mapped;
    });
    return {
      nextSource: next,
      isEnd: !more,
      data: comments,
      ...(Number.isSafeInteger(total) && total >= 0 ? { total } : {}),
    };
  }

  function getMusicDetailPageUrl(musicItem) {
    const songId =
      musicItem.id || musicItem.item_id || musicItem.track_id || musicItem.videoId || musicItem.vid;
    if (musicItem?.is_video) {
      return songId ? `https://music.douyin.com/qishui/share/ugc_video?ugc_video_id=${songId}` : "";
    }
    return songId
      ? `https://music.douyin.com/qishui/share/track?track_id=${songId}&hybrid_sdk_version=bullet&auto_play_bgm=1`
      : "";
  }

  async function getHotSearch() {
    const response = await http.post(
      "https://api5-lq.qishui.com/luna/search-block",
      {
        ab_param: JSON.stringify({
          search_chart: 2,
        }),
        from_query: "",
        includes: ["search_chart"],
      },
      {
        params: {
          device_platform: "android",
          os: "android",
          aid: 8478,
          app_name: "luna",
          version_code: 100111050,
          version_name: "11.1.0",
          channel: "vivo_8478_64",
          device_type: "PJF110",
          device_brand: "OnePlus",
          os_api: 34,
          os_version: "14",
        },
        headers: {
          "User-Agent": "okhttp/3.10.0",
          "Content-Type": "application/json",
        },
        timeout: 10000,
      },
    );
    const body = response.data;
    const charts = body?.search_chart_block?.charts;
    if ((body?.status_code != null && body.status_code !== 0) || !Array.isArray(charts)) {
      throw new Error("汽水音乐热搜加载失败，请稍后重试");
    }
    const list = charts.flatMap((chart) => (Array.isArray(chart?.content) ? chart.content : []));
    return [
      ...new Set(
        list
          .filter((item) => item?.behavior === "search")
          .map((item) => item.keyword)
          .filter((word) => typeof word === "string" && word.trim())
          .map((word) => word.trim()),
      ),
    ].slice(0, 30);
  }

  // 插件导出

  // V2 grouped operations are constructed for this invocation only.
  return {
    search: (r) => {
      if (!QISHUI_SEARCH_TYPE_MAP[r.kind || "music"]) throw new Error("Unsupported search kind");
      return searchQishui(r.query, r._page, r.kind || "music");
    },
    get: async (r) => {
      const input = r.entity || {};
      if (!input.id || !/https?:|track_id=|ugc_video/i.test(String(input.id)))
        return getMusicInfo(input);
      const id = await extractQishuiId(String(input.id), "track");
      if (!id) return null;
      return getMusicInfo({
        ...input,
        id: String(id),
        is_video: /ugc_video/i.test(String(input.id)) || input.is_video,
      });
    },
    members: async (r) => {
      const e = r.entity;
      if ((e.type || e.kind) === "artist") return getArtistWorks(e, r._page, r.kind || "music");
      if ((e.type || e.kind) === "album") {
        const raw = await getAlbumInfo(e);
        return { ...raw, _static: true };
      }
      if (
        (e.type || e.kind) === "chart" ||
        e._bakaSourceType === "toplist" ||
        QISHUI_TOP_LIST_IDS.has(String(e.id))
      ) {
        const raw = await getTopListDetail(e);
        const { musicList, ...entity } = raw;
        return { musicList, entity, _static: true };
      }
      return getMusicPlaylistInfo(e);
    },
    charts: async () => ({
      data: (await getTopLists())
        .flatMap((x) => x.data || [])
        .map((x) => ({ ...x, type: "chart", _bakaSourceType: "toplist" })),
      _static: true,
    }),
    tags: async () => {
      const t = await getRecommendPlaylistTags();
      return { data: t.data, pinned: t.pinned, _static: true };
    },
    playlists: (r) => getRecommendPlaylistsByTag(r.tag || {}, r._page),
    hot: async () => ({ data: await getHotSearch(), _static: true }),
    comments: (r) => getMusicComments(r.entity, r._page),
    media: (r) => getMusicPlaybackSource(r.entity, r.quality || "320k"),
    video: (r) => getMvSource(r.entity, r.quality),
    lyrics: (r) => getMusicDetailInfo(r.entity),
    share: (r) => getMusicDetailPageUrl(r.entity),
    links: async (r) => {
      const text = String(r.url || "");
      const kind =
        /playlist|sheet_id/i.test(text) || (/^\d+$/.test(text.trim()) && r.kind !== "music")
          ? "playlist"
          : "track";
      return resolveQishuiLink(text, kind);
    },
  };
}

function prepare(request, sdk, operation) {
  const r = { ...request };
  const limit = r.limit == null ? 30 : r.limit;
  if (!Number.isInteger(limit) || limit < 1 || limit > 100) throw new Error("Invalid page limit");
  r.limit = limit;
  const binding = sdk.crypto.hash(
    "sha256",
    sdk.bytes.encode(
      JSON.stringify([
        manifest.id,
        manifest.version,
        manifest.srcUrl,
        operation,
        r.query || null,
        r.kind || null,
        r.entity?.id || null,
        r.entity?.type || r.entity?.kind || null,
        r.entity?.userPlaylistId || null,
        r.entity?.revision || null,
        r.entity?.sourceRevision || null,
        r.entity?.accountRevision || null,
        r.entity?._bakaSourceType || null,
        r.tag || null,
        r.sort || null,
        r.replyContext || null,
        limit,
        sdk.settings || {},
      ]),
      "utf8",
    ),
  );
  let state = { offset: 0, source: null };
  if (r.cursor != null) {
    try {
      if (typeof r.cursor !== "string" || !r.cursor.startsWith("v2:") || r.cursor.length > 2048)
        throw 0;
      state = JSON.parse(sdk.bytes.decode(sdk.bytes.encode(r.cursor.slice(3), "base64"), "utf8"));
    } catch {
      throw new Error("Invalid provider cursor");
    }
    if (state.binding !== binding || !Number.isSafeInteger(state.offset) || state.offset < 0)
      throw new Error("Cursor does not match source/account/query");
    if (
      typeof state.source !== "string" ||
      state.source.length > 1024 ||
      (state.searchId != null &&
        (typeof state.searchId !== "string" || state.searchId.length > 128)) ||
      !Array.isArray(state.trail) ||
      state.trail.length > 8 ||
      state.trail.some((x) => typeof x !== "string" || !/^[0-9a-f]{64}$/.test(x))
    )
      throw new Error("Invalid provider cursor state");
  }
  if (
    state.batch != null &&
    (!(operation === "search" ||
      (operation === "collections.members" && (r.entity?.type || r.entity?.kind) === "artist")) ||
      !Number.isInteger(state.batch.slot) ||
      state.batch.slot < 0 ||
      state.batch.slot >= 16 ||
      !Number.isInteger(state.batch.index) ||
      state.batch.index < 1 ||
      state.batch.index >= 100 ||
      !/^[0-9a-f]{64}$/.test(state.batch.revision))
  )
    throw new Error("Invalid search batch cursor");
  if (state.source === "web" && !/^[0-9a-f]{32}$/.test(state.webRevision || ""))
    throw new Error("Invalid web playlist snapshot cursor");
  if (
    state.source === "recommendations" &&
    (operation !== "discovery.playlists" || !/^[0-9a-f]{32}$/.test(state.recommendRevision || ""))
  )
    throw new Error("Invalid recommendation snapshot cursor");
  r._recommendRevision = state.recommendRevision;
  if (
    state.playlistBatch != null &&
    (operation !== "collections.members" ||
      state.source === "web" ||
      !Number.isInteger(state.playlistBatch.slot) ||
      state.playlistBatch.slot < 0 ||
      state.playlistBatch.slot >= 2 ||
      !Number.isInteger(state.playlistBatch.index) ||
      state.playlistBatch.index < 1 ||
      state.playlistBatch.index >= 10000 ||
      !/^[0-9a-f]{64}$/.test(state.playlistBatch.revision))
  )
    throw new Error("Invalid playlist batch cursor");
  r._playlistBatch = state.playlistBatch;
  r._metadataOnly = operation === "collections.get";
  r._webRevision = state.webRevision;
  r._batch = state.batch;
  r._binding = binding;
  r._offset = state.offset;
  r._sourceCursor = state.source;
  r._searchId = state.searchId;
  r._trail = Array.isArray(state.trail) ? state.trail : [];
  r._page = Math.floor(state.offset / limit) + 1;
  return r;
}
// The upstream search endpoint may ignore count and return a fixed native batch.
// Keep at most 16 bounded snapshots; cursors fail explicitly after eviction/reset.
async function searchPage(request, sdk, fn, operation = "search") {
  const r = prepare(request, sdk, operation);
  let batch;
  if (r._batch) {
    const saved = await sdk.storage.get("v2-search-batch:" + r._batch.slot);
    try {
      if (typeof saved !== "string" || saved.length > 524288) throw 0;
      batch = JSON.parse(saved);
    } catch {
      throw new Error("Search snapshot expired; restart search");
    }
    if (
      batch.binding !== r._binding ||
      batch.source !== String(r._sourceCursor || "") ||
      batch.revision !== r._batch.revision ||
      batch.searchId !== r._searchId ||
      !Number.isFinite(batch.expiresAt) ||
      batch.expiresAt <= Date.now() ||
      !Array.isArray(batch.items) ||
      batch.items.length > 100 ||
      r._batch.index >= batch.items.length
    )
      throw new Error("Search snapshot changed or expired; restart search");
  } else {
    const raw = await fn(createProvider(sdk, r), r);
    const all = Array.isArray(raw) ? raw : raw.items || raw.data || [];
    if (!Array.isArray(all) || all.length > 100) throw new Error("Invalid source search batch");
    const end = raw.isEnd ?? true;
    const next = String(r._next ?? raw.nextSource ?? r._offset + all.length);
    if (!end && (!all.length || next === String(r._sourceCursor)))
      throw new Error("Invalid source continuation");
    batch = {
      binding: r._binding,
      source: String(r._sourceCursor || ""),
      searchId: r._searchId,
      items: all,
      entity: raw.entity || raw.artistItem,
      end,
      next,
      expiresAt: Date.now() + 900000,
    };
    batch.revision = sdk.crypto.hash("sha256", sdk.bytes.encode(JSON.stringify(batch), "utf8"));
  }
  const index = r._batch?.index || 0;
  const items = batch.items
    .slice(index, index + r.limit)
    .map((item) =>
      item && typeof item === "object" ? { ...item, type: item.type || r.kind || "music" } : item,
    );
  const within = index + items.length < batch.items.length;
  const end = !within && batch.end;
  let state = {
    binding: r._binding,
    webRevision: r._webRevision,
    offset: r._offset + items.length,
    source: batch.next,
    searchId: batch.searchId,
    trail: r._trail,
  };
  if (within) {
    let slot = r._batch?.slot;
    if (!r._batch) {
      const saved = JSON.stringify(batch);
      if (sdk.bytes.encode(saved, "utf8").length > 1048576)
        throw new Error("Source search batch is too large");
      const nextSlot = Number(await sdk.storage.get("v2-search-batch:next"));
      slot = Number.isInteger(nextSlot) && nextSlot >= 0 && nextSlot < 16 ? nextSlot : 0;
      await sdk.storage.set("v2-search-batch:next", String((slot + 1) % 16));
      await sdk.storage.set("v2-search-batch:" + slot, saved);
    }
    state.source = batch.source;
    state.batch = { slot, index: index + items.length, revision: batch.revision };
  } else if (!end) {
    const hash = sdk.crypto.hash("sha256", sdk.bytes.encode(batch.next, "utf8"));
    if (r._trail.includes(hash)) throw new Error("Repeating source cursor");
    state.trail = [...r._trail, hash].slice(-8);
  }
  const nextCursor = end
    ? null
    : "v2:" + sdk.bytes.decode(sdk.bytes.encode(JSON.stringify(state), "utf8"), "base64");
  if (nextCursor && (!items.length || nextCursor === request.cursor || nextCursor.length > 2048))
    throw new Error("Invalid provider continuation");
  return { items, nextCursor, ...(batch.entity ? { entity: batch.entity } : {}) };
}

async function pageResult(request, sdk, operation, fn) {
  const r = prepare(request, sdk, operation);
  const raw = await fn(createProvider(sdk, r), r);
  const all = Array.isArray(raw) ? raw : raw.items || raw.musicList || raw.data || [];
  if (!Array.isArray(all)) throw new Error("Invalid source page");
  let items = raw._static ? all.slice(r._offset, r._offset + r.limit) : all;
  const kind =
    operation === "search" || operation === "collections.members"
      ? r.kind || "music"
      : operation === "discovery.playlists"
        ? "sheet"
        : operation === "discovery.charts"
          ? "chart"
          : null;
  if (kind)
    items = items.map((item) =>
      item && typeof item === "object" ? { ...item, type: item.type || kind } : item,
    );
  if (items.length > r.limit) throw new Error("Source exceeded requested page limit");
  const end =
    r._metadataOnly ||
    (raw._static ? r._offset + items.length >= all.length : (r._end ?? raw.isEnd ?? true));
  const source = String(r._next ?? raw.nextSource ?? r._offset + items.length);
  if (
    !end &&
    (!items.length ||
      (!raw._static && !r._playlistBatch && String(source) === String(r._sourceCursor)))
  )
    throw new Error("Invalid source continuation");
  const sourceHash = sdk.crypto.hash("sha256", sdk.bytes.encode(String(source), "utf8"));
  if (!end && !raw._static && !r._playlistBatch && r._trail.includes(sourceHash))
    throw new Error("Repeating source cursor");
  const state = {
    binding: r._binding,
    webRevision: r._webRevision,
    offset: r._offset + items.length,
    source,
    searchId: r._searchId,
    playlistBatch: r._playlistBatch,
    recommendRevision: r._recommendRevision,
    trail: r._playlistBatch ? r._trail : [...r._trail, sourceHash].slice(-8),
  };
  const nextCursor = end
    ? null
    : "v2:" + sdk.bytes.decode(sdk.bytes.encode(JSON.stringify(state), "utf8"), "base64");
  if (nextCursor && (nextCursor === request.cursor || nextCursor.length > 2048))
    throw new Error("Invalid provider continuation");
  const result = { items, nextCursor };
  if (request.cursor == null && Array.isArray(raw.pinned)) result.pinned = raw.pinned;
  const entity = raw.entity || raw.sheetItem || raw.albumItem || raw.artistItem;
  if (entity) result.entity = entity;
  if (Number.isSafeInteger(raw.total) && raw.total >= 0) result.total = raw.total;
  return result;
}

const handlers = {
  search: (r, sdk) => searchPage(r, sdk, (p, r) => p.search(r)),
  entities: {
    get: (r, sdk) => (r.entity?.type || r.entity?.kind) === "artist"
      ? handlers.collections.get(r, sdk)
      : createProvider(sdk, r).get(r),
  },
  collections: {
    get: async (r, sdk) => {
      if ((r.entity?.type || r.entity?.kind) === "artist") {
        const page = await searchPage({ ...r, cursor: null, limit: 1 }, sdk,
          (p, r) => p.members(r), "collections.get");
        return page.entity || r.entity;
      }
      const page = await pageResult(
        { ...r, cursor: null, limit: 1 },
        sdk,
        "collections.get",
        (p, r) => p.members(r),
      );
      return page.entity || r.entity;
    },
    members: (r, sdk) => (r.entity?.type || r.entity?.kind) === "artist"
      ? searchPage(r, sdk, (p, r) => p.members(r), "collections.members")
      : pageResult(r, sdk, "collections.members", (p, r) => p.members(r)),
  },
  discovery: {
    charts: (r, sdk) => pageResult(r, sdk, "discovery.charts", (p) => p.charts()),
    playlistTags: (r, sdk) => pageResult(r, sdk, "discovery.playlistTags", (p) => p.tags()),
    playlists: (r, sdk) => pageResult(r, sdk, "discovery.playlists", (p, r) => p.playlists(r)),
    hotSearch: (r, sdk) => pageResult(r, sdk, "discovery.hotSearch", (p) => p.hot()),
  },
  media: {
    prepare: ({ entity, quality }) => ({
      sourceId: manifest.sourceId,
      id: entity.id,
      quality,
      raw: entity,
    }),
    resolve: async (r, sdk) => {
      const value = await createProvider(sdk, r).media(r);
      if (!value?.url) throw new Error("Audio source unavailable");
      return value;
    },
    video: (r, sdk) => createProvider(sdk, r).video(r),
  },
  lyrics: {
    get: (r, sdk) => createProvider(sdk, r).lyrics(r),
  },
  comments: {
    list: (r, sdk) => pageResult(r, sdk, "comments.list", (p, r) => p.comments(r)),
  },
  links: {
    resolve: (r, sdk) => createProvider(sdk, r).links(r),
    share: (r, sdk) => createProvider(sdk, r).share(r),
  },
};
module.exports = { manifest, handlers };
