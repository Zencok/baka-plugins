// @baka-provider 2
// {{REQUEST_HANDLER}}

"use strict";

function dailyServerUrl(path, variables) {
  const selected = String(variables.daily_server || "").trim().replace(/^https:\/\//i, "").replace(/\/+$/, "").toLowerCase();
  const allowed = ["ms.xianyumusic.cn", "mc.vsaa.cn", "qm.xww.ccwu.cc"];
  return "https://" + (allowed.includes(selected) ? selected : allowed[0]) + path;
}

// Public BakaMusic protocols, statically migrated to the QuickJS V2 SDK.
const manifest = {
  apiVersion: 2,
  kind: "provider",
  sourceId: "kw.v1",
  id: "cc.baka.kw",
  name: "酷我音乐",
  version: "1.1.7",
  srcUrl: typeof UPDATE_URL === "string" ? UPDATE_URL : "",
  author: "BakaMusic",
  cacheControl: "no-cache",
  supportedSearchType: ["music", "album", "sheet", "artist", "lyric"],
  supportedQualities: ["128k", "320k", "flac"],
  supportedVideoQualities: ["240p", "360p", "480p", "720p", "1080p"],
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
    "recognition.identify",
  ],
  userVariables: [
    {
      key: "kw_user_id",
      name: "酷我连接码",
      hint: "连接酷我账号后，将 kw_ 开头的连接码填入此处；登录入口为所选服务的 /connect?platform=kw",
    },
    { key: "daily_server", name: "每日推荐服务域名", hint: "直接填写域名：ms.xianyumusic.cn（默认）、mc.vsaa.cn 或 qm.xww.ccwu.cc，无需 https://。连接账号与获取推荐须使用同一服务。" },
  ],
  hints: {
    importMusicSheet: [
      "已连接酷我账号后，输入 kw-daily 可导入今天的每日推荐",
      "酷我APP：自建歌单-分享-复制试听链接，直接粘贴即可",
      "H5：复制URL并粘贴，或者直接输入纯数字歌单ID即可",
      "导入时间和歌单大小有关，请耐心等待",
    ],
  },
};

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
function kwCommentImages(item) {
  function decode(value) {
    if (typeof value !== "string") return "";
    if (/^https?:\/\//i.test(value.trim())) return value;
    try { return decodeURIComponent(value); } catch (_) { return ""; }
  }
  const thumbnailUrl = commentImageUrl(decode(item.mpic));
  const url = commentImageUrl(decode(item.bpic)) || thumbnailUrl;
  return commentImages([{ url, thumbnailUrl }]);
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
  return { v: 1, provider: "cc.baka.kw", entityId: entity.id, rootId: String(rootId) };
}
function commentRoot(entity, context) {
  if (context == null) return null;
  if (typeof context !== "object" || Array.isArray(context) || context.v !== 1 ||
      context.provider !== "cc.baka.kw" || context.entityId !== entity.id ||
      typeof context.rootId !== "string" || !/^[A-Za-z0-9_-]{1,128}$/.test(context.rootId) ||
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

  const pageSize = 30;

  const BASE_SUPPORTED_QUALITIES = ["128k", "320k", "flac"];
  const KUWO_MV_HEADERS = {
    Secret: "5470ccb31c2e253cf173fea957bd5e544d0b4f6e54f88190868a0817094e920000224d1a",
    Cookie: "Hm_Iuvt_cdb524f42f23cer9b268564v7y735ewrq2324=w6nWhWQm4y2cTbFFcXi5Xxa3KtXKnjzS",
    Referer: "https://kuwo.cn/",
    "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
  };

  const KUWO_MV_API = "https://anymatch.kuwo.cn/mobi.s";
  const KUWO_MV_USER_AGENT =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 19_4 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.4 Mobile/15E148 Safari/604.1";
  const KUWO_MV_REQUEST_QUALITY = {
    "240p": "MP4L",
    "360p": "MP4",
    "480p": "MP4HV",
    "720p": "MP4UL",
    "1080p": "MP4BD",
  };
  const KUWO_MV_RESPONSE_QUALITY = {
    MP4L: "240p",
    MP4: "360p",
    MP4HV: "480p",
    MP4UL: "720p",
    MP4BD: "1080p",
  };

  function ensureQualities(qualities) {
    const declared = Array.isArray(manifest.supportedQualities)
      ? manifest.supportedQualities
      : BASE_SUPPORTED_QUALITIES;

    const parsed = qualities && typeof qualities === "object" ? qualities : {};

    const result = {};
    for (const q of declared) {
      result[q] = parsed[q] || {};
    }

    return result;
  }

  function artworkShort2Long(albumpicShort) {
    var _a;
    const firstSlashOfAlbum =
      (_a =
        albumpicShort === null || albumpicShort === void 0
          ? void 0
          : albumpicShort.indexOf("/")) !== null && _a !== void 0
        ? _a
        : -1;
    return firstSlashOfAlbum !== -1
      ? `https://img4.kuwo.cn/star/albumcover/1080${albumpicShort.slice(firstSlashOfAlbum)}`
      : undefined;
  }

  function artistPicShort2Long(picShort) {
    if (!picShort) return "";
    // Same shape as album short path, but star/starheads
    const s = String(picShort);
    if (/^https?:\/\//i.test(s)) return s;
    const idx = s.indexOf("/");
    if (idx === -1) return "";
    return `https://img1.kuwo.cn/star/starheads/500${s.slice(idx)}`;
  }

  /** Kuwo multi-artist: ARTIST "A&B", allartistid "id1&id2" (ARTISTID is first only). */
  const KUWO_ARTIST_SPLIT = /\s*[&,，、/／]\s*/;

  function pickKuwoArtistIds(rawId, allArtistId) {
    const all = String(allArtistId || "").trim();
    if (all) {
      return all
        .split(KUWO_ARTIST_SPLIT)
        .map((s) => s.trim())
        .filter(Boolean);
    }
    const one = String(rawId || "").trim();
    if (!one) return [];
    return one
      .split(KUWO_ARTIST_SPLIT)
      .map((s) => s.trim())
      .filter(Boolean);
  }

  function buildKuwoSingerList(artistName, artistId, avatar, allArtistId) {
    const rawName = sdk.text.decodeHtml(String(artistName || "")).trim();
    const names = rawName
      ? rawName
          .split(KUWO_ARTIST_SPLIT)
          .map((s) => s.trim())
          .filter(Boolean)
      : [];
    const ids = pickKuwoArtistIds(artistId, allArtistId);

    if (!names.length && !ids.length) {
      return [];
    }

    if (names.length <= 1 && ids.length <= 1) {
      return [
        {
          id: ids[0] || String(artistId || "").trim() || "",
          name: names[0] || rawName || "",
          avatar: avatar || "",
        },
      ];
    }

    const count = Math.max(names.length, ids.length);
    const list = [];
    for (let i = 0; i < count; i++) {
      list.push({
        id: ids[i] || "",
        name: names[i] || "",
        avatar: i === 0 ? avatar || "" : "",
      });
    }
    return list;
  }

  function joinKuwoArtistNames(singerList, fallback) {
    if (Array.isArray(singerList) && singerList.length) {
      return singerList
        .map((s) => s.name)
        .filter(Boolean)
        .join(", ");
    }
    return sdk.text.decodeHtml(String(fallback || ""));
  }

  /** Attach split singerList / artist / artistId onto a song object. */
  function withKuwoArtists(song, artistName, artistId, avatar, allArtistId) {
    const singerList = buildKuwoSingerList(artistName, artistId, avatar || "", allArtistId);
    return {
      ...song,
      artist: joinKuwoArtistNames(singerList, artistName),
      artistId: singerList[0]?.id || artistId,
      singerList,
    };
  }

  function getPicByRid(rid) {
    return httpGet(
      `http://artistpicserver.kuwo.cn/pic.web?corp=kuwo&type=rid_pic&pictype=500&size=500&rid=${rid}`,
      { timeout: 5000 },
    )
      .then((res) => (/^http/.test(res.data) ? res.data : null))
      .catch(() => null);
  }

  function kuwoDetailBatches(ids) {
    const unique = [...new Set(ids.map(id => String(id ?? "").replace(/^MUSIC_/, ""))
      .filter(id => /^[1-9]\d{0,19}$/.test(id)))];
    const batches = [];
    let batch = [], encodedBytes = 0;
    for (const id of unique) {
      const added = id.length + (batch.length ? 3 : 0);
      // GET limit is512KiB;2000 is a tested initial response/memory budget, not an API ID limit.
      if (batch.length && (batch.length >= 2000 || encodedBytes + added > 520000)) {
        batches.push(batch); batch = []; encodedBytes = 0;
      }
      encodedBytes += id.length + (batch.length ? 3 : 0);
      batch.push(id);
    }
    if (batch.length) batches.push(batch);
    return batches;
  }

  async function getKuwoBatchDetails(ids) {
    const details = new Map();
    const batches = kuwoDetailBatches(ids).map(ids => ({ ids, retries: 0 }));
    for (let index = 0; index < batches.length; index++) {
      const { ids: batch } = batches[index];
      try {
        const response = await httpGet("https://musicpay.kuwo.cn/music.pay", {
          params: { ver: "MUSIC_9.1.1.2_BCS2", src: "mbox", op: "query", signver: "new",
            action: "play", ids: batch.join(","), accttype: 1, appuid: 38668888 },
          headers: { "User-Agent": "okhttp/3.10.0" }, timeout: 15000,
        });
        if (!Array.isArray(response.data?.songs)) throw new Error("Invalid Kuwo batch detail response");
        const requested = new Set(batch);
        for (const song of response.data.songs) {
          const id = String(song?.id ?? "").replace(/^MUSIC_/, "");
          if (!requested.has(id)) continue;
          // Keep metadata only; discard authorization/audio payloads before retaining this batch.
          const detail = {};
          for (const key of ["id", "name", "NAME", "songName", "artist", "ARTIST", "artistid", "artistId", "ARTISTID", "allartistid", "ALLARTISTID", "aartistid", "album", "ALBUM", "albumid", "albumId", "ALBUMID", "albumPic", "albumpic", "pic", "duration", "DURATION", "songtime", "song_duration", "formats", "FORMATS", "N_MINFO", "n_minfo", "MINFO", "minfo", "nMInfo", "qualities", "mv", "mvId", "MVID", "mvid", "vid", "mkvrid", "mvpayinfo", "MVPIC", "hts_MVPIC", "web_artistpic_short"])
            if (Object.prototype.hasOwnProperty.call(song, key)) detail[key] = song[key];
          details.set(id, detail);
        }
      } catch (error) {
        const oversized = error == null || error?.name === "InternalError" ||
          /response exceeds|out of memory|allocation|HTTP (?:413|414|431)/i.test(String(error?.message ?? error)) ||
          [413, 414, 431].includes(error?.response?.status);
        if (oversized && batch.length > 64) {
          const middle = Math.ceil(batch.length / 2);
          batches.splice(index + 1, 0, { ids: batch.slice(0, middle), retries: 0 },
            { ids: batch.slice(middle), retries: 0 });
        } else {
          sdk.log.error("[Kuwo] Batch details unavailable");
        }
      }
    }
    return details;
  }

  async function getQualityByMusicId(musicId) {
    const id = String(musicId || "").replace(/^MUSIC_/, "");
    const details = await getKuwoBatchDetails([id]);
    const song = details.get(id);
    return parseKuWoQualityInfo(song?.N_MINFO || song?.n_minfo);
  }

  async function enrichKuwoMusicItems(items) {
    const details = await getKuwoBatchDetails(items.map((item) => item.id));
    return items.map((item) => {
      const song = details.get(String(item.id).replace(/^MUSIC_/, ""));
      if (!song) return item;
      const qualities = parseKuWoQualityInfo(song.N_MINFO || song.n_minfo);
      return {
        ...item,
        artwork: item.artwork || (song.albumPic || song.pic || "").replace("/120/", "/500/"),
        album: item.album || song.album,
        albumId: item.albumId || song.albumid,
        duration: item.duration || Number(song.duration) || undefined,
        qualities: ensureQualities({ ...item.qualities, ...qualities }),
      };
    });
  }

  function formatKuwoPlaylistItem(song) {
    const mvId = normalizeKuwoMvId(song.mvpayinfo?.vid || song.MVID || song.mvid);
    return withKuwoArtists(
      {
        id: String(song.id || song.musicrid || "").replace(/^MUSIC_/, ""),
        artwork: song.albumpic
          ? song.albumpic.replace("/120/", "/500/")
          : song.pic || artworkShort2Long(song.web_albumpic_short),
        title: sdk.text.decodeHtml(song.name || ""),
        album: sdk.text.decodeHtml(song.album || ""),
        albumId: song.albumid,
        formats: song.formats,
        duration: getDurationSeconds(song),
        qualities: ensureQualities(parseKuWoQualityInfo(song.N_MINFO || song.n_minfo)),
        mv: mvId,
        mvId,
      },
      song.artist,
      song.artistid,
      "",
      song.allartistid || song.ALLARTISTID || song.aartistid,
    );
  }

  // 解析酷我音质信息

  function parseKuWoQualityInfo(nMInfo) {
    if (!nMInfo) return {};

    const qualities = {};
    const regExp = /level:(\w+),bitrate:(\d+),format:(\w+),size:([\w.]+)/;

    const infoArr = nMInfo.split(";");
    for (let info of infoArr) {
      const match = info.match(regExp);
      if (match) {
        const [, level, bitrate, format, size] = match;
        const bitrateNum = parseInt(bitrate);

        switch (bitrateNum) {
          case 20900:
            qualities["master"] = {
              size: size.toUpperCase(),
              bitrate: 2304000,
              format: format,
            };
            break;
          case 20501:
            qualities["atmos_plus"] = {
              size: size.toUpperCase(),
              bitrate: 1411000,
              format: format,
            };
            break;
          case 20201:
            qualities["atmos"] = {
              size: size.toUpperCase(),
              bitrate: 1411000,
              format: format,
            };
            break;
          case 4000:
            qualities["hires"] = {
              size: size.toUpperCase(),
              bitrate: 2304000,
              format: format,
            };
            break;
          case 2000:
            qualities["flac"] = {
              size: size.toUpperCase(),
              bitrate: 1411000,
              format: format,
            };
            break;
          case 320:
            qualities["320k"] = {
              size: size.toUpperCase(),
              bitrate: 320000,
              format: format,
            };
            break;
          case 128:
            qualities["128k"] = {
              size: size.toUpperCase(),
              bitrate: 128000,
              format: format,
            };
            break;
        }
      }
    }

    return qualities;
  }

  function getDurationSeconds(item) {
    const rawDuration = item?.duration ?? item?.DURATION ?? item?.songtime ?? item?.song_duration;
    if (rawDuration === undefined || rawDuration === null || rawDuration === "") {
      return undefined;
    }

    const parsedDuration = Number(rawDuration);
    return Number.isFinite(parsedDuration) ? parsedDuration : undefined;
  }

  function normalizeKuwoMvId(candidate) {
    if (typeof candidate !== "string" && typeof candidate !== "number") return undefined;
    const value = String(candidate).trim().replace(/^MV_/, "");
    if (!value || ["0", "-1", "false", "null", "undefined"].includes(value.toLowerCase())) {
      return undefined;
    }
    return value;
  }

  async function identify() { throw Object.assign(new Error("Recognition unavailable in this revision"), {code:"not_supported"}); }

  function formatMusicItem(_) {
    let qualities = {};

    if (_.N_MINFO) {
      qualities = parseKuWoQualityInfo(_.N_MINFO);
    }

    qualities = ensureQualities(qualities);

    const avatar =
      artistPicShort2Long(_.web_artistpic_short) || artworkShort2Long(_.web_artistpic_short) || "";
    const singerList = buildKuwoSingerList(
      _.ARTIST,
      _.ARTISTID,
      avatar,
      _.allartistid || _.ALLARTISTID || _.aartistid,
    );
    const mvInfo = _.mvpayinfo || {};
    const mvId = normalizeKuwoMvId(mvInfo.vid || _.MVID || _.mvid);

    return {
      id: _.MUSICRID.replace("MUSIC_", ""),
      artwork: artworkShort2Long(_.web_albumpic_short),
      title: sdk.text.decodeHtml(_.NAME || ""),
      artist: joinKuwoArtistNames(singerList, _.ARTIST),
      singerList: singerList,
      album: sdk.text.decodeHtml(_.ALBUM || ""),
      albumId: _.ALBUMID,
      // Keep first id for legacy fields; full list is in singerList
      artistId: singerList[0]?.id || _.ARTISTID,
      formats: _.FORMATS,
      duration: _.DURATION ? Number(_.DURATION) : undefined,
      qualities: ensureQualities(qualities),
      nMInfo: _.N_MINFO,
      mv: mvId,
      mvId,
      mvSongId: _.MUSICRID ? _.MUSICRID.replace(/^MUSIC_/, "") : undefined,
      mvArtwork: _.MVPIC || _.hts_MVPIC || undefined,
    };
  }

  function formatAlbumItem(_) {
    var _a;
    return {
      id: _.albumid,
      artist: sdk.text.decodeHtml(_.artist || ""),
      title: sdk.text.decodeHtml(_.name || ""),
      artwork: (_a = _.img) !== null && _a !== void 0 ? _a : artworkShort2Long(_.pic),
      description: sdk.text.decodeHtml(_.info || ""),
      date: _.pub,
      worksNum: playlistSheetItem({}, _.musiccnt).worksNum,
      artistId: _.artistid,
    };
  }

  function formatArtistItem(_) {
    return {
      id: _.ARTISTID,
      avatar: artistPicShort2Long(_.hts_PICPATH),
      name: sdk.text.decodeHtml(_.ARTIST || ""),
      artistId: _.ARTISTID,
      description: sdk.text.decodeHtml(_.desc || ""),
      worksNum: _.SONGNUM,
      songCount: _.SONGNUM,
    };
  }

  function formatMusicSheet(_) {
    return {
      id: _.playlistid,
      title: sdk.text.decodeHtml(_.name || ""),
      artist: sdk.text.decodeHtml(_.nickname || ""),
      artwork: _.pic,
      playCount: _.playcnt,
      description: sdk.text.decodeHtml(_.intro || ""),
      worksNum: _.songnum,
    };
  }

  function sortLrcArr(arr) {
    const lrcSet = new Set();
    const lrc = [];
    const lrcT = [];

    for (const item of arr) {
      if (lrcSet.has(item.time)) {
        if (lrc.length < 2) continue;
        const tItem = lrc.pop();
        tItem.time = lrc[lrc.length - 1].time;
        lrcT.push(tItem);
        lrc.push(item);
      } else {
        lrc.push(item);
        lrcSet.add(item.time);
      }
    }

    return {
      lrc,
      lrcT,
    };
  }

  function transformLrc(lrclist) {
    return lrclist
      .map((l) => {
        const timeInSeconds = parseFloat(l.time);
        const minutes = Math.floor(timeInSeconds / 60);
        const seconds = (timeInSeconds % 60).toFixed(2);
        const formattedTime = `${minutes.toString().padStart(2, "0")}:${seconds.padStart(5, "0")}`;
        return `[${formattedTime}]${l.lineLyric}`;
      })
      .join("\n");
  }

  const kuwoLyricLineReg = /^\[([\d:.]+)\]/;
  const kuwoLyricTagReg = /\[(ver|ti|ar|al|offset|by|kuwo):\s*([^\]]*)\s*\]/;
  const kuwoWordTimeReg = /<(-?\d+),(-?\d+)(?:,-?\d+)?>/g;

  function normalizeBinaryData(buffer) {
    if (buffer instanceof Uint8Array) {
      return buffer;
    }
    if (buffer instanceof ArrayBuffer) {
      return new Uint8Array(buffer);
    }
    if (true && isBytes(buffer)) {
      return new Uint8Array(buffer);
    }
    throw new Error("Unsupported binary data type");
  }

  function decodeBinaryText(uint8Array) {
    try {
      return sdk.bytes.decode(hex(uint8Array), "gb18030");
    } catch (error) {
      return sdk.bytes.decode(hex(uint8Array), "utf-8");
    }
  }

  function findKuwoHeaderEnd(bytes) {
    for (let i = 0; i < bytes.length - 3; i++) {
      if (
        bytes[i] === 0x0d &&
        bytes[i + 1] === 0x0a &&
        bytes[i + 2] === 0x0d &&
        bytes[i + 3] === 0x0a
      ) {
        return i + 4;
      }
    }
    return -1;
  }

  function decodeKuwoNewLyricPayload(buffer, isGetLyricx) {
    const payloadBytes = normalizeBinaryData(buffer);
    const headerEnd = findKuwoHeaderEnd(payloadBytes);
    if (headerEnd < 0) {
      throw new Error("Kuwo lyric header not found");
    }

    const inflated = inflate(payloadBytes.subarray(headerEnd));
    if (!isGetLyricx) {
      return decodeBinaryText(inflated);
    }

    const base64Payload = sdkBytes(inflated).toString("utf8").trim();
    const encrypted = sdkBytes(base64Payload, "base64");
    const key = sdkBytes("yeelion");
    const output = zeroBytes(encrypted.length);

    for (let i = 0; i < encrypted.length; i++) {
      output[i] = encrypted[i] ^ key[i % key.length];
    }

    return decodeBinaryText(output);
  }

  function parseKuwoTimeToSeconds(timeText) {
    const parts = String(timeText || "").split(":");
    let result = 0;
    for (const part of parts) {
      result = result * 60 + parseFloat(part);
    }
    return Number.isFinite(result) ? result : 0;
  }

  function formatWordLrcTimestamp(seconds) {
    let totalMs = Math.max(0, Math.round(seconds * 1000));
    const minutes = Math.floor(totalMs / 60000);
    totalMs -= minutes * 60000;
    const wholeSeconds = Math.floor(totalMs / 1000);
    const ms = totalMs - wholeSeconds * 1000;

    return `[${minutes.toString().padStart(2, "0")}:${wholeSeconds
      .toString()
      .padStart(2, "0")}.${ms.toString().padStart(3, "0")}]`;
  }

  function formatWordTimeTag(seconds) {
    return formatWordLrcTimestamp(seconds).replace("[", "<").replace("]", ">");
  }

  function stripKuwoWordTags(text) {
    return (text || "").replace(kuwoWordTimeReg, "");
  }

  function splitKuwoLyricLines(lines) {
    const lineSet = new Set();
    const mainLines = [];
    const translationLines = [];

    for (const item of lines) {
      if (lineSet.has(item.time)) {
        if (mainLines.length < 2) {
          continue;
        }
        const translationItem = mainLines.pop();
        translationItem.time = mainLines[mainLines.length - 1].time;
        translationLines.push(translationItem);
        mainLines.push(item);
      } else {
        mainLines.push(item);
        lineSet.add(item.time);
      }
    }

    return {
      mainLines,
      translationLines,
    };
  }

  function parseKuwoRichLyric(rawLyric) {
    const tags = [];
    const lines = [];

    for (const rawLine of String(rawLyric || "").split(/\r\n|\r|\n/)) {
      const line = rawLine.trim();
      if (!line) {
        continue;
      }

      const timeMatch = kuwoLyricLineReg.exec(line);
      if (timeMatch) {
        let time = timeMatch[1];
        if (/\.\d\d$/.test(time)) {
          time += "0";
        }
        lines.push({
          time,
          text: line.slice(timeMatch[0].length).trim(),
        });
        continue;
      }

      if (kuwoLyricTagReg.test(line)) {
        tags.push(line);
      }
    }

    const { mainLines, translationLines } = splitKuwoLyricLines(lines);
    return {
      tags,
      mainLines,
      translationLines,
    };
  }

  function resolveKuwoWordTiming(rawStart, rawEnd, offset1, offset2) {
    const startBase = Math.max(1, offset1 || 1);
    const endBase = Math.max(1, offset2 || 1);
    const startValue = Number(rawStart);
    const endValue = Number(rawEnd);

    let startMs = Math.abs((startValue + endValue) / (startBase * 2));
    let endMs = Math.abs((startValue - endValue) / (endBase * 2)) + startMs;

    if (!Number.isFinite(startMs)) {
      startMs = 0;
    }
    if (!Number.isFinite(endMs)) {
      endMs = startMs + 1;
    }

    startMs = Math.max(0, startMs);
    endMs = Math.max(startMs + 1, endMs);

    return {
      startMs,
      endMs,
    };
  }

  function convertKuwoLineToWordLrc(line, offset1, offset2) {
    const matches = Array.from((line.text || "").matchAll(kuwoWordTimeReg));
    if (!matches.length) {
      return `${formatWordLrcTimestamp(parseKuwoTimeToSeconds(line.time))}${stripKuwoWordTags(line.text)}`;
    }

    const lineStartSeconds = parseKuwoTimeToSeconds(line.time);
    const words = [];

    for (let i = 0; i < matches.length; i++) {
      const match = matches[i];
      const nextIndex = i + 1 < matches.length ? matches[i + 1].index : line.text.length;
      const text = line.text.slice(match.index + match[0].length, nextIndex);
      if (!text) {
        continue;
      }

      const timing = resolveKuwoWordTiming(match[1], match[2], offset1, offset2);
      if (words.length > 0 && timing.startMs < words[words.length - 1].endMs) {
        words[words.length - 1].endMs = timing.startMs;
      }

      words.push({
        text,
        startMs: timing.startMs,
        endMs: timing.endMs,
      });
    }

    if (!words.length) {
      return `${formatWordLrcTimestamp(lineStartSeconds)}${stripKuwoWordTags(line.text)}`;
    }

    const parts = words.map(
      (word) => `${formatWordTimeTag(lineStartSeconds + word.startMs / 1000)}${word.text}`,
    );
    parts.push(formatWordTimeTag(lineStartSeconds + words[words.length - 1].endMs / 1000));
    return `${formatWordLrcTimestamp(lineStartSeconds)}${parts.join("")}`;
  }

  function buildKuwoWordLyric(rawLyric) {
    const parsed = parseKuwoRichLyric(rawLyric);
    let offset1 = 1;
    let offset2 = 1;

    const kuwoTag = parsed.tags.find((tag) => tag.startsWith("[kuwo:"));
    if (kuwoTag) {
      const match = kuwoTag.match(/\[kuwo:\s*([0-7]+)\s*\]/i);
      if (match) {
        const value = parseInt(match[1], 8);
        const nextOffset1 = Math.trunc(value / 10);
        const nextOffset2 = Math.trunc(value % 10);
        if (nextOffset1 > 0 && nextOffset2 > 0) {
          offset1 = nextOffset1;
          offset2 = nextOffset2;
        }
      }
    }

    const outputTags = parsed.tags.filter((tag) => !tag.startsWith("[kuwo:"));
    const rawLines = parsed.mainLines.map((line) =>
      convertKuwoLineToWordLrc(line, offset1, offset2),
    );
    const translationLines = parsed.translationLines.map(
      (line) =>
        `${formatWordLrcTimestamp(parseKuwoTimeToSeconds(line.time))}${stripKuwoWordTags(line.text)}`,
    );

    return {
      rawLrc: [...outputTags, ...rawLines].join("\n"),
      translation: translationLines.length
        ? [...outputTags, ...translationLines].join("\n")
        : undefined,
    };
  }

  function buildParams(id, isGetLyricx) {
    try {
      let params = `user=12345,web,web,web&requester=localhost&req=1&rid=MUSIC_${id}`;
      if (isGetLyricx) params += "&lrcx=1";

      const key = "yeelion";
      const keyLen = key.length;

      const keyBytes = sdkBytes(key);
      const paramsBytes = sdkBytes(params);

      const output = new Uint8Array(paramsBytes.length);
      for (let i = 0; i < paramsBytes.length; i++) {
        output[i] = paramsBytes[i] ^ keyBytes[i % keyLen];
      }

      if (typeof btoa !== "undefined") {
        return btoa(String.fromCharCode.apply(null, output));
      } else if (true) {
        return sdkBytes(output).toString("base64");
      } else {
        const base64Chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";
        let result = "";
        for (let i = 0; i < output.length; i += 3) {
          const a = output[i];
          const b = i + 1 < output.length ? output[i + 1] : 0;
          const c = i + 2 < output.length ? output[i + 2] : 0;

          result += base64Chars[(a >> 2) & 0x3f];
          result += base64Chars[((a << 4) | (b >> 4)) & 0x3f];
          result += i + 1 < output.length ? base64Chars[((b << 2) | (c >> 6)) & 0x3f] : "=";
          result += i + 2 < output.length ? base64Chars[c & 0x3f] : "=";
        }
        return result;
      }
    } catch (error) {
      sdk.log.error("[酷我] buildParams 失败:", error);
      throw error;
    }
  }

  async function searchMusic(query, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          client: "kt",
          all: query,
          pn: page - 1,
          rn: pageSize,
          uid: 2574109560,
          ver: "kwplayer_ar_8.5.4.2",
          vipver: 1,
          ft: "music",
          cluster: 0,
          strategy: 2012,
          encoding: "utf8",
          rformat: "json",
          vermerge: 1,
          mobi: 1,
        },
      })
    ).data;
    const songs = res.abslist.map(formatMusicItem);
    return {
      isEnd: (+res.PN + 1) * +res.RN >= +res.TOTAL,
      data: songs,
    };
  }

  async function searchAlbum(query, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          all: query,
          ft: "album",
          itemset: "web_2013",
          client: "kt",
          pn: page - 1,
          rn: pageSize,
          rformat: "json",
          encoding: "utf8",
          pcjson: 1,
        },
      })
    ).data;
    const albums = res.albumlist.map(formatAlbumItem);
    return {
      isEnd: (+res.PN + 1) * +res.RN >= +res.TOTAL,
      data: albums,
    };
  }

  async function searchArtist(query, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          all: query,
          ft: "artist",
          itemset: "web_2013",
          client: "kt",
          pn: page - 1,
          rn: pageSize,
          rformat: "json",
          encoding: "utf8",
          pcjson: 1,
        },
      })
    ).data;
    const artists = res.abslist.map(formatArtistItem);
    return {
      isEnd: (+res.PN + 1) * +res.RN >= +res.TOTAL,
      data: artists,
    };
  }

  async function searchMusicSheet(query, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          all: query,
          ft: "playlist",
          itemset: "web_2013",
          client: "kt",
          pn: page - 1,
          rn: pageSize,
          rformat: "json",
          encoding: "utf8",
          pcjson: 1,
        },
      })
    ).data;
    const musicSheets = res.abslist.map(formatMusicSheet);
    return {
      isEnd: (+res.PN + 1) * +res.RN >= +res.TOTAL,
      data: musicSheets,
    };
  }

  async function searchLyric(query, page) {
    const res = await searchMusic(query, page);
    return {
      isEnd: res.isEnd,
      data: res.data,
    };
  }

  function parseKuwoMvResponse(payload) {
    if (typeof payload !== "string") return {};

    return payload.split(/\r?\n/).reduce((result, line) => {
      const separatorIndex = line.indexOf("=");
      if (separatorIndex <= 0) return result;

      const key = line.slice(0, separatorIndex).trim();
      const value = line.slice(separatorIndex + 1).trim();
      if (key) result[key] = value;
      return result;
    }, {});
  }

  function getKuwoMvId(musicItem) {
    const candidates = [musicItem?.mvId, musicItem?.mv, musicItem?.mvid, musicItem?.mvVid];
    for (const candidate of candidates) {
      const value = normalizeKuwoMvId(candidate);
      if (value) return value;
    }
    return null;
  }

  function getKuwoSongId(musicItem) {
    const candidate =
      musicItem?.mvSongId ||
      musicItem?.songId ||
      (typeof musicItem?.id === "string" ? musicItem.id.replace(/^MUSIC_/, "") : musicItem?.id);
    if (typeof candidate !== "string" && typeof candidate !== "number") return null;
    const value = String(candidate).trim();
    return value && value !== "0" ? value : null;
  }

  async function requestKuwoMvSourceByVid(mvId, musicItem, videoQuality) {
    const normalizedQuality = String(videoQuality || "1080p")
      .trim()
      .toLowerCase();
    const requestQuality =
      KUWO_MV_REQUEST_QUALITY[normalizedQuality] || KUWO_MV_REQUEST_QUALITY["1080p"];
    const response = await httpGet(KUWO_MV_API, {
      params: {
        f: "web",
        prod: "kwplayer_ar_12.1.6.0",
        corp: "kuwo",
        newver: 3,
        vipver: "12.1.6.0",
        source: "kwplayer_ar_12.1.6.0_40.apk",
        p2p: 1,
        approval: false,
        allpay: 1,
        notrace: 0,
        vipMode: 0,
        type: "get_url_by_vid",
        vid: mvId,
        quality: requestQuality,
        secureScreen: 1,
        short_mv: 1,
        p2pid: 1,
        h265: 1,
      },
      headers: {
        "User-Agent": KUWO_MV_USER_AGENT,
        "Accept-Encoding": "gzip",
      },
      timeout: 20000,
      transformResponse: [(value) => value],
    });
    const source = parseKuwoMvResponse(response.data);
    if (!source.url) return null;

    const responseQuality = String(source.quality || requestQuality)
      .trim()
      .toUpperCase()
      .replace(/^S(?=MP4)/, "");
    const actualQuality =
      KUWO_MV_RESPONSE_QUALITY[responseQuality] || responseQuality || normalizedQuality;
    const bitrateKbps = Number(source.bitrate);

    return {
      // 应用内视频代理负责加载接口返回的 HTTP CDN 地址，避免区域节点 HTTPS 握手失败。
      url: source.url,
      headers: {
        Referer: "https://kuwo.cn/",
        "User-Agent": KUWO_MV_USER_AGENT,
      },
      userAgent: KUWO_MV_USER_AGENT,
      videoQuality: actualQuality,
      mimeType: String(source.format).toLowerCase() === "mp4" ? "video/mp4" : undefined,
      bitrate: Number.isFinite(bitrateKbps) && bitrateKbps > 0 ? bitrateKbps * 1000 : undefined,
      availableVideoQualities: [
        {
          key: actualQuality,
          label: actualQuality,
          height: { "240p": 240, "360p": 360, "480p": 480, "720p": 720, "1080p": 1080 }[
            actualQuality
          ],
          mimeType: "video/mp4",
        },
      ],
      duration: Number(musicItem.duration) > 0 ? Number(musicItem.duration) : undefined,
    };
  }

  async function requestKuwoLegacyMvSource(songId, musicItem) {
    if (!songId) return null;
    const response = await httpGet("https://kuwo.cn/api/v1/www/music/playUrl", {
      params: {
        mid: songId,
        type: "mv",
        httpsStatus: 1,
      },
      headers: KUWO_MV_HEADERS,
      timeout: 20000,
    });
    const url = response.data?.data?.url;
    if (!url) return null;

    return {
      url: String(url),
      headers: {
        Referer: "https://kuwo.cn/",
        "User-Agent": KUWO_MV_HEADERS["User-Agent"],
      },
      userAgent: KUWO_MV_HEADERS["User-Agent"],
      videoQuality: "360p",
      mimeType: "video/mp4",
      availableVideoQualities: [
        {
          key: "360p",
          label: "360p",
          height: 360,
          mimeType: "video/mp4",
        },
      ],
      duration: Number(musicItem.duration) > 0 ? Number(musicItem.duration) : undefined,
    };
  }

  async function getMvSource(musicItem, videoQuality = "1080p") {
    const mvId = getKuwoMvId(musicItem);
    const songId = getKuwoSongId(musicItem);
    if (!mvId && !songId) return null;

    if (mvId) {
      try {
        const source = await requestKuwoMvSourceByVid(mvId, musicItem, videoQuality);
        if (source) return source;
      } catch (error) {
        sdk.log.error(`[酷我] 通过 VID 获取 MV 播放源错误: ${error.message}`);
      }
    }

    try {
      return await requestKuwoLegacyMvSource(songId, musicItem);
    } catch (error) {
      sdk.log.error(`[酷我] 获取 MV 备用播放源错误: ${error.message}`);
      return null;
    }
  }

  async function getMusicInfo(musicBase) {
    const identity = musicBase.id ?? musicBase.rid;
    const rid = String(identity ?? "").replace(/^MUSIC_/, "");
    if (!/^\d+$/.test(rid)) return null;

    const details = await getKuwoBatchDetails([rid]);
    const info = details.get(rid);
    // A pay authorization row can contain only id/audio/token; it is not song metadata.
    const name = info?.name || info?.songName;
    if (!info || typeof name !== "string" || !name.trim()) return null;
    const minfo = info.N_MINFO ?? info.n_minfo ?? info.MINFO ?? info.minfo;
    const qualities = typeof minfo === "string"
      ? parseKuWoQualityInfo(minfo.replace(/(^|;)(?=bitrate:)/g, "$1level:0,"))
      : {};
    const mvId = normalizeKuwoMvId(info.mvpayinfo?.vid ?? info.MVID ?? info.mvid ?? info.mkvrid ?? musicBase.mvId ?? musicBase.mv);
    return withKuwoArtists({
      id: identity,
      title: sdk.text.decodeHtml(name),
      album: sdk.text.decodeHtml(info.album || ""),
      albumId: info.albumid ?? info.albumId,
      artwork: (info.albumPic ?? info.albumpic ?? info.pic ?? musicBase.artwork ?? "").replace(/\/120\//, "/500/"),
      duration: getDurationSeconds(info),
      qualities,
      nMInfo: typeof minfo === "string" ? minfo : undefined,
      formats: info.formats,
      mv: mvId,
      mvId,
      mvSongId: rid,
      mvArtwork: info.MVPIC || info.hts_MVPIC || musicBase.mvArtwork,
    }, sdk.text.decodeHtml(info.artist || ""), info.artistid ?? info.artistId, "",
       info.allartistid || info.ALLARTISTID || info.aartistid);
  }

  async function getLyric(musicItem) {
    const songId = musicItem.id;

    // 优先尝试逐字歌词（lrcx=1）
    try {
      const richParams = buildParams(songId, true);
      const res = await httpGet(`http://newlyric.kuwo.cn/newlyric.lrc?${richParams}`, {
        responseType: "arraybuffer",
        timeout: 10000,
      });

      const decodedLyric = decodeKuwoNewLyricPayload(res.data, true);
      const richLyric = buildKuwoWordLyric(decodedLyric);
      if (richLyric.rawLrc && /\[\d{2}:\d{2}\.\d{3}\]/.test(richLyric.rawLrc)) {
        return richLyric;
      }
    } catch (error) {
      sdk.log.error(`[酷我] 新歌词逐字接口获取失败: ${error.message}`);
    }

    // 回退到普通歌词（lrcx=0）
    try {
      const plainParams = buildParams(songId, false);
      const res = await httpGet(`http://newlyric.kuwo.cn/newlyric.lrc?${plainParams}`, {
        responseType: "arraybuffer",
        timeout: 10000,
      });

      const decodedLyric = decodeKuwoNewLyricPayload(res.data, false);
      if (decodedLyric && /\[\d{2}:\d{2}/.test(decodedLyric)) {
        return { rawLrc: decodedLyric };
      }
    } catch (error) {
      sdk.log.error(`[酷我] 新歌词普通接口获取失败: ${error.message}`);
    }

    // 最后回退到旧歌词接口
    try {
      const res = (
        await httpGet("http://m.kuwo.cn/newh5/singles/songinfoandlrc", {
          params: {
            musicId: songId,
            httpStatus: 1,
          },
        })
      ).data;

      if (res.status === 200 && res.data && res.data.lrclist) {
        const list = res.data.lrclist;

        if (!list || list.length === 0) return { rawLrc: "" };

        const lrcInfo = sortLrcArr(list);

        return {
          rawLrc: transformLrc(lrcInfo.lrc),
          translation: lrcInfo.lrcT.length > 0 ? transformLrc(lrcInfo.lrcT) : undefined,
        };
      }
    } catch (error) {
      sdk.log.error(`[酷我] 旧歌词接口获取失败: ${error.message}`);
    }

    return { rawLrc: "" };
  }

  async function getAlbumInfo(albumItem) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          pn: 0,
          rn: 100,
          albumid: albumItem.id,
          stype: "albuminfo",
          sortby: 0,
          alflac: 1,
          show_copyright_off: 1,
          pcmp4: 1,
          encoding: "utf8",
          plat: "pc",
          thost: "search.kuwo.cn",
          vipver: "MUSIC_9.1.1.2_BCS2",
          devid: "38668888",
          newver: 1,
          pcjson: 1,
        },
      })
    ).data;
    const songs = res.musiclist.map((_) => {
      var _a;

      const qualities = parseKuWoQualityInfo(_.n_minfo || _.N_MINFO);
      const normalizedQualities = ensureQualities(qualities);
      const singerList = buildKuwoSingerList(
        _.artist,
        _.artistid,
        "",
        _.allartistid || _.ALLARTISTID || _.aartistid,
      );

      return {
        id: _.id,
        artwork: (_a = albumItem.artwork) !== null && _a !== void 0 ? _a : res.img,
        title: sdk.text.decodeHtml(_.name || ""),
        artist: joinKuwoArtistNames(singerList, _.artist),
        singerList,
        album: sdk.text.decodeHtml(_.album || ""),
        albumId: albumItem.id,
        artistId: singerList[0]?.id || _.artistid,
        formats: _.formats,
        duration: getDurationSeconds(_),
        qualities: normalizedQualities,
        nMInfo: _.n_minfo || _.N_MINFO,
      };
    });
    return {
      musicList: songs,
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

  async function getArtistMusicWorks(artistItem, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          pn: page - 1,
          rn: pageSize,
          artistid: artistItem.id,
          stype: "artist2music",
          sortby: 0,
          alflac: 1,
          show_copyright_off: 1,
          pcmp4: 1,
          encoding: "utf8",
          plat: "pc",
          thost: "search.kuwo.cn",
          vipver: "MUSIC_9.1.1.2_BCS2",
          devid: "38668888",
          newver: 1,
          pcjson: 1,
        },
      })
    ).data;
    const songs = res.musiclist.map((_) => {
      const qualities = parseKuWoQualityInfo(_.n_minfo || _.N_MINFO);
      const normalizedQualities = ensureQualities(qualities);

      return withKuwoArtists(
        {
          id: _.musicrid,
          artwork: artworkShort2Long(_.web_albumpic_short),
          title: sdk.text.decodeHtml(_.name || ""),
          album: sdk.text.decodeHtml(_.album || ""),
          albumId: _.albumid,
          formats: _.formats,
          duration: getDurationSeconds(_),
          qualities: normalizedQualities,
          nMInfo: _.n_minfo || _.N_MINFO,
        },
        _.artist,
        _.artistid,
        "",
        _.allartistid || _.ALLARTISTID || _.aartistid,
      );
    });
    return {
      isEnd: (+res.pn + 1) * pageSize >= +res.total,
      artistItem: artistWorksItem(artistItem, "music", res.total),
      data: songs,
    };
  }

  async function getArtistAlbumWorks(artistItem, page) {
    const res = (
      await http({
        method: "get",
        url: `https://search.kuwo.cn/r.s`,
        params: {
          pn: page - 1,
          rn: pageSize,
          artistid: artistItem.id,
          stype: "albumlist",
          sortby: 1,
          alflac: 1,
          show_copyright_off: 1,
          pcmp4: 1,
          encoding: "utf8",
          plat: "pc",
          thost: "search.kuwo.cn",
          vipver: "MUSIC_9.1.1.2_BCS2",
          devid: "38668888",
          newver: 1,
          pcjson: 1,
        },
      })
    ).data;
    const albums = res.albumlist.map(formatAlbumItem);
    return {
      isEnd: (+res.pn + 1) * pageSize >= +res.total,
      artistItem: artistWorksItem(artistItem, "album", res.total),
      data: albums,
    };
  }

  async function getArtistInfo(artistItem = {}) {
    const id = String(artistItem.id || artistItem.artistId || "");
    if (!/^[1-9]\d*$/.test(id)) return artistItem;
    const response = await httpGet("https://search.kuwo.cn/r.s", {
      params: { stype: "artistinfo", artistid: id, pcjson: 1, encoding: "utf8" }, timeout: 10000,
    });
    const raw = response.data;
    if (!raw || typeof raw !== "object" || typeof raw.name !== "string") {
      throw new Error("Provider artist details unavailable");
    }
    const avatar = artistPicShort2Long(raw.pic) || artistItem.avatar || "";
    return { ...artistItem, id, name: sdk.text.decodeHtml(raw.name || artistItem.name || ""), avatar,
      ...artistWorksItem({}, "music", raw.musicnum),
      ...artistWorksItem({}, "album", raw.albumnum),
    };
  }

  async function getArtistWorks(artistItem, page, type) {
    if (type === "music") {
      return getArtistMusicWorks(artistItem, page);
    } else if (type === "album") {
      return getArtistAlbumWorks(artistItem, page);
    }
  }

  // 新接口 - pl3_getlist (完整数据：音质+封面)
  async function getMusicSheetResponseByIdV2(id, page, pagesize = 80) {
    const timestamp = Math.floor(Date.now() / 1000);
    const uid = Math.floor(Math.random() * 100000000);
    const sid = Math.floor(Math.random() * 100000000);
    const devid = Math.floor(Math.random() * 100000000);
    const sig = Math.floor(Math.random() * 2000000000);

    return (
      await httpGet(`http://nplserver.kuwo.cn/pl.svc`, {
        params: {
          op: "pl3_getlist",
          pid: id,
          pn: page - 1,
          rn: pagesize,
          encode: "utf-8",
          plat: "pc",
          corp: "kuwo",
          uid: uid,
          sid: sid,
          devid: devid,
          prod: "MUSIC_9.6.0.0_W1",
          ttime: timestamp,
          sig: sig,
          source: "kwmusic_web_1.exe",
        },
      })
    ).data;
  }

  // 老接口 - getlistinfo (兼容旧版，数据不全)
  async function getMusicSheetResponseById(id, page, pagesize = 50) {
    return (
      await httpGet(`http://nplserver.kuwo.cn/pl.svc`, {
        params: {
          op: "getlistinfo",
          pid: id,
          pn: page - 1,
          rn: pagesize,
          encode: "utf8",
          keyset: "pl2012",
          vipver: "MUSIC_9.1.1.2_BCS2",
          newver: 1,
        },
      })
    ).data;
  }

  async function importMusicSheet(urlLike) {
    if (isDailyUrl(urlLike)) {
      const result = await readDailyMusicSheet(urlLike);
      return { ...result.sheetItem, musicList: result.musicList };
    }
    if (isDailySheet(urlLike)) {
      const result = await getMusicSheetInfo({ id: "kw-daily" }, 1);
      return { ...result.sheetItem, musicList: result.musicList };
    }
    var _a, _b, _c, _d, _e;
    let id;
    let fullUrl = null;
    let isNewApiUrl = false;

    // 优先匹配完整的 pl3_getlist URL（包含所有认证参数）
    if (!id && urlLike.includes('nplserver.kuwo.cn/pl.svc') && urlLike.includes('op=pl3_getlist')) {
      const match = urlLike.match(/[?&]pid=(\d+)/);
      if (match) {
        id = match[1];
        fullUrl = urlLike;
        isNewApiUrl = true;
      }
    }

    // 匹配老接口 URL 或其他 nplserver URL
    if (!id) {
      id =
        (_a = urlLike.match(/nplserver\.kuwo\.cn\/pl\.svc\?.*[?&]pid=(\d+)/)) ===
          null || _a === void 0
          ? void 0
          : _a[1];
    }

    // 修正原有的正则（www/kuwo 改为 www\.kuwo）
    if (!id) {
      id =
        (_b = urlLike.match(
          /https?:\/\/(?:www\.|m\.)kuwo\.cn\/(?:newh5app\/)?playlist_detail\/(\d+)(?=[/?#]|$)/i
        )) === null || _b === void 0
          ? void 0
          : _b[1];
    }

    if (!id) {
      id =
        (_c = urlLike.match(/https?:\/\/m\.kuwo\.cn\/h5app\/playlist\/(\d+)/)) ===
          null || _c === void 0
          ? void 0
          : _c[1];
    }

    if (!id) {
      id =
        (_d = urlLike.match(/^\s*(\d+)\s*$/)) === null || _d === void 0
          ? void 0
          : _d[1];
    }

    if (!id) {
      return;
    }

    let page = 1;
    let totalPage = Infinity;
    const pageSignatures = new Set();
    let musicList = [];
    let sheetInfo = null;

    // 如果用户提供了完整的 pl3_getlist URL，直接使用（优先）
    let useNewApi = isNewApiUrl;
    let userProvidedUrl = fullUrl;

    while (page <= totalPage) {
      if (page > 10000) throw new Error("[酷我] 歌单分页超出合理范围，请重试");
      try {
        let data;

        if (useNewApi && userProvidedUrl) {
          // Preserve the first account URL verbatim; only advance pn on later pages.
          const setPage = (source, key, value) => {
            const expression = new RegExp("([?&])" + key + "=[^&#]*");
            return expression.test(source)
              ? source.replace(expression, (_, separator) => separator + key + "=" + value)
              : source.replace(/(#.*)?$/, (_, fragment) => (source.includes("?") ? "&" : "?") + key + "=" + value + (fragment || ""));
          };
          const requestUrl = page === 1 ? userProvidedUrl : setPage(userProvidedUrl, "pn", String(page - 1));
          data = (await httpGet(requestUrl)).data;
        } else if (useNewApi) {
          // 回退：自己生成参数
          data = await getMusicSheetResponseByIdV2(id, page, 80);
        } else {
          // 老接口
          data = await getMusicSheetResponseById(id, page, 80);
        }

        // 新接口错误处理
        if (useNewApi && data.errcode !== 0) {
          if (isNewApiUrl) throw new Error("[Kuwo] This account playlist link is unavailable; refresh its link in Kuwo and retry");
          sdk.log.debug('[酷我] 新接口失败，回退到老接口');
          useNewApi = false;
          userProvidedUrl = null;
          page = 1;
          musicList = [];
          sheetInfo = null;
          totalPage = Infinity;
          pageSignatures.clear();
          continue;
        }

        // 新接口从 data.info 中取数据
        const responseData = useNewApi ? data.info : data;
        if (Array.isArray(responseData?.songlist) && !Array.isArray(responseData.musiclist || responseData.musicList)) {
          throw new Error("[Kuwo] This is a radio collection; use a music playlist link instead");
        }
        if (!responseData || !Array.isArray(responseData.musiclist || responseData.musicList)) {
          throw new Error('[酷我] 歌单分页数据异常');
        }
        if (!sheetInfo) {
          sheetInfo = responseData.playlistinfo || responseData.playlistInfo || responseData;
        }
        const songs = responseData.musiclist || responseData.musicList;
        const total = Number(responseData.total);
        const nativePages = Number(data.pagenum);
        if (useNewApi && Number.isSafeInteger(nativePages) && nativePages >= 1) {
          totalPage = nativePages;
          if (data.pn != null && Number(data.pn) !== page - 1) throw new Error("[Kuwo] Playlist pagination changed; retry the import");
        } else {
          totalPage = Number.isFinite(total) && total >= 0 ? Math.ceil(total / 80) : Infinity;
        }
        const signature = JSON.stringify(songs.map(song => song.id ?? song.musicrid ?? song.MUSICRID));
        if (songs.length && pageSignatures.has(signature)) throw new Error('[酷我] 歌单分页重复');
        pageSignatures.add(signature);
        if (!songs.length && page <= totalPage && totalPage !== Infinity) throw new Error('[酷我] 歌单分页提前结束');
        if (totalPage === Infinity && songs.length < 80) totalPage = page;

        musicList = musicList.concat(
          songs.map((_) => {
            const qualities = parseKuWoQualityInfo(_.N_MINFO || _.n_minfo);
            const normalizedQualities = ensureQualities(qualities);

            return withKuwoArtists(
              {
                id: String(_.id || _.musicrid || _.MUSICRID || "").replace(/^MUSIC_/, ""),
                artwork: _.albumpic
                  ? _.albumpic.replace('/120/', '/500/')
                  : artworkShort2Long(_.web_albumpic_short),
                title: sdk.text.decodeHtml(_.name || _.FSONGNAME || ""),
                album: sdk.text.decodeHtml(_.album || _.FALBUM || ""),
                albumId: _.albumid,
                formats: _.formats,
                duration: getDurationSeconds(_),
                qualities: normalizedQualities,
                nMInfo: _.N_MINFO || _.n_minfo,
              },
              _.artist || _.FARTIST,
              _.artistid,
              "",
              _.allartistid || _.ALLARTISTID || _.aartistid
            );
          })
        );
      } catch (error) {
        // 新接口失败，回退到老接口
        if (useNewApi) {
          if (isNewApiUrl) throw new Error(String(error?.message || "").startsWith("[Kuwo]") ? error.message : "[Kuwo] Account playlist import could not complete; refresh its link and retry");
          sdk.log.debug('[酷我] 新接口异常，回退到老接口:', error.message);
          useNewApi = false;
          userProvidedUrl = null;
          page = 1;
          musicList = [];
          sheetInfo = null;
          totalPage = Infinity;
          pageSignatures.clear();
          continue;
        }
        throw error;
      }

      ++page;
    }

    if (musicList.some(song => !/^\d+$/.test(song.id))) throw new Error("[Kuwo] Playlist contains an invalid track identity; retry the import");
    const uniqueMusicList = [...new Map(musicList.map(song => [song.id, song])).values()];

    return {
      id: String(sheetInfo?.id || sheetInfo?.pid || id),
      title: sdk.text.decodeHtml(sheetInfo?.name || sheetInfo?.title || ""),
      artwork: sheetInfo?.pic || sheetInfo?.image || sheetInfo?.cover || sheetInfo?.pic300,
      artist: sheetInfo?.uname || sheetInfo?.username || sheetInfo?.userName || sheetInfo?.nickname || "",
      description: sdk.text.decodeHtml(sheetInfo?.info || sheetInfo?.intro || sheetInfo?.description || ""),
      worksNum: Number(sheetInfo?.total) || musicList.length,
      playCount: Number(sheetInfo?.playcnt || sheetInfo?.playCount) || 0,
      musicList: await enrichKuwoMusicItems(uniqueMusicList),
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

  function getMusicSheetInfo(sheet, page) {
    if (isDailySheet(sheet?.id)) {
      if (page > 1) return Promise.resolve({ isEnd: true, musicList: [] });
      return loadDailyMusicSheet();
    }
    return getMusicSheetResponseById(sheet.id, page, pageSize).then((res) => {
      return enrichKuwoMusicItems(res.musiclist.map(formatKuwoPlaylistItem)).then((musicList) => {
        return {
          isEnd: page * pageSize >= res.total,
          sheetItem: playlistSheetItem(sheet, res.total),
          musicList: musicList,
        };
      });
    });
  }

  async function getRecommendSheetTags() {
    const res = (
      await httpGet(
        `http://wapi.kuwo.cn/api/pc/classify/playlist/getTagList?cmd=rcm_keyword_playlist&user=0&prod=kwplayer_pc_9.0.5.0&vipver=9.0.5.0&source=kwplayer_pc_9.0.5.0&loginUid=0&loginSid=0&appUid=76039576`,
      )
    ).data.data;
    const data = res
      .map((group) => ({
        title: group.name,
        data: group.data.map((_) => ({
          id: _.id,
          digest: _.digest,
          title: _.name,
        })),
      }))
      .filter((item) => item.data.length);
    const pinned = [
      {
        id: "1848",
        title: "翻唱",
        digest: "10000",
      },
      {
        id: "621",
        title: "网络",
        digest: "10000",
      },
      {
        title: "伤感",
        digest: "10000",
        id: "146",
      },
      {
        title: "欧美",
        digest: "10000",
        id: "35",
      },
    ];
    return {
      data,
      pinned,
    };
  }

  async function getRecommendSheetsByTag(tag, page) {
    const pageSize = 20;
    let res;
    if (tag.id) {
      if (tag.digest === "10000") {
        res = (
          await httpGet(
            `http://wapi.kuwo.cn/api/pc/classify/playlist/getTagPlayList?loginUid=0&loginSid=0&appUid=76039576&pn=${
              page - 1
            }&id=${tag.id}&rn=${pageSize}`,
          )
        ).data.data;
      } else {
        let digest43Result = (
          await httpGet(
            `http://mobileinterfaces.kuwo.cn/er.s?type=get_pc_qz_data&f=web&id=${tag.id}&prod=pc`,
          )
        ).data;
        const list = digest43Result.reduce((prev, curr) => [...prev, ...(curr.list || [])], []);
        res = {
          total: list.length,
          data: list.map((item) => ({
            id: item.id,
            name: item.name,
            img: item.img,
            uname: "",
            listencnt: 0,
            uid: 0,
          })),
        };
      }
    } else {
      res = (
        await httpGet(
          `https://wapi.kuwo.cn/api/pc/classify/playlist/getRcmPlayList?loginUid=0&loginSid=0&appUid=76039576&&pn=${
            page - 1
          }&rn=${pageSize}&order=hot`,
        )
      ).data.data;
    }
    const isEnd = page * pageSize >= res.total;
    return {
      isEnd,
      data: res.data.map((_) => ({
        title: _.name,
        artist: _.uname,
        id: _.id,
        artwork: _.img,
        playCount: _.listencnt,
        createUserId: _.uid,
      })),
    };
  }

  async function getTopLists() {
    const result = (await httpGet("http://wapi.kuwo.cn/api/pc/bang/list")).data.child;
    return result.map((e) => ({
      title: e.disname,
      data: e.child.map((_) => {
        var _a, _b;
        return {
          id: _.sourceid,
          coverImg:
            (_b = (_a = _.pic5) !== null && _a !== void 0 ? _a : _.pic2) !== null && _b !== void 0
              ? _b
              : _.pic,
          title: _.name,
          description: _.intro,
        };
      }),
    }));
  }

  async function getTopListDetail(topListItem, page = 1) {
    const sourceSize = 100;
    const { data } = await httpGet("https://kbangserver.kuwo.cn/ksong.s", {
      params: {
        from: "pc", fmt: "json", pn: page - 1, rn: sourceSize,
        type: "bang", data: "content", id: topListItem.id,
        show_copyright_off: 0, pcmp4: 1, isbang: 1, userid: 0, httpStatus: 1,
      },
    });
    if (!Array.isArray(data?.musiclist) || data.musiclist.length > sourceSize) {
      throw new Error("Kuwo chart response is unavailable; retry this chart");
    }
    const total = playlistSheetItem({}, data.num).worksNum;
    const offset = (page - 1) * sourceSize;
    if (total != null && data.musiclist.length !== Math.min(sourceSize, Math.max(0, total - offset))) {
      throw new Error("Kuwo chart page is incomplete; retry this chart");
    }
    const musicList = await enrichKuwoMusicItems(data.musiclist.map(formatKuwoPlaylistItem));
    return {
      musicList,
      isEnd: total == null ? data.musiclist.length < sourceSize : offset + data.musiclist.length >= total,
      ...(total == null ? {} : { total }),
      sheetItem: playlistSheetItem({ ...topListItem }, total),
    };
  }

  async function getMusicComments(musicItem, page = 1, request = {}) {
    if (typeof request === "string") request = { sort: request };
    const sort = commentSort(request.sort);
    const root = commentRoot(musicItem, request.replyContext);
    const pageSize = 20;
    const state = pageState(request.cursor);
    const finish = result => result;

    const res = await httpGet("https://ncomment.kuwo.cn/com.s", { params: {
      f: "web", type: root ? "get_child_comment" : sort === "hot" ? "get_rec_comment" : "get_comment", aapiver: 1,
      prod: "kwplayer_ar_10.5.2.0", digest: 15, sid: musicItem.id, start: pageSize * (page - 1), msgflag: 1, count: pageSize, newver: 3, uid: 0,
      ...(root ? { pcid: root } : {}),
    }, headers: { "User-Agent": "Dalvik/2.1.0 (Linux; U; Android 9;)" } });
    if (String(res.data?.code) !== "200") throw new Error("Provider comments request failed");
    // The current child endpoint returns ordinary comments; older services expose child_comments directly.
    const rows = root ? res.data.comments || res.data.child_comments : sort === "hot" ? res.data.hot_comments : res.data.comments;
    if (!Array.isArray(rows)) throw new Error("Provider returned malformed comments");
    function format(item, main = false) {
      const result = { id: String(item.id), nickName: item.u_name || "", avatar: item.u_pic, comment: item.msg || "", images: kwCommentImages(item), like: item.like_num,
        createAt: Number(item.time) > 0 ? Number(item.time) * 1000 : null, replies: (item.child_comments || []).map(value => format(value)) };
      const quote = item.parent_comment || item.reply;
      if (quote) { result.quote = format(quote); delete result.quote.replies; }
      return main ? commentMeta(result, musicItem, item.child_comment_count == null ? item.child_comments_count : item.child_comment_count) : result;
    }
    const total = commentCount(root ? res.data.comments_counts == null ? res.data.child_comment_count == null ? res.data.child_comments_count : res.data.child_comment_count : res.data.comments_counts : sort === "hot" ? res.data.hot_comments_counts : res.data.comments_counts);
    return finish({ data: rows.map(item => format(item, !root)), total,
      isEnd: rows.length < pageSize || (total != null && page * pageSize >= total) });

  }

  function getMusicDetailPageUrl(musicItem) {
    const songId = musicItem.songmid || musicItem.mid || musicItem.id;
    return songId ? `http://www.kuwo.cn/play_detail/${songId}` : "";
  }

  async function getHotSearch() {
    const response = await httpGet("https://hotword.kuwo.cn/hotword.s", {
      params: {
        prod: "kwplayer_ar_9.3.0.1",
        corp: "kuwo",
        newver: 2,
        vipver: "9.3.0.1",
        source: "kwplayer_ar_9.3.0.1_40.apk",
        p2p: 1,
        notrace: 0,
        uid: 0,
        plat: "kwplayer_ar",
        rformat: "json",
        encoding: "utf8",
        tabid: 1,
      },
      headers: { "User-Agent": "Dalvik/2.1.0 (Linux; U; Android 9;)" },
      timeout: 10000,
    });
    const body = response.data;
    if (body?.status !== "ok" || !Array.isArray(body.tagvalue)) {
      throw new Error("酷我音乐热搜加载失败，请稍后重试");
    }
    return [
      ...new Set(
        body.tagvalue
          .map((item) => item?.key)
          .filter((word) => typeof word === "string" && word.trim())
          .map((word) => word.trim()),
      ),
    ].slice(0, 30);
  }

  function getPluginSiteUrl(path) {
    return dailyServerUrl(path, kwVariables());
  }
  function kwVariables() {
    return true ? sdk.settings || {} : {};
  }

  function dailyErrorState(code) {
    return [1001, 1004, 1005].includes(Number(code)) ? "login_required" : "error";
  }
  function isDailySheet(value) {
    return /^kw-daily(?:-\d{4}-\d{2}-\d{2})?$/.test(String(value || "").trim());
  }
  function isDailyUrl(value) {
    if (typeof value !== "string") return false;
    const match = value.match(
      /^https:\/\/wapi\.kuwo\.cn\/openapi\/v1\/recommend\/daily\/main\?([^\s#]{1,4096})$/,
    );
    if (!match) return false;
    try {
      const pairs = match[1].split("&").map((pair) => {
        const split = pair.indexOf("=");
        return [
          decodeURIComponent(pair.slice(0, split)),
          decodeURIComponent(pair.slice(split + 1)),
        ];
      });
      return ["loginUid", "loginSid"].every((key) => {
        const values = pairs.filter((pair) => pair[0] === key);
        return (
          values.length === 1 && /^\d{1,128}$/.test(values[0][1]) && /[1-9]/.test(values[0][1])
        );
      });
    } catch {
      return false;
    }
  }
  function dailyFailure(state) {
    const error = new Error(
      ["login_required", "unconfigured"].includes(state)
        ? "请先连接酷我账号"
        : "每日推荐暂不可用，请稍后重试",
    );
    error.dailyState = state;
    return error;
  }
  function dailyCover(value) {
    return typeof value === "string" && /^https?:\/\/(?:[a-z0-9-]+\.)*kuwo\.cn\//i.test(value)
      ? value.replace(/^http:/i, "https:").split(/[?#]/)[0]
      : "";
  }
  function formatDailyMusicItem(item) {
    const data = item.data && typeof item.data === "object" ? item.data : item.musicdata || {};
    const mvId = normalizeKuwoMvId(data.vid || data.mvpayinfo?.vid);
    const id = String(data.rid || "");
    return withKuwoArtists(
      {
        id,
        title: sdk.text.decodeHtml(String(data.name || item.title || "")),
        album: sdk.text.decodeHtml(String(data.album || "")),
        albumId: data.albumid,
        duration: getDurationSeconds({ duration: item.duration ?? data.duration }),
        artwork: dailyCover(item.img || data.img || item.musicdata?.img),
        formats: data.format || data.formats,
        nMInfo: data.n_minfo,
        qualities: ensureQualities(parseKuWoQualityInfo(data.n_minfo || data.minfo)),
        mv: mvId,
        mvId,
        mvSongId: id,
      },
      data.artist,
      data.artistid,
      "",
    );
  }
  // The direct URL is used only for this request; playlist objects never retain it.
  async function readDailyMusicSheet(url, metadata = {}) {
    if (!isDailyUrl(url)) throw dailyFailure("error");
    let payload;
    try {
      payload = (
        await httpGet(url, {
          timeout: 20000,
          maxRedirects: 0,
          headers: {
            "User-Agent":
              "Mozilla/5.0 (Linux; Android 16) AppleWebKit/537.36 Mobile Safari/537.36/ kuwopage",
          },
        })
      ).data;
    } catch {
      throw dailyFailure("error");
    }
    const group = Array.isArray(payload?.child)
      ? payload.child.find((item) => Array.isArray(item?.child))
      : null;
    if (!group) throw dailyFailure("error");
    const seen = new Set();
    const musicList = group.child
      .filter((item) => {
        const data = item?.data && typeof item.data === "object" ? item.data : item?.musicdata;
        const id = String(data?.rid || "");
        if (!/^[1-9]\d{0,23}$/.test(id) || !(data?.name || item?.title) || seen.has(id))
          return false;
        seen.add(id);
        return true;
      })
      .slice(0, 30)
      .map(formatDailyMusicItem);
    if (!musicList.length) throw dailyFailure("updating");
    const date = metadata.date || new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
    // baseImg is the native page's decorative background, not playlist artwork.
    const artwork = musicList.find((item) => item.artwork)?.artwork || "";
    const description = `酷我音乐为你推荐的 ${musicList.length} 首歌曲，每日更新。`;
    return {
      isEnd: true,
      date,
      refreshAt: metadata.refresh_at,
      sheetItem: {
        id: "kw-daily-" + date,
        title: "每日三十首",
        artist: "酷我音乐",
        artwork,
        coverImg: artwork,
        description,
        worksNum: musicList.length,
        musicList,
      },
      musicList,
    };
  }
  async function loadDailyMusicSheet() {
    const key = String(kwVariables().kw_user_id || "").trim();
    if (!key) throw dailyFailure("unconfigured");
    if (!/^kw_[a-f0-9]{48}$/.test(key)) throw dailyFailure("login_required");
    try {
      const response = await httpGet(
        getPluginSiteUrl("/api/kw/recommendations/daily"),
        {
          headers: { "X-User-Id": key },
          timeout: 60000,
        },
      );
      const body = response.data;
      if (body?.code !== 0) throw dailyFailure(dailyErrorState(body?.code));
      const data = body.data;
      const today = new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 10);
      if (
        data?.date !== today ||
        !Number.isFinite(data.refresh_at) ||
        data.refresh_at <= Date.now()
      )
        throw dailyFailure("updating");
      return await readDailyMusicSheet(data.url, data);
    } catch (error) {
      throw error?.dailyState ? error : dailyFailure(dailyErrorState(error?.response?.data?.code));
    }
  }
  async function getDailyRecommendations() {
    const base = {
      title: "每日三十首",
      accountName: "酷我音乐",
      connectUrl: getPluginSiteUrl("/connect") + "?platform=kw",
    };
    try {
      const result = await getMusicSheetInfo({ id: "kw-daily" }, 1);
      return {
        ...base,
        state: "ready",
        date: result.date,
        refreshAt: result.refreshAt,
        sheetItem: result.sheetItem,
        musicList: result.musicList,
      };
    } catch (error) {
      return { ...base, state: error?.dailyState || "error" };
    }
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
    if (typeof musicItem.id === "string") {
      musicItem = { ...musicItem, id: musicItem.id.replace("MUSIC_", "") };
    }
    const songQualities = ensureQualities(musicItem.qualities);
    if (!songQualities[quality]) {
      const available = Object.keys(songQualities);
      if (available.length)
        quality = available.includes("flac")
          ? "flac"
          : available.includes("320k")
            ? "320k"
            : available[0];
    }
    try {
      const result = await requestMusicUrl(musicItem, quality, sdk);
      return typeof result === "string" ? { url: result, quality } : result;
    } catch (error) {
      sdk.log.error(`[酷我] API获取播放链接失败: ${error.message}`);
      return null;
    }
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
  return {
    search,
    identify,
    entity: (entity) => entityKind(entity) === "artist" ? getArtistInfo(entity) : getMusicInfo(entity),
    collection: async (entity) => {
      const snapshot = importedSnapshot(entity);
      if (snapshot) return snapshot.entity;
      if (entityKind(entity) === "artist") return getArtistInfo(entity);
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
  recognition: {identify: async ({payload},sdk) => operations(sdk).identify(payload)},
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
      source: "kw",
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
      const page = await handler({ ...request, cursor }, sdk);
      if (page.nextCursor != null) {
        page.nextCursor = "v2c:" + JSON.stringify({ binding, cursor: page.nextCursor });
      }
      return page;
    };
  }
}
bindPageHandlers();
module.exports = { manifest, handlers };
