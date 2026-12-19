// @baka-provider 2
// {{REQUEST_HANDLER}}

"use strict";

function dailyServerUrl(path, variables) {
  const selected = String(variables.daily_server || "").trim().replace(/^https:\/\//i, "").replace(/\/+$/, "").toLowerCase();
  const allowed = ["mc.vsaa.cn", "ms.xianyumusic.cn", "qm.xww.ccwu.cc", "qz.xisb.cn"];
  return "https://" + (allowed.includes(selected) ? selected : allowed[0]) + path;
}

// Public BakaMusic protocols, statically migrated to the QuickJS V2 SDK.
const manifest = {
  apiVersion: 2,
  kind: "provider",
  sourceId: "qq-k.v1",
  id: "cc.baka.qq-k",
  name: "QQ音乐[K]",
  version: "1.1.0",
  srcUrl: typeof UPDATE_URL === "string" ? UPDATE_URL : "",
  author: "BakaMusic",
  cacheControl: "no-cache",
  primaryKey: ["id", "songmid"],
  supportedSearchType: ["music", "album", "sheet", "artist", "lyric"],
  supportedQualities: [
    "128k",
    "320k",
    "flac",
    "flac24bit",
    "hires",
    "atmos",
    "atmos_plus",
    "master",
  ],
  supportedVideoQualities: ["360p", "480p", "720p", "1080p", "4k"],
  capabilities: [
    "search",
    "entities.get",
    "collections.get",
    "collections.members",
    "discovery.charts",
    "discovery.playlistTags",
    "discovery.playlists",
    "discovery.hotSearch",
    "discovery.daily",
    "media.prepare",
    "media.resolve",
    "media.video",
    "lyrics.get",
    "comments.list",
    "links.resolve",
    "links.share",
  ],
  optionalCapabilities: ["library.playlists"],
  userVariables: [
    {
      key: "qq_user_id",
      name: "用户 ID",
      hint: "前往所选服务的 /connect 扫码连接 QQ 音乐，复制用户 ID 后填入。此 ID 由本站生成，不是 QQ 号。每日推荐无需审核。",
    },
    { key: "daily_server", name: "每日推荐与歌单服务域名", hint: "留空使用 mc.vsaa.cn，也可选 ms.xianyumusic.cn、qm.xww.ccwu.cc 或 qz.xisb.cn。支持域名或 HTTPS 地址，末尾可带 /。请使用签发连接码的服务。" },
  ],
  hints: {
    importMusicSheet: [
      "QQ音乐APP：自建歌单-分享-分享到微信好友/QQ好友；然后点开并复制链接，直接粘贴即可",
      "H5：复制URL并粘贴，或者直接输入纯数字歌单ID即可",
      "导入时间和歌单大小有关，请耐心等待",
    ],
  },
};

function qqArtworkUrl(value, original = false) {
  if (typeof value !== "string") return value;
  const match = /^(?:https?:)?\/\/(y\.gtimg\.cn|qpic\.y\.qq\.com|music-file\.y\.qq\.com)(\/[^#]*)(#.*)?$/i.exec(value);
  if (!match) return value;
  const host = match[1].toLowerCase();
  let tail = match[2];
  if (host === "y.gtimg.cn" && original) {
    tail = tail.replace(/^(\/music\/photo_new\/T(?:001|002|011))R\d+x\d+(M000)/, "$1$2");
  } else if (host === "y.gtimg.cn") {
    tail = tail.replace(/^(\/music\/photo_new\/T001)R(\d+)x(\d+)(M000)/,
      (whole, prefix, width, height, suffix) => width === height && Number(width) < 800
        ? prefix + "R800x800" + suffix : whole);
  } else if (host === "qpic.y.qq.com") {
    tail = tail.replace(/^(\/music_cover\/[^?#]+\/)(\d+)(?=[?#]|$)/,
      (whole, prefix, size) => Number(size) < (original ? 1000 : 600)
        ? prefix + (original ? "1000" : "600") : whole);
  } else if (tail.startsWith("/songlist/") && original) {
    const question = tail.indexOf("?");
    if (question >= 0) {
      const query = tail.slice(question + 1).split("&").filter(part => !/^imageView2(?:\/|$)/.test(part));
      tail = tail.slice(0, question) + (query.length ? "?" + query.join("&") : "");
    }
  } else if (tail.startsWith("/songlist/")) {
    tail = tail.replace(/([?&]imageView2\/\d+\/w\/)(\d+)(\/h\/)(\d+)(?=[/&?#]|$)/,
      (whole, prefix, width, separator, height) => width === height && Number(width) < 800
        ? prefix + "800" + separator + "800" : whole);
  }
  return "https://" + host + tail + (match[3] || "");
}
function qqArtworkEntity(value, original = false) {
  if (!value || typeof value !== "object" || Array.isArray(value)) return value;
  let result = value;
  for (const key of ["avatar", "artwork"]) {
    const normalized = qqArtworkUrl(value[key], original);
    if (normalized !== value[key]) result = { ...result, [key]: normalized };
  }
  if (Array.isArray(value.singerList)) {
    const singers = value.singerList.map(singer => qqArtworkEntity(singer));
    if (singers.some((singer, index) => singer !== value.singerList[index]))
      result = { ...result, singerList: singers };
  }
  return result;
}
function qqArtworkResult(value, original = false) {
  let result = qqArtworkEntity(value, original);
  if (!result || typeof result !== "object" || Array.isArray(result)) return result;
  for (const key of ["entity", "sheetItem", "albumItem", "artistItem"]) {
    if (result[key]) {
      const entity = qqArtworkEntity(result[key], true);
      if (entity !== result[key]) result = { ...result, [key]: entity };
    }
  }
  for (const key of ["items", "pinned"]) {
    if (Array.isArray(result[key])) {
      const items = result[key].map(item => qqArtworkEntity(item));
      if (items.some((item, index) => item !== result[key][index]))
        result = { ...result, [key]: items };
    }
  }
  return result;
}

function entityKind(entity) {
  const kind = entity.type || entity.kind;
  return kind === "playlist" ? "sheet" : kind === "track" ? "music" : kind;
}
function pageState(cursor) {
  if (cursor == null) return { upstreamPage: 1, offset: 0 };
  let value;
  try {
    if (typeof cursor !== "string" || !cursor.startsWith("v2:")) throw new Error();
    value = JSON.parse(decodeURIComponent(cursor.slice(3)));
  } catch (_) {
    throw new Error("Invalid provider page cursor");
  }
  if (
    !value ||
    !Number.isSafeInteger(value.upstreamPage) ||
    value.upstreamPage < 1 ||
    value.upstreamPage > 10000 ||
    !Number.isSafeInteger(value.offset) ||
    value.offset < 0 ||
    value.offset > 1000000
  ) {
    throw new Error("Invalid provider page cursor");
  }
  return value;
}
function pageNumber(cursor) {
  return pageState(cursor).upstreamPage;
}
function pageCursor(upstreamPage, offset) {
  return "v2:" + encodeURIComponent(JSON.stringify({ upstreamPage, offset }));
}
function pageLimit(request) {
  return Math.max(1, Math.min(100, Math.trunc(Number(request.limit) || 30)));
}
function flattenGroups(value) {
  const result = [];
  for (const group of Array.isArray(value) ? value : []) {
    const children = Array.isArray(group.data)
      ? group.data
      : Array.isArray(group.list)
        ? group.list
        : null;
    if (children) {
      result.push(
        ...children.map((item) =>
          item && typeof item === "object" && group.title && !item.group && !item.category
            ? { ...item, group: group.title }
            : item,
        ),
      );
    } else result.push(group);
  }
  return result;
}
function pageResult(result, request) {
  result = result || {};
  const candidates = Array.isArray(result)
    ? result
    : result.data || result.musicList || result.comments || [];
  const items = Array.isArray(candidates) ? candidates : [];
  const state = pageState(request.cursor);
  if (
    (!items.length && result.isEnd === false) ||
    (state.offset > 0 && state.offset >= items.length)
  ) {
    throw Object.assign(new Error("Provider pagination did not advance; retry this collection"), {
      code: "temporary_unavailable",
    });
  }
  const end = Math.min(items.length, state.offset + pageLimit(request));
  const output = {
    items: items.slice(state.offset, end),
    nextCursor:
      end < items.length
        ? pageCursor(state.upstreamPage, end)
        : result.isEnd === false
          ? pageCursor(state.upstreamPage + 1, 0)
          : null,
  };
  const entity = result.sheetItem || result.albumItem || result.artistItem;
  if (entity) output.entity = { ...(request.entity || {}), ...entity };
  if (Number.isFinite(result.total)) output.total = result.total;
  return output;
}
function sliceResult(result, request) {
  const items = flattenGroups((result && (result.data || result.tags)) || result);
  if (result && Array.isArray(result.pinned)) {
    const existing = new Set(items.map((item) => String(item && item.id)));
    items.unshift(...result.pinned.filter((item) => !existing.has(String(item && item.id))));
  }
  return pageResult({ data: items, total: items.length, isEnd: true }, request);
}
function tagResult(result, request) {
  const items = flattenGroups((result && (result.data || result.tags)) || result);
  const page = pageResult({ data: items, total: items.length, isEnd: true }, request);
  // Pins have their own order and may not belong to a category. Keep both lists.
  if (request.cursor == null && result && Array.isArray(result.pinned)) {
    page.pinned = result.pinned.map((item) => ({ ...item }));
  }
  return page;
}
function dailyResult(result, request) {
  result = result || {};
  return {
    ...result,
    ...pageResult({ ...result, data: result.musicList || result.data || [] }, request),
    state: ["ready", "login_required", "unconfigured", "blocked", "updating"].includes(result.state)
      ? result.state
      : "blocked",
  };
}


function commentImages(value) {
  if (!Array.isArray(value)) return [];
  return value.flatMap(image => {
    if (!image || typeof image !== "object") return [];
    const url = commentImageUrl(image.url);
    if (!url) return [];
    const result = { url };
    const thumbnailUrl = commentImageUrl(image.thumbnailUrl);
    if (thumbnailUrl) result.thumbnailUrl = thumbnailUrl;
    for (const key of ["width", "height"]) {
      const size = image[key];
      if ((typeof size === "number" || typeof size === "string") && String(size).trim() &&
          Number.isSafeInteger(Number(size)) && Number(size) > 0) result[key] = Number(size);
    }
    return [result];
  });
}
function commentImageUrl(value) {
  if (typeof value !== "string") return "";
  const url = value.trim().replace(/^\/\//, "https://");
  return /^https?:\/\/(?:\[[0-9a-f:]+\]|[^/?#\s:@]+)(?::\d+)?(?:[/?#][^\s]*)?$/i.test(url) ? url : "";
}
function qqCommentImages(item) {
  const size = typeof item.PicSize === "string" ? item.PicSize.match(/^(\d+)x(\d+)$/) : null;
  return commentImages([{ url: item.Pic, width: size?.[1], height: size?.[2] }]);
}
function commentSort(value) {
  if (value == null || value === "hot") return "hot";
  if (value === "latest" || value === "new" || value === "newest") return "latest";
  throw new Error("Invalid comment sort; expected hot or latest");
}
function commentCount(value) {
  if ((typeof value !== "number" && typeof value !== "string") || !/^(0|[1-9]\d*)$/.test(String(value))) return undefined;
  const count = Number(value);
  return Number.isSafeInteger(count) && count >= 0 ? count : undefined;
}
function commentText(value) {
  // Keep URL and filesystem tokens intact before decoding provider line breaks.
  return String(value == null ? "" : value).split(/((?:https?:\/\/|www\.)[^\s<>]+|[A-Za-z]:[\\/][^\s<>]+|(?:^|[\s(\[])\/[A-Za-z0-9_.~-][^\s<>]*)/gi)
    .map((part, index) => index % 2 ? part : part.replace(/\\r\\n|\\n|\\r|\/r\/n|\/n|\r\n?|<br\s*\/?>|&#(?:10|13|x0?a|x0?d);/gi, "\n")).join("");
}
function normalizeComment(item) {
  const result = { ...item, comment: commentText(item.comment) };
  if (typeof result.avatar === "string" && result.avatar.startsWith("//")) result.avatar = "https:" + result.avatar;
  if (Array.isArray(item.replies)) result.replies = item.replies.map(normalizeComment);
  if (item.quote && typeof item.quote === "object") result.quote = normalizeComment(item.quote);
  return result;
}
function commentReplyContext(entity, rootId) {
  return { v: 1, provider: "cc.baka.qq-k", entityId: entity.id, rootId: String(rootId) };
}
function commentRoot(entity, context) {
  if (context == null) return null;
  if (typeof context !== "object" || Array.isArray(context) || context.v !== 1 ||
      context.provider !== "cc.baka.qq-k" || context.entityId !== entity.id ||
      typeof context.rootId !== "string" || !/^[A-Za-z0-9_!.*-]{1,256}$/.test(context.rootId) ||
      Object.keys(context).some(key => !["v", "provider", "entityId", "rootId"].includes(key))) {
    throw new Error("Comment reply context does not match this provider or entity scope");
  }
  return context.rootId;
}
function commentMeta(item, entity, total) {
  const count = commentCount(total);
  if (count != null) item.replyCount = count;
  if (item.id != null && (count == null || count > 0)) item.replyContext = commentReplyContext(entity, item.id);
  return item;
}
function commentPageResult(result, request) {
  const state = pageState(request.cursor);
  const items = result.data;
  if (!Array.isArray(items) || items.length > 20 || (!items.length && result.isEnd === false) ||
      (state.offset > 0 && state.offset >= items.length)) throw new Error("Provider comment pagination did not advance");
  const end = Math.min(items.length, state.offset + pageLimit(request));
  let nextCursor = null;
  if (end < items.length) nextCursor = "v2:" + encodeURIComponent(JSON.stringify({ ...state, offset: end }));
  else if (result.isEnd === false) nextCursor = "v2:" + encodeURIComponent(JSON.stringify({ ...result.nextState, upstreamPage: state.upstreamPage + 1, offset: 0 }));
  return { items: items.slice(state.offset, end).map(normalizeComment), nextCursor,
    ...(Number.isSafeInteger(result.total) && result.total >= 0 ? { total: result.total } : {}) };
}

const operationCache = new WeakMap();
function operations(sdk) {
  if (operationCache.has(sdk)) return operationCache.get(sdk);
  const result = createOperations(sdk);
  operationCache.set(sdk, result);
  return result;
}
function createOperations(sdk) {
  // SDK transport and byte operations; no package or host-global dependency.
  function formEncode(params) {
    return Object.entries(params || {})
      .filter(([, value]) => value !== undefined)
      .map(
        ([key, value]) =>
          encodeURIComponent(key) + "=" + encodeURIComponent(value == null ? "" : String(value)),
      )
      .join("&");
  }
  function replaceQuery(url, values) {
    const parts = String(url).split("#"),
      pair = parts[0].split("?"),
      params = {};
    for (const segment of (pair[1] || "").split("&")) {
      if (!segment) continue;
      const equals = segment.indexOf("=");
      params[decodeURIComponent(equals < 0 ? segment : segment.slice(0, equals))] =
        decodeURIComponent(equals < 0 ? "" : segment.slice(equals + 1));
    }
    return (
      pair[0] +
      "?" +
      formEncode({ ...params, ...values }) +
      (parts.length > 1 ? "#" + parts.slice(1).join("#") : "")
    );
  }
  function signedMusicuUrl(url, body) {
    if (!/^https?:\/\/[^/?#]+\/cgi-bin\/musicu\.fcg(?:[?#]|$)/i.test(url)) return url;
    const hashAt = url.indexOf("#");
    const fragment = hashAt < 0 ? "" : url.slice(hashAt);
    const base = hashAt < 0 ? url : url.slice(0, hashAt);
    const questionAt = base.indexOf("?");
    const path = questionAt < 0 ? base : base.slice(0, questionAt);
    const pairs = questionAt < 0 ? [] : base.slice(questionAt + 1).split("&").filter(Boolean);
    let payload = body;
    if (payload == null) {
      const data = pairs.find(pair => decodeURIComponent(pair.split("=", 1)[0]) === "data");
      if (data) payload = decodeURIComponent(data.slice(data.indexOf("=") + 1).replace(/\+/g, " "));
    }
    if (typeof payload !== "string" || !payload.length)
      throw new Error("QQ RPC request has no signable JSON data");
    const unsigned = pairs.filter(pair => decodeURIComponent(pair.split("=", 1)[0]) !== "sign");
    unsigned.push("sign=" + encodeURIComponent(zzcSign(payload)));
    return path + "?" + unsigned.join("&") + fragment;
  }

  async function http(options) {
    if (typeof options === "string") options = { url: options };
    const request = {
      url: options.params ? replaceQuery(options.url, options.params) : options.url,
      method: String(options.method || "GET").toUpperCase(),
      headers: { ...(options.headers || {}) },
      responseType:
        options.responseType === "arraybuffer" ? "bytes" : options.responseType || "text",
    };
    if (options.timeout != null) request.timeoutMs = options.timeout;
    if (options.maxRedirects != null) request.maxRedirects = options.maxRedirects;
    if (options.data != null) {
      request.body = typeof options.data === "string" ? options.data : JSON.stringify(options.data);
      if (
        typeof options.data !== "string" &&
        !Object.keys(request.headers).some((key) => key.toLowerCase() === "content-type")
      ) {
        request.headers["Content-Type"] = "application/json";
      }
    }
    request.url = signedMusicuUrl(request.url, request.body);
    const response = await sdk.http.request(request);
    if (response.status < 200 || response.status >= 300) {
      const error = Object.assign(new Error("Provider request failed (" + response.status + ")"), {
        code:
          response.status === 429
            ? "rate_limited"
            : response.status === 401
              ? "authentication_required"
              : "temporary_unavailable",
        response: { status: response.status, headers: response.headers, data: response.body },
      });
      if (!options.validateStatus || !options.validateStatus(response.status)) throw error;
    }
    let data = response.body;
    if (request.responseType === "bytes") {
      data = sdkBytes(
        typeof data === "string" ? data : (data && (data.dataHex || data.hex)) || "",
        "hex",
      );
    } else if (typeof data === "string" && options.responseType !== "text") {
      try {
        data = JSON.parse(data);
      } catch (_) {
        /* HTML/text endpoints retain text. */
      }
    }
    return { status: response.status, headers: response.headers || {}, data };
  }
  function httpGet(url, options) {
    return http({ ...options, url, method: "GET" });
  }
  function httpPost(url, data, options) {
    return http({ ...options, url, data, method: "POST" });
  }
  function httpHead(url, options) {
    return http({ ...options, url, method: "HEAD" });
  }
  function hash(algorithm, value) {
    return sdk.crypto.hash(algorithm, sdk.bytes.encode(String(value)));
  }
  function hex(value) {
    return Array.from(value || [], (byte) => Number(byte).toString(16).padStart(2, "0")).join("");
  }
  function isBytes(value) {
    return value instanceof Uint8Array;
  }
  function sdkBytes(value, encoding) {
    let result;
    if (typeof value === "string") {
      const encoded = sdk.bytes.encode(value, encoding || "utf8");
      result = Uint8Array.from(encoded.match(/../g) || [], (byte) => parseInt(byte, 16));
    } else if (value instanceof ArrayBuffer) result = new Uint8Array(value);
    else result = Uint8Array.from(value || []);
    result.toString = function (format) {
      return sdk.bytes.decode(hex(this), format === "utf16le" ? "utf-16le" : format || "utf8");
    };
    return result;
  }
  function zeroBytes(size) {
    return sdkBytes(new Uint8Array(size));
  }
  function inflate(value, options) {
    const dataHex = sdk.bytes.decompress(hex(value), "zlib");
    return options && options.to === "string"
      ? sdk.bytes.decode(dataHex)
      : sdkBytes(dataHex, "hex");
  }
  function stripHtml(value) {
    return sdk.text.decodeHtml(String(value || "").replace(/<[^>]*>/g, ""));
  }
  function htmlAttributes(value, attribute) {
    const result = [],
      expression = new RegExp("\\b" + attribute + "\\s*=\\s*([\"'])(.*?)\\1", "gi");
    let match;
    while ((match = expression.exec(String(value)))) result.push(sdk.text.decodeHtml(match[2]));
    return result;
  }

  ("use strict");

  const pageSize = 20;

  const searchTypeMap = {
    0: "song",
    2: "album",
    1: "singer",
    3: "songlist",
    7: "song",
    12: "mv",
  };

  const headers = {
    referer: "https://y.qq.com",
    "user-agent":
      "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/106.0.0.0 Safari/537.36",
    Cookie: "uin=",
  };

  const mobileSearchHeaders = {
    "User-Agent": "QQMusic 14090508(android 12)",
  };

  const SIGN_PART_1_INDEXES = [23, 14, 6, 36, 16, 40, 7, 19];
  const SIGN_PART_2_INDEXES = [16, 1, 32, 12, 19, 27, 8, 5];
  const SIGN_SCRAMBLE_VALUES = [
    89, 39, 179, 150, 218, 82, 58, 252, 177, 52, 186, 123, 120, 64, 242, 133, 143, 161, 121, 179,
  ];

  const typeMap = {
    m4a: {
      s: "C400",
      e: ".m4a",
    },
    128: {
      s: "M500",
      e: ".mp3",
    },
    320: {
      s: "M800",
      e: ".mp3",
    },
    ape: {
      s: "A000",
      e: ".ape",
    },
    flac: {
      s: "F000",
      e: ".flac",
    },
  };

  const qualityLevels = {
    "128k": "128k",
    "320k": "320k",
    flac: "flac",
    flac24bit: "flac24bit",
    hires: "hires",
    atmos: "atmos",
    atmos_plus: "atmos_plus",
    master: "master",
  };

  const videoQualityLevels = [
    { filetype: 10, quality: "360p", height: 360 },
    { filetype: 20, quality: "480p", height: 480 },
    { filetype: 30, quality: "720p", height: 720 },
    { filetype: 40, quality: "1080p", height: 1080 },
    { filetype: 50, quality: "4k", height: 2160 },
  ];

  function parseQualities(file) {
    if (!file) return {};

    const qualities = {};
    if (file.size_128mp3 && file.size_128mp3 !== 0) {
      qualities["128k"] = { size: file.size_128mp3, bitrate: 128000 };
    }
    if (file.size_320mp3 && file.size_320mp3 !== 0) {
      qualities["320k"] = { size: file.size_320mp3, bitrate: 320000 };
    }
    if (file.size_flac && file.size_flac !== 0) {
      qualities["flac"] = { size: file.size_flac, bitrate: 1411000 };
    }
    if (file.size_hires && file.size_hires !== 0) {
      qualities["hires"] = { size: file.size_hires, bitrate: 1536000 };
    }
    if (["number", "string"].includes(typeof file.size_dolby) &&
        Number.isFinite(Number(file.size_dolby)) && Number(file.size_dolby) > 0) {
      qualities["dolby"] = { size: file.size_dolby, bitrate: 1411000 };
    }
    // size_new: master / atmos / atmos_plus / vinyl / …
    if (file.size_new && file.size_new[0] !== 0) {
      qualities["master"] = { size: file.size_new[0], bitrate: 2304000 };
    }
    if (file.size_new && file.size_new[1] !== 0) {
      qualities["atmos"] = { size: file.size_new[1], bitrate: 1411000 };
    }
    if (file.size_new && file.size_new[2] !== 0) {
      qualities["atmos_plus"] = { size: file.size_new[2], bitrate: 1411000 };
    }
    if (file.size_new && file.size_new[4] !== 0) {
      qualities["vinyl"] = { size: file.size_new[4], bitrate: 2500000 };
    }
    return qualities;
  }

  function normalizeQqPmid(value) {
    return typeof value === "string" && value.trim() ? value.trim() : "";
  }

  function getQqCoverUrl(prefix, pmid, size = 800) {
    const id = normalizeQqPmid(pmid);
    if (!id) return undefined;
    const sizePart = size ? `R${size}x${size}` : "";
    return `https://y.gtimg.cn/music/photo_new/${prefix}${sizePart}M000${id}.jpg`;
  }

  function getQqSongCoverPmid(track) {
    if (!track) return "";

    // QQ 音乐客户端将单曲独立封面 pmid 用 T062 前缀拼图。
    // musicu.fcg/search 返回中这个值通常落在 vs[1]；为空时才回退专辑封面。
    if (Array.isArray(track.vs)) {
      const vsPmid = normalizeQqPmid(track.vs[1]);
      if (vsPmid) return vsPmid;
    }

    return (
      normalizeQqPmid(track.radio_pmid) ||
      normalizeQqPmid(track.radioPmid) ||
      normalizeQqPmid(track.album_mv_pic_mid) ||
      normalizeQqPmid(track.albumMvPicMid) ||
      normalizeQqPmid(track.albumMVPicMid) ||
      normalizeQqPmid(track.album_mv_pmid)
    );
  }

  function buildQqArtwork(track, size = 800) {
    const songCoverPmid = getQqSongCoverPmid(track);
    if (songCoverPmid) return getQqCoverUrl("T062", songCoverPmid, size);

    const album = (track && track.album) || {};
    const albumPmid =
      normalizeQqPmid(album.pmid) ||
      normalizeQqPmid(album.pMid) ||
      normalizeQqPmid(album.picMid) ||
      normalizeQqPmid(track && track.albumpmid) ||
      normalizeQqPmid(track && track.albumPmid) ||
      normalizeQqPmid(album.mid) ||
      normalizeQqPmid(track && track.albummid) ||
      normalizeQqPmid(track && track.albumMid);
    if (albumPmid) return getQqCoverUrl("T002", albumPmid, size);

    const singers = (track && (track.singer || track.singers)) || [];
    const singer = singers[0] || {};
    const singerPmid =
      normalizeQqPmid(singer.pmid) ||
      normalizeQqPmid(singer.pMid) ||
      normalizeQqPmid(singer.picMid) ||
      normalizeQqPmid(singer.mid) ||
      normalizeQqPmid(track && track.singermid);
    return singerPmid ? getQqCoverUrl("T001", singerPmid, 300) : undefined;
  }

  // 备注：QQ 的 musicu.fcg 接口中，comm.ct 决定 file（音质）字段的完整度。
  // ct 19 = QQ 客户端，会下发完整的 size_hires / hires_sample / hires_bitdepth；
  // ct 24 = web 端，同一接口会把 hires 抹成 0（size_flac 等不受影响）。
  // 因此所有需要逐曲音质的接口（专辑、歌手歌曲、歌单、排行榜）都必须用 ct 19。
  const TRACK_QUALITY_COMM = { ct: 19, cv: 1859 };

  function formatMusicItem(_) {
    var _a, _b, _c;
    const albumid = _.albumid || ((_a = _.album) === null || _a === void 0 ? void 0 : _a.id);
    const albummid = _.albummid || ((_b = _.album) === null || _b === void 0 ? void 0 : _b.mid);
    const albumname = _.albumname || ((_c = _.album) === null || _c === void 0 ? void 0 : _c.title);

    const qualities = parseQualities(_.file);

    const singerList = (_.singer || []).map((s) => ({
      id: s.id,
      mid: s.mid,
      name: s.name,
      avatar:
        s.pmid || s.mid
          ? `https://y.gtimg.cn/music/photo_new/T001R300x300M000${s.pmid || s.mid}.jpg`
          : "",
    }));

    const artwork = buildQqArtwork(_);
    const mv = _.mv || {};
    const mvId = typeof mv === "object" ? mv.id : undefined;
    const mvVid = typeof mv === "object" ? mv.vid : typeof mv === "string" ? mv : undefined;

    return {
      id: _.id || _.songid,
      songmid: _.mid || _.songmid,
      title: _.title || _.songname,
      artist: _.singer.map((s) => s.name).join(", "),
      singerList: singerList,
      artwork,
      album: albumname,
      duration: _.interval,
      lrc: _.lyric || undefined,
      albumid: albumid,
      albummid: albummid,
      qualities: qualities,
      mv: mvVid || mvId || undefined,
      mvId: mvId || undefined,
      mvVid: mvVid || undefined,
    };
  }

  function formatAlbumItem(_) {
    return {
      id: _.albumID || _.albumid,
      albumMID: _.albumMID || _.album_mid,
      title: _.albumName || _.album_name,
      artwork:
        _.albumPic ||
        `https://y.gtimg.cn/music/photo_new/T002R800x800M000${_.albumMID || _.album_mid}.jpg`,
      date: _.publicTime || _.pub_time,
      worksNum: playlistSheetItem({}, _.song_count).worksNum,
      singerID: _.singerID || _.singer_id,
      artist: _.singerName || _.singer_name,
      singerMID: _.singerMID || _.singer_mid,
      description: _.desc,
    };
  }

  function formatArtistItem(_) {
    return {
      name: _.singerName,
      id: _.singerID,
      singerMID: _.singerMID,
      avatar: _.singerPic,
      worksNum: _.songNum,
      songCount: _.songNum,
    };
  }

  function getQueryFromUrl(key, search) {
    try {
      const sArr = search.split("?");
      let s = "";
      if (sArr.length > 1) {
        s = sArr[1];
      } else {
        return key ? undefined : {};
      }
      const querys = s.split("&");
      const result = {};
      querys.forEach((item) => {
        const temp = item.split("=");
        result[temp[0]] = decodeURIComponent(temp[1]);
      });
      return key ? result[key] : result;
    } catch (err) {
      return key ? "" : {};
    }
  }

  function changeUrlQuery(obj, baseUrl) {
    const query = getQueryFromUrl(null, baseUrl);
    let url = baseUrl.split("?")[0];
    const newQuery = { ...query, ...obj };
    let queryArr = [];
    Object.keys(newQuery).forEach((key) => {
      if (newQuery[key] !== undefined && newQuery[key] !== "") {
        queryArr.push(`${key}=${encodeURIComponent(newQuery[key])}`);
      }
    });
    return `${url}?${queryArr.join("&")}`.replace(/\?$/, "");
  }

  function normalizeColonTimeTag(lrcContent) {
    if (!lrcContent) return lrcContent;

    const timeTagPattern = /\[(\d+):([0-5]?\d):(\d{1,3})\]/g;
    if (!timeTagPattern.test(lrcContent)) return lrcContent;

    return lrcContent.replace(timeTagPattern, (_, min, sec, frac) => {
      let ms = frac;
      if (ms.length === 1) ms = `${ms}00`;
      else if (ms.length === 2) ms = `${ms}0`;
      else if (ms.length > 3) ms = ms.slice(0, 3);
      return `[${min}:${sec}.${ms}]`;
    });
  }

  function pickHashByIndexes(hash, indexes) {
    return indexes.map((idx) => hash[idx]).join("");
  }

  function hashSHA1(text) {
    return hash("sha1", text).toUpperCase();
  }

  function base64EncodeBytes(bytes) {
    return sdkBytes(bytes)
      .toString("base64")
      .replace(/[\/+=]/g, "");
  }

  function zzcSign(text) {
    const hash = hashSHA1(text);
    const part1 = pickHashByIndexes(hash, SIGN_PART_1_INDEXES);
    const part2 = pickHashByIndexes(hash, SIGN_PART_2_INDEXES);
    const part3 = SIGN_SCRAMBLE_VALUES.map(
      (value, index) => value ^ parseInt(hash.slice(index * 2, index * 2 + 2), 16),
    );
    return `zzc${part1}${base64EncodeBytes(part3)}${part2}`.toLowerCase();
  }

  function randomInt(min, max) {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  function getSearchId() {
    const now = new Date();
    const yearStart = new Date(now.getTime());
    yearStart.setMonth(0, 1);
    yearStart.setHours(0, 0, 0);
    const elapsedSeconds = BigInt(Math.floor((now.getTime() - yearStart.getTime()) / 1000));
    // Official Android anonymous-session branch: no SessionHelper UID, type 2.
    return (elapsedSeconds * 2147483647n * 10n + 2n).toString();
  }

  async function searchBase(query, page, type) {
    const body = {
      req_1: {
        method: "DoSearchForQQMusicDesktop",
        module: "music.search.SearchCgiService",
        param: {
          num_per_page: pageSize, page_num: page, query, search_type: type,
          searchid: getSearchId(),
        },
      },
    };
    const res = (await http({
      url: `https://u.y.qq.com/cgi-bin/musics.fcg?sign=${zzcSign(JSON.stringify(body))}`,
      method: "POST", data: body, headers, timeout: 20000,
    })).data;
    const req = res?.req_1, meta = req?.data?.meta;
    const rows = req?.data?.body?.[searchTypeMap[type]]?.list;
    if ((res?.code != null && res.code !== 0) ||
        (req?.code != null && req.code !== 0) ||
        (meta?.ret != null && meta.ret !== 0) || !Array.isArray(rows)) {
      throw new Error("QQ desktop search unavailable; retry later");
    }
    const total = playlistSheetItem({}, meta?.sum).worksNum;
    const next = meta?.nextpage == null ? undefined : Number(meta.nextpage);
    if (next != null && (!Number.isSafeInteger(next) || (next !== -1 && (next <= page || next > 10000))))
      throw new Error("Invalid QQ desktop search pagination; retry later");
    const isEnd = next != null ? next === -1 : total != null ? page * pageSize >= total : rows.length < pageSize;
    return { isEnd, data: rows, ...(next > 0 ? { nextPage: next } : {}),
      ...(total == null ? {} : { total }) };
  }

  async function searchMusicDesktop(query, page) {
    const body = {
      comm: {
        _channelid: "0",
        _os_version: "6.2.9200-2",
        ct: "19",
        cv: "2151",
        guid: "1F70E520B2EAA7D25E11760783C53CA9",
        patch: "118",
        psrf_access_token_expiresAt: 0,
        psrf_qqaccess_token: "",
        psrf_qqopenid: "",
        psrf_qqunionid: "",
        tmeAppID: "qqmusic",
        tmeLoginType: 0,
        uin: "0",
        wid: "7223299733393904640",
      },
      "music.search.SearchCgiService": {
        module: "music.search.SearchCgiService",
        method: "DoSearchForQQMusicDesktop",
        param: {
          grp: 1,
          num_per_page: pageSize,
          page_num: page,
          query,
          remoteplace: "txt.newclient.top",
          search_type: 0,
          searchid: getSearchId(),
        },
      },
    };
    const sign = zzcSign(JSON.stringify(body));
    const res = (
      await http({
        url: `https://u.y.qq.com/cgi-bin/musics.fcg?sign=${sign}`,
        method: "POST",
        data: body,
        headers: mobileSearchHeaders,
        timeout: 20000,
      })
    ).data;
    const req = res?.["music.search.SearchCgiService"] ?? res?.req;
    const data = req.data;
    const meta = data.meta ?? {};
    return {
      isEnd: (meta.sum ?? meta.estimate_sum ?? 0) <= page * pageSize,
      data: data.body?.song?.list ?? data.body?.item_song ?? [],
    };
  }

  function cloudText(row, key) {
    const value = row[key];
    return typeof value === "string" || typeof value === "number" ? String(value) : "";
  }

  function cloudSongId(value) {
    const text = String(value == null ? "" : value);
    if (!/^\d+$/.test(text)) return null;
    const id = Number(text);
    return Number.isSafeInteger(id) && id > 0 ? id : null;
  }

  function cloudPlaceholder(row) {
    const albummid = cloudText(row, "albummid");
    const mid = cloudText(row, "mid");
    return {
      id: cloudSongId(row.id) || 0,
      songmid: mid,
      mid,
      title: cloudText(row, "name"),
      artist: cloudText(row, "artist"),
      album: cloudText(row, "album"),
      albumid: albummid || cloudSongId(row.albumid) || undefined,
      albummid,
      artwork: albummid ? getQqCoverUrl("T002", albummid) : "",
      duration: 0,
      qualities: { "128k": { bitrate: 128000 } },
    };
  }

  async function searchMusic(query, page) {
    if (typeof requestQqCloudSearch !== "function") {
      throw Object.assign(new Error("Configure a search source"), { code: "authentication_required" });
    }
    const response = await requestQqCloudSearch({ keyword: query, page, limit: pageSize }, sdk);
    if (!response || String(response.code) !== "200" || !Array.isArray(response.data)) {
      throw Object.assign(new Error("Music search returned an invalid response; retry"), {
        code: "temporary_unavailable",
      });
    }
    const rows = response.data.filter((row) => row && typeof row === "object" && !Array.isArray(row));
    const ids = [...new Set(rows.map((row) => cloudSongId(row.id)).filter((id) => id != null))];
    const details = new Map();
    for (let offset = 0; offset < ids.length; offset += 100) {
      const batch = ids.slice(offset, offset + 100);
      const requested = new Set(batch);
      try {
        const body = {
          comm: { ct: 19, cv: 1859, uin: 0 },
          req: {
            module: "music.trackInfo.UniformRuleCtrl",
            method: "CgiGetTrackInfo",
            param: { ids: batch, types: batch.map(() => 1) },
          },
        };
        const sign = zzcSign(JSON.stringify(body));
        const result = (await httpPost(
          `https://u.y.qq.com/cgi-bin/musics.fcg?sign=${sign}`,
          body,
          { headers: mobileSearchHeaders, timeout: 20000 },
        )).data;
        const tracks = result && result.req && result.req.data && result.req.data.tracks;
        if (Array.isArray(tracks)) for (const track of tracks) {
          const id = track && cloudSongId(track.id);
          if (!requested.has(id) || details.has(id)) continue;
          try {
            details.set(id, formatMusicItem(track));
          } catch (_) { /* An unusable detail retains the source row. */ }
        }
      } catch (_) { /* Search remains usable when optional QQ details are unavailable. */ }
    }
    const totalText = cloudText(response, "total");
    const parsedTotal = /^-?\d+$/.test(totalText) ? Number(totalText) : 0;
    const total = Number.isSafeInteger(parsedTotal) ? Math.max(0, parsedTotal) : 0;
    return {
      isEnd: page * pageSize >= total,
      total,
      data: rows.map((row) => details.get(cloudSongId(row.id)) || cloudPlaceholder(row)),
    };
  }

  async function searchAlbum(query, page) {
    const albums = await searchBase(query, page, 2);
    return {
      isEnd: albums.isEnd,
      data: albums.data.map(formatAlbumItem),
    };
  }

  async function searchArtist(query, page) {
    const artists = await searchBase(query, page, 1);
    return {
      ...artists,
      data: artists.data.map(formatArtistItem),
    };
  }

  async function searchMusicSheet(query, page) {
    const musicSheet = await searchBase(query, page, 3);
    return {
      isEnd: musicSheet.isEnd,
      data: musicSheet.data.map((item) => ({
        title: item.dissname,
        createAt: item.createtime,
        description: item.introduction,
        playCount: item.listennum,
        worksNum: playlistSheetItem({}, item.song_count, item.songnum, item.song_num).worksNum,
        artwork: item.imgurl,
        id: item.dissid,
        artist: item.creator.name,
      })),
    };
  }

  async function searchLyric(query, page) {
    const songs = await searchBase(query, page, 7);
    return {
      isEnd: songs.isEnd,
      data: songs.data.map((it) => ({ ...formatMusicItem(it), rawLrcTxt: it.content })),
    };
  }

  function normalizeRequestedVideoHeight(videoQuality) {
    const value = String(videoQuality || "1080p")
      .toLowerCase()
      .trim();
    if (value === "4k" || value === "uhd") return 2160;
    const height = Number(value.replace(/p$/, ""));
    return Number.isFinite(height) && height > 0 ? height : 1080;
  }

  function pickQqMvStream(streams, requestedQuality) {
    const available = getQqMvStreams(streams);

    if (!available.length) return null;
    const targetHeight = normalizeRequestedVideoHeight(requestedQuality);
    return (
      available.find(({ level }) => level.height === targetHeight) ||
      available.filter(({ level }) => level.height <= targetHeight).pop() ||
      available[0]
    );
  }

  function getQqMvStreams(streams) {
    const list = Array.isArray(streams) ? streams : Object.values(streams || {});
    return videoQualityLevels
      .map((level) => ({
        level,
        stream: list.find((item) => Number(item?.filetype) === level.filetype),
      }))
      .filter(
        ({ stream }) =>
          Number(stream?.code || 0) === 0 &&
          Array.isArray(stream?.freeflow_url) &&
          stream.freeflow_url.length > 0,
      );
  }

  async function getMvSource(musicItem, videoQuality = "1080p") {
    const rawMv = musicItem?.mv;
    const vid =
      musicItem?.mvVid ||
      musicItem?.vid ||
      (rawMv && typeof rawMv === "object" ? rawMv.vid : rawMv);
    if (!vid || /^\d+$/.test(String(vid))) return null;

    try {
      const data = {
        comm: { ct: 24, cv: 4747474 },
        getMVUrl: {
          module: "gosrf.Stream.MvUrlProxy",
          method: "GetMvUrls",
          param: {
            vids: [String(vid)],
            request_typet: 10001,
          },
        },
      };
      const response = await httpGet("https://u.y.qq.com/cgi-bin/musicu.fcg", {
        params: {
          format: "json",
          data: JSON.stringify(data),
        },
        headers,
        timeout: 20000,
      });
      const streams = response.data?.getMVUrl?.data?.[vid]?.mp4;
      const selected = pickQqMvStream(streams, videoQuality);
      if (!selected) return null;

      const urls = selected.stream.freeflow_url.filter(Boolean);
      const url = urls.find((item) => /^https:\/\//i.test(item)) || urls[0];
      if (!url) return null;

      const expire = Number(selected.stream.expire);
      const available = getQqMvStreams(streams);
      const size =
        Number(selected.stream.fileSize || selected.stream.filesize || selected.stream.size || 0) ||
        undefined;
      const backupUrls = urls.filter((item) => item !== url);
      return {
        url: /^http:\/\//i.test(url) ? url.replace(/^http:/i, "https:") : url,
        headers: {
          Referer: "https://y.qq.com/",
          "User-Agent": headers["user-agent"],
        },
        userAgent: headers["user-agent"],
        videoQuality: selected.level.quality,
        mimeType: "video/mp4",
        size,
        width: Number(selected.stream.width) || undefined,
        height: Number(selected.stream.height) || selected.level.height,
        bitrate: Number(selected.stream.bitrate) || undefined,
        availableVideoQualities: available.map(({ level, stream }) => ({
          key: level.quality,
          label: level.quality,
          width: Number(stream.width) || undefined,
          height: Number(stream.height) || level.height,
          bitrate: Number(stream.bitrate) || undefined,
          size: Number(stream.fileSize || stream.filesize || stream.size || 0) || undefined,
          codec: stream.codec || stream.codecs || undefined,
          mimeType: "video/mp4",
        })),
        backupUrls,
        expiresAt: Number.isFinite(expire) && expire > 0 ? Date.now() + expire * 1000 : undefined,
      };
    } catch (error) {
      sdk.log.error(`[QQ音乐] 获取 MV 播放源错误: ${error.message}`);
      return null;
    }
  }

  async function getMusicInfoForComment(musicItem) {
    try {
      if (musicItem.id && typeof musicItem.id === "number") {
        return musicItem.id;
      }
      const res = await httpPost(
        "https://u.y.qq.com/cgi-bin/musicu.fcg",
        {
          comm: {
            ct: "19",
            cv: "1859",
            uin: "0",
          },
          req: {
            module: "music.trackInfo.UniformRuleCtrl",
            method: "CgiGetTrackInfo",
            param: {
              types: [1],
              ids: [musicItem.id || 0],
              mids: [musicItem.songmid],
              ctx: 0,
            },
          },
        },
        {
          headers: {
            referer: "https://y.qq.com",
            "user-agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/106.0.0.0 Safari/537.36",
            Cookie: "uin=",
          },
        },
      );

      if (res.data?.code !== 0 || res.data?.req?.code !== 0) {
        throw new Error("Provider song request failed");
      }
      if (
        res.data &&
        res.data.req &&
        res.data.req.data &&
        res.data.req.data.tracks &&
        res.data.req.data.tracks[0]
      ) {
        return res.data.req.data.tracks[0].id;
      }

      return null;
    } catch (error) {
      sdk.log.error("[QQ音乐] 获取歌曲信息失败:", error);
      throw error;
    }
  }

  // 通过ID/songmid获取歌曲详细信息

  async function getMusicInfo(musicBase) {
    if (
      typeof musicBase.artwork === "string" &&
      musicBase.artwork &&
      musicBase.qualities &&
      Object.keys(musicBase.qualities).length > 0
    ) {
      return {
        id: musicBase.id,
        songid: musicBase.songid || musicBase.id,
        songmid: musicBase.songmid || musicBase.mid,
        mid: musicBase.mid || musicBase.songmid,
        title: musicBase.title,
        artist: musicBase.artist,
        album: musicBase.album,
        albumid: musicBase.albumid,
        albummid: musicBase.albummid,
        artwork: musicBase.artwork,
        qualities: musicBase.qualities,
        mv: musicBase.mv,
        mvId: musicBase.mvId,
        mvVid: musicBase.mvVid,
        platform: "QQ音乐",
      };
    }

    try {
      // 智能识别：纯数字是 songid，包含字母是 songmid
      let songmid = null;
      let songid = null;

      // 优先检查 songmid 字段（如果包含字母，则是有效的 songmid）
      const midCandidate = musicBase.songmid || musicBase.mid;
      if (midCandidate && /[a-zA-Z]/.test(String(midCandidate))) {
        songmid = String(midCandidate);
      }

      // 检查 id/songid 字段（纯数字）
      const idCandidate = musicBase.id || musicBase.songid;
      if (idCandidate && /^\d+$/.test(String(idCandidate))) {
        songid = Number(idCandidate);
      }

      // 如果 songmid 字段是纯数字，说明是误传的 songid
      if (!songid && midCandidate && /^\d+$/.test(String(midCandidate))) {
        songid = Number(midCandidate);
      }

      if (!songmid && !songid) {
        sdk.log.error("[QQ音乐] getMusicInfo: 缺少有效的歌曲标识");
        return null;
      }

      const res = await httpPost(
        "https://u.y.qq.com/cgi-bin/musicu.fcg",
        {
          comm: {
            ct: "19",
            cv: "1859",
            uin: "0",
          },
          req: {
            module: "music.trackInfo.UniformRuleCtrl",
            method: "CgiGetTrackInfo",
            param: {
              types: [1],
              ids: songid ? [songid] : [0],
              mids: songmid ? [songmid] : [],
              ctx: 0,
            },
          },
        },
        {
          headers: {
            referer: "https://y.qq.com",
            "user-agent":
              "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/106.0.0.0 Safari/537.36",
            Cookie: "uin=",
          },
        },
      );

      if (
        res.data &&
        res.data.req &&
        res.data.req.data &&
        res.data.req.data.tracks &&
        res.data.req.data.tracks[0]
      ) {
        const track = res.data.req.data.tracks[0];
        const album = track.album || {};
        const singers = track.singer || [];

        const singerList = singers.map((s) => ({
          id: s.id,
          mid: s.mid,
          name: s.name,
        }));

        return {
          id: track.id,
          songid: track.id,
          songmid: track.mid,
          mid: track.mid,
          title: track.title || track.name,
          artist: singers.map((s) => s.name).join(", "),
          singerList: singerList,
          album: album.title || album.name,
          albumid: album.id,
          albummid: album.mid,
          artwork: buildQqArtwork(track),
          duration: track.interval,
          qualities: parseQualities(track.file),
          mv: track.mv?.vid || track.mv?.id || undefined,
          mvId: track.mv?.id || undefined,
          mvVid: track.mv?.vid || undefined,
          platform: "QQ音乐",
        };
      }

      sdk.log.error("[QQ音乐] getMusicInfo: 未找到歌曲信息");
      return null;
    } catch (error) {
      sdk.log.error("[QQ音乐] getMusicInfo 错误:", error.message);
      return null;
    }
  }

  async function getLyric(musicItem) {
    try {
      const res = await http({
        url: "https://u.y.qq.com/cgi-bin/musicu.fcg",
        method: "POST",
        data: {
          comm: {
            ct: "19",
            cv: "1859",
            uin: "0",
          },
          req: {
            method: "GetPlayLyricInfo",
            module: "music.musichallSong.PlayLyricInfo",
            param: {
              format: "json",
              crypt: 1,
              qrc: 1,
              qrc_t: 0,
              roma: 1,
              roma_t: 0,
              trans: 1,
              trans_t: 0,
              songID: musicItem.id || musicItem.songid,
              type: -1,
            },
          },
        },
        headers: {
          referer: "https://y.qq.com",
          "user-agent":
            "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/106.0.0.0 Safari/537.36",
        },
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      });

      if (res.data?.code === 0 && res.data?.req?.code === 0) {
        const data = res.data.req.data;
        const lyricResult = {
          rawLrc: data.lyric || undefined,
          translation: data.trans || undefined,
          romanization: data.roma || undefined,
        };

        if (!lyricResult.rawLrc && !lyricResult.translation && !lyricResult.romanization) {
          return getLyricLegacy(musicItem);
        }

        return lyricResult;
      }

      throw new Error("新 API 返回错误");
    } catch (error) {
      return getLyricLegacy(musicItem);
    }
  }

  async function getLyricLegacy(musicItem) {
    const result = (
      await http({
        url: `http://c.y.qq.com/lyric/fcgi-bin/fcg_query_lyric_new.fcg?songmid=${
          musicItem.songmid
        }&pcachetime=${new Date().getTime()}&g_tk=5381&loginUin=0&hostUin=0&inCharset=utf8&outCharset=utf-8&notice=0&platform=yqq&needNewCode=0`,
        headers: { Referer: "https://y.qq.com", Cookie: "uin=" },
        method: "get",
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      })
    ).data;
    const res = JSON.parse(
      result.replace(/callback\(|MusicJsonCallback\(|jsonCallback\(|\)$/g, ""),
    );
    let translation;
    if (res.trans) {
      translation = sdk.text.decodeHtml(sdk.bytes.decode(sdk.bytes.encode(res.trans, "base64")));
    }
    return {
      rawLrc: normalizeColonTimeTag(
        sdk.text.decodeHtml(sdk.bytes.decode(sdk.bytes.encode(res.lyric, "base64"))),
      ),
      translation: normalizeColonTimeTag(translation),
    };
  }

  // 上游单次最多稳定返回 999 首，专辑需要按 begin 继续取全
  const ALBUM_PAGE_SIZE = 999;
  // 异常保护：超过该数量视为上游返回异常，报错而不是交付被截断的专辑
  const ALBUM_MAX_SONGS = 100000;

  async function getAlbumSongPage(albumItem, begin, num) {
    const url = changeUrlQuery(
      {
        data: JSON.stringify({
          comm: { ...TRACK_QUALITY_COMM },
          albumSonglist: {
            method: "GetAlbumSongList",
            param: {
              albumMid: albumItem.albumMID,
              albumID: 0,
              begin: begin,
              num: num,
              order: 2,
            },
            module: "music.musichallAlbum.AlbumSongList",
          },
        }),
      },
      "https://u.y.qq.com/cgi-bin/musicu.fcg?g_tk=5381&format=json&inCharset=utf8&outCharset=utf-8",
    );
    const res = (
      await http({
        url: url,
        headers: headers,
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      })
    ).data;

    const data = res?.albumSonglist?.data;
    const code = res?.albumSonglist?.code;
    if (!data || !Array.isArray(data.songList) || (code != null && code !== 0)) {
      throw new Error("[QQ音乐] 获取专辑歌曲失败，请稍后重试");
    }
    return data;
  }

  async function getAlbumInfo(albumItem) {
    const songList = [];
    const pageSignatures = new Set();
    let total = null;

    for (let begin = 0; ; begin += ALBUM_PAGE_SIZE) {
      if (begin >= ALBUM_MAX_SONGS) {
        throw new Error("[QQ音乐] 专辑分页超出合理范围，请重试");
      }
      const page = await getAlbumSongPage(albumItem, begin, ALBUM_PAGE_SIZE);
      const reported = Number(page.totalNum ?? page.songNum);
      if (Number.isFinite(reported) && reported > 0) {
        total = Math.max(total || 0, reported);
      }
      const entries = page.songList;
      const signature = JSON.stringify(
        entries.map((item) => item?.songInfo?.id ?? item?.songInfo?.mid),
      );
      if (entries.length && pageSignatures.has(signature)) {
        throw new Error("[QQ音乐] 专辑接口重复返回同一页，请重试");
      }
      pageSignatures.add(signature);
      // 总数已知时，空页意味着上游提前结束，不能当作完整专辑交付
      if (!entries.length && total !== null && begin < total) {
        throw new Error("[QQ音乐] 专辑分页提前结束，请重试");
      }
      for (const entry of entries) {
        const song = entry?.songInfo;
        if (!song || song.id == null) continue;
        if (!Array.isArray(song.singer)) song.singer = [];
        songList.push(song);
      }
      // 上限固定、顺序固定的专辑列表：按总数判断结束，短页不代表取完
      if (total !== null ? begin + ALBUM_PAGE_SIZE >= total : entries.length < ALBUM_PAGE_SIZE)
        break;
    }

    // ct 19 的专辑接口已直接下发完整 file（128k/320k/flac/hires/master/atmos…），
    // 与 CgiGetTrackInfo 逐字段一致，因此无需再额外请求批量音质。
    return {
      musicList: songList.map((song) => formatMusicItem(song)),
    };
  }

  // Song and album totals have separate meanings; never reuse a generic worksNum.
  function artistWorksItem(artist, type, ...totals) {
    const item = { ...artist };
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

  async function getArtistSongs(artistItem, page) {
    // 改用 musichall.song_list_server/GetSingerSongList：
    // 旧接口 music.web_singer_info_svr/get_singer_detail_info 即使 ct:19 也不下发
    // size_new（master/atmos/atmos_plus/vinyl），file 只到 flac/hires；
    // GetSingerSongList 在 ct:19 下返回完整 file（size_new + size_hires），与批量接口一致。
    const url = changeUrlQuery(
      {
        data: JSON.stringify({
          comm: { ...TRACK_QUALITY_COMM },
          singerSongList: {
            method: "GetSingerSongList",
            param: {
              order: 1,
              singerMid: artistItem.singerMID,
              begin: (page - 1) * pageSize,
              num: pageSize,
            },
            module: "musichall.song_list_server",
          },
        }),
      },
      "http://u.y.qq.com/cgi-bin/musicu.fcg",
    );
    const res = (
      await http({
        url: url,
        method: "get",
        headers: headers,
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      })
    ).data;

    const songList = (res.singerSongList.data.songList || []).map((item) => item.songInfo);

    return {
      isEnd: res.singerSongList.data.totalNum <= page * pageSize,
      artistItem: artistWorksItem(artistItem, "music", res.singerSongList.data.totalNum),
      data: songList.map((song) => formatMusicItem(song)),
    };
  }

  async function getArtistAlbums(artistItem, page) {
    const url = changeUrlQuery(
      {
        data: JSON.stringify({
          comm: {
            ct: 24,
            cv: 0,
          },
          singerAlbum: {
            method: "get_singer_album",
            param: {
              singermid: artistItem.singerMID,
              order: "time",
              begin: (page - 1) * pageSize,
              num: pageSize / 1,
              exstatus: 1,
            },
            module: "music.web_singer_info_svr",
          },
        }),
      },
      "http://u.y.qq.com/cgi-bin/musicu.fcg",
    );
    const res = (
      await http({
        url,
        method: "get",
        headers: headers,
        xsrfCookieName: "XSRF-TOKEN",
        withCredentials: true,
      })
    ).data;
    return {
      isEnd: res.singerAlbum.data.total <= page * pageSize,
      artistItem: artistWorksItem(artistItem, "album", res.singerAlbum.data.total),
      data: res.singerAlbum.data.list.map(formatAlbumItem),
    };
  }

  async function getArtistWorks(artistItem, page, type) {
    if (type === "music") {
      return getArtistSongs(artistItem, page);
    }
    if (type === "album") {
      return getArtistAlbums(artistItem, page);
    }
  }
  // 非标准时间戳格式修正 [mm:ss:cc] -> [mm:ss.ccc]

  async function importMusicSheet(urlLike) {
    let id;

    // 匹配 i.y.qq.com/n2/m/share/details/taoge.html?...id=数字
    if (!id) {
      id = (urlLike.match(
        /https?:\/\/i\.y\.qq\.com\/n2\/m\/share\/details\/taoge\.html\?.*id=([0-9]+)/,
      ) || [])[1];
    }

    // 匹配 i2.y.qq.com/n3/other/pages/details/playlist.html?...&id=数字
    if (!id) {
      id = (urlLike.match(
        /https?:\/\/i\d*\.y\.qq\.com\/n\d+\/.*\/playlist\.html\?.*[?&]id=([0-9]+)/,
      ) || [])[1];
    }

    // 匹配 y.qq.com/n/ryqq/playlist/数字
    if (!id) {
      id = (urlLike.match(/https?:\/\/y\.qq\.com\/n\/ryqq\/playlist\/([0-9]+)/) || [])[1];
    }

    // 匹配纯数字
    if (!id) {
      id = (urlLike.match(/^(\d+)$/) || [])[1];
    }

    if (!id) {
      sdk.log.error("[QQ音乐] 无法从 URL 中提取歌单 ID:", urlLike);
      return;
    }

    const pageSize = 500;
    const musicList = [];
    const seen = new Set();
    const pageSignatures = new Set();
    let sheetData = null;
    let total = null;
    for (let begin = 0; ; begin += pageSize) {
      // A runaway/changing provider must fail rather than report a partial import.
      if (begin >= 1000000) throw new Error("[QQ音乐] 歌单分页超出合理范围，请重试");
      const page = await getQQPlaylistPage(id, begin, pageSize);
      sheetData = sheetData || page.dirinfo;
      const reported = Number(page.dirinfo.songnum ?? page.dirinfo.song_num);
      if (Number.isFinite(reported) && reported > 0) total = Math.max(total || 0, reported);
      const songs = page.songlist;
      const signature = JSON.stringify(songs.map((song) => song.id ?? song.mid));
      if (songs.length && pageSignatures.has(signature)) {
        throw new Error("[QQ音乐] 歌单接口重复返回同一页，请重试");
      }
      pageSignatures.add(signature);
      if (!songs.length && total !== null && begin < total) {
        throw new Error("[QQ音乐] 歌单分页提前结束，请重试");
      }
      for (const song of songs) {
        const item = formatMusicItem(song);
        if (item.id == null || seen.has(String(item.id))) continue;
        seen.add(String(item.id));
        musicList.push(item);
      }
      // QQ offsets count source slots, including entries omitted by the API.
      // A short page is NOT the end while dirinfo still advertises more slots.
      if (total !== null ? begin + pageSize >= total : songs.length < pageSize) break;
    }
    return buildQQImportedSheet(id, sheetData, musicList, total);
  }

  async function getQQPlaylistPage(id, begin, count) {
    const result = (
      await http({
        url: "https://u.y.qq.com/cgi-bin/musicu.fcg",
        method: "POST",
        data: {
          loginUin: 0,
          comm: { ...TRACK_QUALITY_COMM, uin: 0 },
          req: {
            module: "music.srfDissInfo.aiDissInfo",
            method: "uniform_get_Dissinfo",
            param: {
              disstid: Number(id),
              userinfo: 1,
              tag: 1,
              orderlist: 1,
              song_begin: begin,
              song_num: count,
              onlysonglist: 0,
              enc_host_uin: "",
            },
          },
        },
        headers: {
          Referer: "https://y.qq.com/",
          Origin: "https://y.qq.com",
          "User-Agent": headers["user-agent"],
          "Content-Type": "application/json;charset=UTF-8",
        },
        timeout: 20000,
      })
    ).data;
    const page = result?.req?.data;
    if (
      result?.code !== 0 ||
      result?.req?.code !== 0 ||
      page?.code !== 0 ||
      !page.dirinfo ||
      !Array.isArray(page.songlist)
    ) {
      throw new Error("[QQ音乐] 获取歌单分页失败，请检查链接或稍后重试");
    }
    return page;
  }

  function buildQQImportedSheet(id, sheetData, musicList, total) {
    return {
      id: String(sheetData.disstid || sheetData.id || id),
      title: sdk.text.decodeHtml(sheetData.dissname || sheetData.dirname || sheetData.title || ""),
      artwork: sheetData.logo || sheetData.logo1 || sheetData.picurl || sheetData.picurl2,
      artist:
        sheetData.nickname ||
        sheetData.nick ||
        sheetData.host_nick ||
        sheetData.creator?.nick ||
        "",
      description: sdk.text.decodeHtml(sheetData.desc || sheetData.desc2 || ""),
      worksNum: total ?? (Number(sheetData.songnum || sheetData.song_num) || musicList.length),
      playCount: Number(sheetData.visitnum || sheetData.listennum) || 0,
      createAt: Number(sheetData.ctime) > 0 ? Number(sheetData.ctime) * 1000 : undefined,
      musicList,
    };
  }

  // Playlist metadata is independent of the number of tracks loaded on this page.
  // Ignore absent/invalid counts; zero is a valid total for an empty playlist.
  function playlistSheetItem(sheet, ...totals) {
    const item = { ...sheet };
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

  async function getMusicSheetInfo(sheet, page = 1) {
    const size = 100;
    const begin = (Math.max(1, Number(page) || 1) - 1) * size;
    const result = await getQQPlaylistPage(sheet.id, begin, size);
    const musicList = result.songlist.map((song) => formatMusicItem(song));
    const total = playlistSheetItem({}, result.dirinfo.songnum, result.dirinfo.song_num).worksNum;
    const knownTotal = total != null;
    return {
      isEnd: knownTotal ? begin + size >= total : musicList.length < size,
      sheetItem: playlistSheetItem(
        {
          ...sheet,
          ...buildQQImportedSheet(sheet.id, result.dirinfo, [], knownTotal ? total : null),
          // An omitted upstream total must not become zero from an empty metadata list.
          worksNum: knownTotal ? total : sheet.worksNum,
        },
        knownTotal ? total : undefined,
      ),
      musicList,
    };
  }

  async function getRecommendSheetTags() {
    const res = (
      await httpGet(
        "https://c.y.qq.com/splcloud/fcgi-bin/fcg_get_diss_tag_conf.fcg?format=json&inCharset=utf8&outCharset=utf-8",
        {
          headers: {
            referer: "https://y.qq.com/",
          },
        },
      )
    ).data.data.categories;
    const data = res.slice(1).map((_) => ({
      title: sdk.text.decodeHtml(_.categoryGroupName || ""),
      data: _.items.map((tag) => ({
        id: tag.categoryId,
        title: sdk.text.decodeHtml(tag.categoryName || ""),
      })),
    }));
    const pinned = [];
    for (let d of data) {
      if (d.data.length) {
        pinned.push(d.data[0]);
      }
    }
    return {
      pinned,
      data,
    };
  }

  async function getRecommendSheetsByTag(tag, page) {
    const pageSize = 20;
    const rawRes = (
      await httpGet("https://c.y.qq.com/splcloud/fcgi-bin/fcg_get_diss_by_tag.fcg", {
        headers: {
          referer: "https://y.qq.com/",
        },
        params: {
          inCharset: "utf8",
          outCharset: "utf-8",
          sortId: 5,
          categoryId: (tag === null || tag === void 0 ? void 0 : tag.id) || "10000000",
          sin: pageSize * (page - 1),
          ein: page * pageSize - 1,
        },
      })
    ).data;
    const res = JSON.parse(
      rawRes.replace(/callback\(|MusicJsonCallback\(|jsonCallback\(|\)$/g, ""),
    ).data;
    const isEnd = res.sum <= page * pageSize;
    const data = res.list.map((item) => {
      var _a, _b;
      return {
        id: item.dissid,
        createTime: item.createTime,
        title: item.dissname,
        artwork: item.imgurl,
        description: item.introduction,
        playCount: item.listennum,
        artist:
          (_b = (_a = item.creator) === null || _a === void 0 ? void 0 : _a.name) !== null &&
          _b !== void 0
            ? _b
            : "",
      };
    });
    return {
      isEnd,
      data,
    };
  }

  async function getTopLists() {
    const list = await http({
      url: "https://u.y.qq.com/cgi-bin/musicu.fcg?_=1577086820633&data=%7B%22comm%22%3A%7B%22g_tk%22%3A5381%2C%22uin%22%3A123456%2C%22format%22%3A%22json%22%2C%22inCharset%22%3A%22utf-8%22%2C%22outCharset%22%3A%22utf-8%22%2C%22notice%22%3A0%2C%22platform%22%3A%22h5%22%2C%22needNewCode%22%3A1%2C%22ct%22%3A23%2C%22cv%22%3A0%7D%2C%22topList%22%3A%7B%22module%22%3A%22musicToplist.ToplistInfoServer%22%2C%22method%22%3A%22GetAll%22%2C%22param%22%3A%7B%7D%7D%7D",
      method: "get",
      headers: {
        Cookie: "uin=",
      },
      xsrfCookieName: "XSRF-TOKEN",
      withCredentials: true,
    });
    return list.data.topList.data.group.map((e) => ({
      title: e.groupName,
      data: e.toplist.map((_) => ({
        id: _.topId,
        description: _.intro,
        title: _.title,
        period: _.period,
        coverImg: _.headPicUrl || _.frontPicUrl,
      })),
    }));
  }

  async function getTopListDetail(topListItem) {
    var _a;
    const res = await http({
      url: `https://u.y.qq.com/cgi-bin/musicu.fcg?g_tk=5381&data=%7B%22detail%22%3A%7B%22module%22%3A%22musicToplist.ToplistInfoServer%22%2C%22method%22%3A%22GetDetail%22%2C%22param%22%3A%7B%22topId%22%3A${
        topListItem.id
      }%2C%22offset%22%3A0%2C%22num%22%3A100%2C%22period%22%3A%22${
        (_a = topListItem.period) !== null && _a !== void 0 ? _a : ""
      }%22%7D%7D%2C%22comm%22%3A%7B%22ct%22%3A19%2C%22cv%22%3A1859%7D%7D`,
      method: "get",
      headers: {
        Cookie: "uin=",
      },
      xsrfCookieName: "XSRF-TOKEN",
      withCredentials: true,
    });

    const songList = res.data.detail.data.songInfoList;

    return { ...topListItem, musicList: songList.map((song) => formatMusicItem(song)) };
  }

  async function getMusicComments(musicItem, page = 1, request = {}) {
    if (typeof request === "string") request = { sort: request };
    const sort = commentSort(request.sort);
    const root = commentRoot(musicItem, request.replyContext);
    const pageSize = 20;
    const state = pageState(request.cursor);
    const finish = result => result;

    const songId = await getMusicInfoForComment(musicItem);
    if (!songId || typeof songId !== "number") throw new Error("Provider comment song identity is unavailable");
    const param = root ? { RootCmId: root, LastCommentSeqNo: state.commentSeq || "", LastRankScore: state.rankScore || "", RankType: sort === "hot" ? 1 : 0, PageSize: pageSize, PageNum: page - 1, PicEnable: 1 }
      : { BizType: 1, BizId: String(songId), LastCommentSeqNo: state.commentSeq || "", PageSize: pageSize, PageNum: page - 1, PicEnable: 1,
        ...(sort === "hot" ? { HotType: 1, WithAirborne: 0 } : { HashTagID: "", SelfSeeEnable: 1, AudioEnable: 1, WithHot: 0 }) };
    const res = await httpPost("https://u.y.qq.com/cgi-bin/musicu.fcg", {
      comm: { cv: 4747474, ct: 24, format: "json", inCharset: "utf-8", outCharset: "utf-8", platform: "yqq.json", needNewCode: 1, uin: 0 },
      req: { module: "music.globalComment.CommentRead", method: root ? "GetReplyCommentList" : sort === "hot" ? "GetHotCommentList" : "GetNewCommentList", param },
    }, { headers: { referer: "https://y.qq.com/", origin: "https://y.qq.com", "Content-Type": "application/json; charset=utf-8" } });
    if (res.data?.code !== 0 || res.data.req?.code !== 0) throw new Error("Provider comments request failed");
    const data = res.data.req.data?.CommentList;
    if (!Array.isArray(data?.Comments)) throw new Error("Provider returned malformed comments");
    function format(item, main = false) {
      const result = { id: String(item.CmId), nickName: item.Nick || "", avatar: item.Avatar,
        comment: item.Content || "", images: qqCommentImages(item), like: item.PraiseNum || 0, createAt: Number(item.PubTime) > 0 ? Number(item.PubTime) * 1000 : null,
        replies: (item.SubComments || []).map(value => format(value)) };
      if (Array.isArray(item.RepliedComments) && item.RepliedComments.length) result.quote = format(item.RepliedComments[0]);
      return main ? commentMeta(result, musicItem, item.ReplyCnt ?? item.SubCommentCount) : result;
    }
    const total = commentCount(data.Total);
    const last = data.Comments[data.Comments.length - 1];
    const isEnd = data.HasMore === false || data.HasMore === 0 ? true : data.HasMore === true || data.HasMore === 1 ? false : data.Comments.length < pageSize || (total != null && page * pageSize >= total);
    const commentSeq = String(last?.SeqNo ?? "");
    if (!isEnd && (!commentSeq || commentSeq === String(state.commentSeq || ""))) throw new Error("Provider comment cursor did not advance");
    return finish({ data: data.Comments.map(item => format(item, !root)), total, isEnd,
      nextState: { commentSeq, rankScore: String(last?.RankScore ?? "") } });

  }

  function getMusicDetailPageUrl(musicItem) {
    const songmid = musicItem.songmid || musicItem.mid;
    return songmid ? `https://y.qq.com/n/yqq/song/${songmid}.html` : "";
  }

  async function getHotSearch() {
    const response = await httpPost(
      "https://u.y.qq.com/cgi-bin/musicu.fcg",
      {
        comm: {
          ct: "19",
          cv: "1803",
          uin: "0",
          guid: "0",
          patch: "118",
          tmeAppID: "qqmusic",
          tmeLoginType: 0,
        },
        hotkey: {
          module: "tencent_musicsoso_hotkey.HotkeyService",
          method: "GetHotkeyForQQMusicPC",
          param: { search_id: "", uin: 0 },
        },
      },
      { headers: { Referer: "https://y.qq.com/portal/player.html" }, timeout: 10000 },
    );
    const body = response.data;
    const list = body?.hotkey?.data?.vec_hotkey;
    if (
      body?.code !== 0 ||
      (body.hotkey?.code != null && body.hotkey.code !== 0) ||
      !Array.isArray(list)
    ) {
      throw new Error("QQ音乐热搜加载失败，请稍后重试");
    }
    return [
      ...new Set(
        list
          .map((item) => item?.query)
          .filter((word) => typeof word === "string" && word.trim())
          .map((word) => word.trim()),
      ),
    ].slice(0, 30);
  }

  function dailyConnectUrl() { return dailyServerUrl("/connect", sdk.settings || {}); }
  function dailyApiUrl() { return dailyServerUrl("/api/qq/recommendations/daily", sdk.settings || {}); }

  // User credentials are independent of the subscription's playback API key.
  async function loadDailyRecommendations() {
    const variables = true ? sdk.settings || {} : {};
    const key = String(variables.qq_user_id || "").trim();
    if (!key) return { state: "unconfigured", connectUrl: dailyConnectUrl() };
    if (!/^[A-Za-z0-9_-]{1,128}$/.test(key))
      return { state: "login_required", connectUrl: dailyConnectUrl() };
    let body;
    try {
      const response = await httpGet(dailyApiUrl(), {
        headers: { "X-User-Id": key },
        timeout: 40000,
      });
      body = response.data;
    } catch (error) {
      body = error && error.response && error.response.data;
      if (!body || typeof body !== "object")
        return { state: "error", connectUrl: dailyConnectUrl() };
    }
    if (body?.code !== 0) {
      const state = [1001, 1005].includes(body?.code)
        ? "login_required"
        : body?.code === 1003
          ? "blocked"
          : body?.code === 2002
            ? "updating"
            : "error";
      return { state, connectUrl: dailyConnectUrl() };
    }
    const data = body.data;
    const today = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
    if (data?.date !== today) return { state: "updating", connectUrl: dailyConnectUrl() };
    if (
      !/^\d{1,20}$/.test(String(data?.tid || "")) ||
      !Number.isFinite(data.refresh_at) ||
      data.refresh_at <= Date.now()
    ) {
      return { state: "error", connectUrl: dailyConnectUrl() };
    }
    const { sheetItem } = await getMusicSheetInfo({ id: String(data.tid) }, 1);
    return { state: "ready", date: data.date, refreshAt: data.refresh_at, sheetItem };
  }

  // Shared discovery contract: platform rules, destinations and refresh times are plugin-owned.
  async function getDailyRecommendations() {
    return {
      title: "每日三十首",
      accountName: "QQ 音乐",
      connectUrl: dailyConnectUrl(),
      ...(await loadDailyRecommendations()),
    };
  }

  async function search(query, page, type) {
    if (type === "music") {
      return await searchMusic(query, page);
    }
    if (type === "album") {
      return await searchAlbum(query, page);
    }
    if (type === "artist") {
      return await searchArtist(query, page);
    }
    if (type === "sheet") {
      return await searchMusicSheet(query, page);
    }
    if (type === "lyric") {
      return await searchLyric(query, page);
    }
  }
  async function getMediaSource(musicItem, quality) {
    if (typeof requestMusicUrl !== "function") {
      throw Object.assign(new Error("Configure a music URL source"), {
        code: "authentication_required",
      });
    }
    if (
      musicItem.qualities &&
      Object.keys(musicItem.qualities).length &&
      !musicItem.qualities[quality]
    ) {
      throw new Error(`该歌曲不支持 ${quality} 音质`);
    }
    const result = await requestMusicUrl(musicItem, quality, sdk);
    return typeof result === "string" ? { url: result, quality } : result;
  }
  let activeImport = null;
  function importedSnapshot(entity) {
    if (!entity._bakaImportToken) return null;
    if (
      !activeImport ||
      activeImport.token !== entity._bakaImportToken ||
      activeImport.entity.id !== entity.id ||
      activeImport.expiresAt <= Date.now()
    ) {
      activeImport = null;
      throw Object.assign(new Error("Imported collection expired; import its share link again"), {
        code: "temporary_unavailable",
      });
    }
    return activeImport;
  }
  async function importCollection(url) {
    const imported = await importMusicSheet(url);
    if (!imported || !Array.isArray(imported.musicList) || imported.id == null) {
      throw Object.assign(new Error("The share link did not return a valid collection"), {
        code: "track_unavailable",
      });
    }
    if (imported.musicList.length > 100000) {
      throw Object.assign(new Error("Imported collection exceeds the 100000-track limit"), {
        code: "temporary_unavailable",
      });
    }
    const token = sdk.crypto.randomBytes(16);
    const entity = { ...imported, type: imported.type || "sheet", _bakaImportToken: token };
    delete entity.musicList;
    activeImport = {
      token,
      entity,
      items: imported.musicList,
      expiresAt: Date.now() + 10 * 60 * 1000,
    };
    return entity;
  }

  async function personalPage(r, entity) {
    const key = String(sdk.settings?.qq_user_id || "").trim();
    const site = path => dailyServerUrl(path, sdk.settings || {});
    if (!key) {
      if (entity) throw new Error("请先连接账号");
      return {state:"unconfigured",connectUrl:site("/connect"),items:[],nextCursor:null};
    }
    const scope = sdk.crypto.hash("sha256",sdk.bytes.encode(site("/") + key,"utf8")).slice(0,24);
    const prefix = "library-" + scope + "-";
    const ref = entity ? String(entity.id).slice(prefix.length) : "";
    if (entity && (!String(entity.id).startsWith(prefix) || !/^[A-Za-z0-9_-]{1,128}$/.test(ref))) throw new Error("账号已切换，请刷新歌单");
    const size = Math.min(r.limit || 30,100);
    const binding = prefix + ref + ":" + size + ":";
    const page = r.cursor == null ? 1 : Number(String(r.cursor).slice(binding.length));
    if (r.cursor != null && (!String(r.cursor).startsWith(binding) || !Number.isSafeInteger(page) || page < 2 || page > 10000)) throw new Error("Invalid cursor");
    const offset = (page - 1) * size;
    async function playlistSongs(songs) {
      const ids = [...new Set(songs.map(x => Number(x.id || x.songid)).filter(id => Number.isSafeInteger(id) && id > 0))];
      if (!ids.length) return [];
      const details = new Map();
      try {
        const response = await httpPost("https://u.y.qq.com/cgi-bin/musicu.fcg", {
          comm: {...TRACK_QUALITY_COMM, uin: 0},
          req: {module:"music.trackInfo.UniformRuleCtrl", method:"CgiGetTrackInfo",
            param:{types:ids.map(() => 1), ids, ctx:0}},
        }, {headers, timeout:20000});
        for (const track of response.data?.req?.data?.tracks || []) {
          if (track?.id && track.mid) details.set(Number(track.id), track);
        }
      } catch (_) { /* Legacy and public rows can already contain metadata. */ }
      const result = [];
      for (const song of songs) {
        const track = details.get(Number(song.id || song.songid)) || song;
        if (!(track.mid || track.songmid) || !(track.title || track.name || track.songname)) continue;
        result.push(formatMusicItem({...track, title:track.title || track.name || track.songname,
          singer:track.singer || [], albumname:track.album?.title || track.album?.name || track.albumname}));
      }
      if (!result.length) throw new Error("歌曲详情加载失败，请重试");
      return result;
    }
    async function read(path) {
      const url = site(path);
      if (!url.startsWith("https://")) throw new Error("连接需要 HTTPS");
      const response = await sdk.http.request({method:"GET",url,headers:{"X-User-Id":key,...(path.startsWith("/api/list?") ? {Accept:"application/vnd.lyramesh.track-ids+json"} : {})},responseType:"json",timeoutMs:25000});
      if (response.status !== 200 || response.body?.code !== 0) throw new Error("歌单加载失败，请检查连接后重试");
      return response.body.data;
    }
    const sheet = (id,title,artwork,count) => ({type:"sheet",id:prefix + id,title:String(title || "未命名歌单"),
      artwork:artwork || "", ...(count != null ? {worksNum:Number(count)} : {})});
    let rows, total, more;
    if (!entity) {
      const data = await read("/api/playlists");
      rows = data.playlists.filter(x => x.dir_id === 201 || (x.tid > 0 && x.dir_id > 0));
      if (!rows.some(x => x.dir_id === 201)) rows.unshift({dir_id:201,tid:0,name:"我喜欢"});
      rows = rows.map(x => {
        const mode = x.dir_id === 201 || Number(x.dir_show) === 2 ? "self" : "public";
        return sheet(mode + "_" + x.dir_id + "_" + x.tid, x.name, x.cover, x.song_num);
      });
      total = rows.length;
      rows = rows.slice(offset, offset + size);
    } else {
      const match = /^(?:(self|public)_)?([0-9]+)_([0-9]+)$/.exec(ref);
      if (!match) throw new Error("Invalid playlist");
      const [, mode, dir, tid] = match;
      // Older account sheets have no visibility marker. Keep their authenticated path.
      if (mode === "public" && dir !== "201" && tid !== "0") {
        const data = await getQQPlaylistPage(tid, offset, size);
        total = Number(data.dirinfo.songnum ?? data.totalCnt ?? entity.worksNum);
        rows = await playlistSongs(data.songlist);
      } else {
        const data = await read("/api/list?page=" + page + "&size=" + size + "&dir_id=" + dir + "&tid=" + tid);
        // The service counts source positions, including duplicate or unavailable
        // songs. Only the host knows the final number of distinct playable rows.
        const sourceTotal = Number(data.total);
        if (data.total == null || !Number.isSafeInteger(sourceTotal) || sourceTotal < 0)
          throw new Error("Invalid playlist page");
        rows = await playlistSongs(Array.isArray(data.ids) ? data.ids.map(id => ({id})) : data.list.map(x => x.songInfo));
        if ((!rows.length && (sourceTotal || offset)) || offset + rows.length > sourceTotal)
          throw new Error("歌单已更新，请刷新");
        more = offset + size < sourceTotal;
      }
    }
    if (!Array.isArray(rows) || (total != null && (!Number.isSafeInteger(total) || total < 0))) throw new Error("Invalid playlist page");
    const items = entity ? rows.map(x => ({...x,type:"music"})) : rows;
    if (more == null) more = offset + size < total;
    if (!items.length && more) throw new Error("歌单已更新，请刷新");
    return {items, nextCursor:more ? binding + (page + 1) : null, state:"ready", ...(total == null ? {} : {total})};
  }

  return {
    search,
    entity: (entity) => entityKind(entity) === "artist" ? entity : getMusicInfo(entity),
    collection: async (entity) => {
      const snapshot = importedSnapshot(entity);
      if (snapshot) return snapshot.entity;
      if (entityKind(entity) === "artist") return entity;
      const result = await (entityKind(entity) === "chart"
        ? getTopListDetail(entity, 1)
        : entityKind(entity) === "album"
          ? getAlbumInfo(entity)
          : getMusicSheetInfo(entity, 1));
      const metadata = result.albumItem || result.sheetItem || result;
      const { musicList, data, isEnd, ...details } = metadata;
      return { ...entity, ...details };
    },
    members: (entity, page, kind) => {
      const snapshot = importedSnapshot(entity);
      if (snapshot)
        return {
          isEnd: true,
          musicList: snapshot.items,
          sheetItem: snapshot.entity,
          total: snapshot.items.length,
        };
      return entityKind(entity) === "artist"
        ? getArtistWorks(entity, page, kind)
        : entityKind(entity) === "chart"
          ? getTopListDetail(entity, page)
          : entityKind(entity) === "album"
            ? getAlbumInfo(entity, page)
            : getMusicSheetInfo(entity, page);
    },
    charts: getTopLists,
    tags: getRecommendSheetTags,
    playlists: getRecommendSheetsByTag,
    hotSearch: getHotSearch,
    personalPage,
    daily: getDailyRecommendations,

    resolve: getMediaSource,
    video: getMvSource,
    lyric: getLyric,
    comments: getMusicComments,
    importSheet: importCollection,
    share: getMusicDetailPageUrl,
  };
}

const handlers = {
  search: async (request, sdk) =>
    pageResult(
      await operations(sdk).search(request.query, pageNumber(request.cursor), request.kind),
      request,
    ),
  entities: { get: async ({ entity }, sdk) => operations(sdk).entity(entity) },
  collections: {
    get: async ({ entity }, sdk) => operations(sdk).collection(entity),
    members: async (request, sdk) =>
      pageResult(
        await operations(sdk).members(request.entity, pageNumber(request.cursor), request.kind),
        request,
      ),
  },
  discovery: {
    charts: async (request, sdk) => sliceResult(await operations(sdk).charts(), request),
    playlistTags: async (request, sdk) => tagResult(await operations(sdk).tags(), request),
    playlists: async (request, sdk) =>
      pageResult(await operations(sdk).playlists(request.tag, pageNumber(request.cursor)), request),
    hotSearch: async (request, sdk) => sliceResult(await operations(sdk).hotSearch(), request),
    daily: async (request, sdk) => dailyResult(await operations(sdk).daily(), request),
  },
  media: {
    prepare: async ({ entity, quality }) => ({
      protocol: "lx",
      source: "tx",
      musicInfo: {
        ...entity,
        songmid: entity.songmid || entity.hash || entity.copyrightId || entity.id,
      },
      quality,
    }),
    resolve: async ({ entity, quality }, sdk) =>
      operations(sdk).resolve(entity, quality || manifest.supportedQualities[0]),
    video: async ({ entity, quality }, sdk) => operations(sdk).video(entity, quality || "1080p"),
  },
  lyrics: { get: async ({ entity }, sdk) => operations(sdk).lyric(entity) },
  comments: {
    list: async (request, sdk) =>
      commentPageResult(
        await operations(sdk).comments(request.entity, pageNumber(request.cursor), request),
        request,
      ),
  },
  links: {
    resolve: async ({ url }, sdk) => operations(sdk).importSheet(url),
    share: async ({ entity }, sdk) => operations(sdk).share(entity),
  },
};
// Bind every public page cursor to its catalog/account request. Only digests and
// bounded paging state cross the boundary; credentials and entity metadata do not.
function bindPageHandlers() {
  function stable(value) {
    if (Array.isArray(value)) return value.map(stable);
    if (value && typeof value === "object") {
      const result = {};
      for (const key of Object.keys(value).sort()) result[key] = stable(value[key]);
      return result;
    }
    return value;
  }
  for (const capability of manifest.capabilities) {
    if (
      capability !== "search" &&
      capability !== "collections.members" &&
      capability !== "comments.list" &&
      !capability.startsWith("discovery.")
    )
      continue;
    const keys = capability.split(".");
    const key = keys.pop();
    const group = keys.reduce((value, name) => value[name], handlers);
    const handler = group[key];
    group[key] = async (request, sdk) => {
      const entity = request.entity;
      const context = {
        provider: manifest.id,
        version: manifest.version,
        source: manifest.srcUrl,
        capability,
        entity: entity
          ? { id: entity.id, type: entityKind(entity), token: entity._bakaImportToken }
          : null,
        query: request.query,
        kind: request.kind,
        tag:
          request.tag && typeof request.tag === "object" && request.tag.id != null
            ? { id: request.tag.id, digest: request.tag.digest }
            : request.tag,
        sort: capability === "comments.list" ? commentSort(request.sort) : request.sort,
        commentLimit: capability === "comments.list" ? pageLimit(request) : undefined,
        replyContext: capability === "comments.list" ? request.replyContext : undefined,
        context: request.context,
        revision: request.revision,
        sourceRevision: request.sourceRevision,
        accountRevision: request.accountRevision,
        account: sdk.settings || {},
        day: capability === "discovery.daily" ? new Date().toISOString().slice(0, 10) : null,
      };
      const binding = sdk.crypto.hash("sha256", sdk.bytes.encode(JSON.stringify(stable(context))));
      let cursor = null;
      if (request.cursor != null) {
        let value;
        try {
          if (
            typeof request.cursor !== "string" ||
            request.cursor.length > 2048 ||
            !request.cursor.startsWith("v2c:")
          )
            throw new Error();
          value = JSON.parse(request.cursor.slice(4));
          if (!value || value.binding !== binding || typeof value.cursor !== "string")
            throw new Error();
          pageState(value.cursor);
        } catch (_) {
          throw new Error("Provider cursor does not match this request or account");
        }
        cursor = value.cursor;
      }
      const page = qqArtworkResult(await handler({ ...request, cursor }, sdk));
      if (page.nextCursor != null) {
        page.nextCursor = "v2c:" + JSON.stringify({ binding, cursor: page.nextCursor });
      }
      return page;
    };
  }
}
bindPageHandlers();
for (const [group, key] of [["entities", "get"], ["collections", "get"], ["links", "resolve"]]) {
  const handler = handlers[group][key];
  handlers[group][key] = async (request, sdk) => qqArtworkResult(await handler(request, sdk), group !== "links");
}
module.exports = { manifest, handlers };

// Account sheets use an opaque, settings-bound identity. Public collections keep their own protocol.
{
  const api = handlers;
  api.library = { playlists: (r, sdk) => operations(sdk).personalPage(r) };
  const { get, members } = api.collections;
  const personal = r => /^library-[a-f0-9]{24}-/.test(String(r.entity?.id || ""));
  api.collections.get = (r, sdk) => personal(r) ? Promise.resolve(r.entity) : get(r, sdk);
  api.collections.members = (r, sdk) => personal(r) ? operations(sdk).personalPage(r, r.entity) : members(r, sdk);
}
