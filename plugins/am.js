// @baka-provider 2
// {{REQUEST_HANDLER}}

"use strict";

const manifest = {
  apiVersion: 2,
  kind: "provider",
  sourceId: "am.v1",
  id: "cc.baka.am",
  name: "Apple Music",
  version: "1.0.5",
  srcUrl: typeof UPDATE_URL === "string" ? UPDATE_URL : "",
  author: "BakaMusic",
  description: "Apple Music 音源",
  primaryKey: ["id"],
  supportedSearchType: ["music", "album", "artist", "lyric"],
  supportedQualities: ["320k", "flac", "hires", "dolby"],
  capabilities: [
    "search",
    "collections.get",
    "collections.members",
    "discovery.playlists",
    "discovery.charts",
    "discovery.searchSuggestions",
    "media.prepare",
    "media.resolve",
    "media.license",
    "lyrics.get",
  ],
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

// Apple public HTTP and HLS selection stay in the template; native owns playback.
// Business protocol adapted from 聆澜 Apple Music 0.2.0 (MIT), author 聆澜.
function configureAppleMusicDirectProvider(manifest, handlers, sourceCallbacks) {
  const qualities = manifest.supportedQualities.slice();
  const appleOrigin = 'https://music.apple.com';
  const catalogOrigin = 'https://amp-api.music.apple.com';
  const catalogBase = '/v1/catalog/cn/';
  const userAgent = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0 Safari/537.36';
  let cachedToken = null;
  let inflightToken = null;

  function text(value) { return typeof value === 'string' ? value : ''; }
  function object(value) { return !!value && typeof value === 'object' && !Array.isArray(value); }
  function failure(message, code) {
    return Object.assign(new Error(message), code ? { code } : {});
  }
  function statusFailure(status, area) {
    const code = status === 401 || status === 403 ? 'authentication_required' :
      status === 429 ? 'rate_limited' : status >= 500 ? 'temporary_unavailable' : undefined;
    return failure(area + ' request failed (' + status + ')', code);
  }
  async function http(sdk, request, area) {
    let response;
    try { response = await sdk.http.request(request); }
    catch (_) { throw failure(area + ' request failed; please retry', 'temporary_unavailable'); }
    if (!response || !Number.isInteger(response.status)) throw failure(area + ' response is invalid');
    return response;
  }
  function json(value, area) {
    if (typeof value === 'string') {
      try { value = JSON.parse(value); }
      catch (_) { throw failure(area + ' returned invalid JSON'); }
    }
    if (!object(value)) throw failure(area + ' response is invalid');
    return value;
  }
  function httpsUrl(value, base) {
    if (!text(value) || value.length > 8192 || /[\s\\\u0000-\u001f]/.test(value) || value.startsWith('//')) {
      throw failure('Apple Music playlist URL is invalid');
    }
    let url;
    try { url = base ? new URL(value, base) : new URL(value); }
    catch (_) { throw failure('Apple Music playlist URL is invalid'); }
    if (url.protocol !== 'https:' || !url.hostname || url.username || url.password || url.hash) {
      throw failure('Apple Music playlist URL is invalid');
    }
    return url.href;
  }
  async function webText(sdk, path, timeoutMs) {
    let current = new URL(path, appleOrigin).href;
    const seen = new Set();
    for (let redirects = 0; redirects <= 3; redirects++) {
      if (seen.has(current)) throw failure('Apple Music web redirect contains a loop');
      seen.add(current);
      const response = await http(sdk, {
        url: current, method: 'GET', headers: {
          'User-Agent': userAgent, Accept: 'text/html,application/javascript,*/*',
        }, responseType: 'text', timeoutMs, maxRedirects: 0,
      }, 'Apple Music web');
      if ([301, 302, 303, 307, 308].includes(response.status)) {
        if (redirects === 3) throw failure('Apple Music web redirect limit exceeded');
        const headers = object(response.headers) ? response.headers : {};
        const name = Object.keys(headers).find(value => value.toLowerCase() === 'location');
        const location = name == null ? '' : text(headers[name]);
        if (!location || location.length > 8192 || /[\\\u0000-\u0020]/.test(location)) {
          throw failure('Apple Music web redirect destination is invalid');
        }
        let target;
        try { target = new URL(location, current); }
        catch (_) { throw failure('Apple Music web redirect destination is invalid'); }
        if (target.protocol !== 'https:' || target.origin !== appleOrigin || target.username || target.password) {
          throw failure('Apple Music web redirect must stay on the same HTTPS origin');
        }
        target.hash = '';
        current = target.href;
        continue;
      }
      if (response.status < 200 || response.status >= 300) throw statusFailure(response.status, 'Apple Music web');
      if (typeof response.body !== 'string') throw failure('Apple Music web response is invalid');
      return response.body;
    }
    throw failure('Apple Music web redirect limit exceeded');
  }
  async function developerToken(sdk) {
    if (cachedToken && cachedToken.expiresAt > Date.now()) return cachedToken.value;
    if (inflightToken) return inflightToken;
    inflightToken = (async () => {
      const html = await webText(sdk, '/cn/browse', 20000);
      const match = /<script\b[^>]*\bsrc=["'](\/assets\/index[^"'\s?#]+\.js)["']/i.exec(html);
      if (!match || !/^\/assets\/index[a-zA-Z0-9._~/-]+\.js$/.test(match[1]) || match[1].includes('..')) {
        throw failure('Cannot locate the Apple Music catalog script');
      }
      const script = await webText(sdk, match[1], 30000);
      const tokens = script.match(/eyJ[A-Za-z0-9_-]+\.eyJ[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+/g) || [];
      if (!tokens.length) throw failure('Cannot obtain the Apple Music catalog token');
      const preferred = tokens.find(token => {
        try {
          let data = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/');
          data += '='.repeat((4 - data.length % 4) % 4);
          const payload = JSON.parse(sdk.bytes.decode(sdk.bytes.encode(data, 'base64'), 'utf8'));
          return payload && payload.iss === 'AMPWebPlay';
        } catch (_) { return false; }
      });
      const value = preferred || tokens[0];
      cachedToken = { value, expiresAt: Date.now() + 45 * 60 * 1000 };
      return value;
    })();
    try { return await inflightToken; }
    finally { inflightToken = null; }
  }
  function catalogUrl(path) {
    const rawPath = text(path).split('?')[0];
    if (!text(path) || /[\\\u0000-\u0020#]/.test(path) || rawPath.includes('..') ||
        /%2e|%2f|%5c/i.test(rawPath) || path.startsWith('//')) {
      throw failure('Apple Music catalog path is invalid');
    }
    let url;
    try { url = new URL(path, catalogOrigin); }
    catch (_) { throw failure('Apple Music catalog path is invalid'); }
    if (url.origin !== catalogOrigin || url.username || url.password ||
        !url.pathname.startsWith(catalogBase) || /%2e|%2f|%5c/i.test(url.pathname)) {
      throw failure('Apple Music catalog path is invalid');
    }
    return url;
  }
  async function catalogGet(sdk, path, query = {}) {
    const url = catalogUrl(path);
    for (const name of Object.keys(query)) url.searchParams.set(name, String(query[name]));
    const token = await developerToken(sdk);
    const response = await http(sdk, {
      url: url.href, method: 'GET', headers: {
        Authorization: 'Bearer ' + token, Origin: appleOrigin, Referer: appleOrigin + '/',
        'User-Agent': userAgent,
      }, responseType: 'json', timeoutMs: 20000, maxRedirects: 0,
    }, 'Apple Music catalog');
    if (response.status === 401 || response.status === 403) {
      cachedToken = null;
      throw failure('Apple Music catalog token expired; please retry', 'signature_expired');
    }
    if (response.status < 200 || response.status >= 300) throw statusFailure(response.status, 'Apple Music catalog');
    const root = json(response.body, 'Apple Music catalog');
    if ((Array.isArray(root.errors) && root.errors.length) || root.error) throw failure('Apple Music catalog request was rejected');
    return root;
  }
  function resourceId(value, numeric = false) {
    const id = typeof value === 'number' && Number.isSafeInteger(value) ? String(value) : text(value);
    if (!(numeric ? /^[1-9]\d{0,31}$/.test(id) : /^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,199}$/.test(id))) {
      throw failure('Apple Music resource ID is invalid');
    }
    return id;
  }
  function attributes(row) {
    if (!object(row) || !object(row.attributes)) throw failure('Apple Music catalog resource is invalid');
    resourceId(row.id);
    return row.attributes;
  }
  function artwork(value) {
    return text(object(value) ? value.url : value).replace(/\{w\}|\{h\}|\{size\}/g, '600').replace(/\{f\}/g, 'jpg');
  }
  function count(value) {
    if (!(typeof value === 'number' || typeof value === 'string' && /^\d+$/.test(value.trim()))) return undefined;
    return Number.isSafeInteger(Number(value)) && Number(value) >= 0 ? Number(value) : undefined;
  }
  function relationship(row, name) {
    return object(row.relationships) && object(row.relationships[name]) ? row.relationships[name] : null;
  }
  function savedMetadata(row) {
    return { attributes: row.attributes, ...(object(row.relationships) ? { relationships: row.relationships } : {}) };
  }
  function song(row) {
    const a = attributes(row);
    resourceId(row.id, true);
    if (!text(a.name)) throw failure('Apple Music song title is missing');
    const artistRows = relationship(row, 'artists');
    const albumRows = relationship(row, 'albums');
    const artists = artistRows && Array.isArray(artistRows.data) ? artistRows.data.map(artist => {
      const info = object(artist.attributes) ? artist.attributes : {};
      return { id: artist.id, name: text(info.name), ...(info.artwork ? { avatar: artwork(info.artwork) } : {}) };
    }) : text(a.artistName).split(/\s*,\s*/).filter(Boolean).map(name => ({ name }));
    const album = albumRows && Array.isArray(albumRows.data) ? albumRows.data[0] : null;
    const duration = a.durationInMillis == null || a.durationInMillis === '' ? NaN : Number(a.durationInMillis);
    return {
      id: row.id, type: 'music', title: a.name, artist: text(a.artistName) || artists.map(item => item.name).join(', '),
      singerList: artists, album: text(a.albumName), ...(album ? { album_id: album.id } : {}),
      artwork: artwork(a.artwork), ...(Number.isFinite(duration) && duration >= 0 ? { duration: duration / 1000 } : {}),
      qualities: Object.fromEntries(qualities.map(quality => [quality, {}])),
      ...(a.releaseDate ? { publishTime: a.releaseDate } : {}),
      ...(a.trackNumber != null ? { trackNumber: a.trackNumber } : {}),
      ...(a.discNumber != null ? { discNumber: a.discNumber } : {}),
      ...(a.isrc ? { isrc: a.isrc } : {}),
      providerData: { appleCatalog: savedMetadata(row) },
    };
  }
  function collection(row, type) {
    const a = attributes(row);
    if (!text(a.name)) throw failure('Apple Music collection title is missing');
    const total = count(a.trackCount);
    return {
      id: row.id, type, title: a.name, name: a.name, artist: text(a.artistName || a.curatorName),
      artwork: artwork(a.artwork), ...(type === 'artist' ? { avatar: artwork(a.artwork) } : {}),
      description: text(object(a.description) ? a.description.standard || a.description.short : a.description),
      ...(total == null ? {} : { worksNum: total }),
      ...(a.curatorName ? { author: a.curatorName } : {}),
      providerData: { appleCatalog: savedMetadata(row) },
    };
  }
  function dataRows(root) {
    if (!object(root) || !Array.isArray(root.data)) throw failure('Apple Music catalog list is invalid');
    return root.data;
  }
  function firstResource(root) {
    const row = dataRows(root)[0];
    if (!row) throw failure('Apple Music collection is unavailable');
    return row;
  }
  function nextOffset(next, offset, length) {
    if (next == null || next === '') return null;
    if (typeof next !== 'string') throw failure('Apple Music pagination is invalid');
    const url = catalogUrl(next);
    const raw = url.searchParams.get('offset');
    const result = raw == null ? offset + length : Number(raw);
    if (!length || !Number.isSafeInteger(result) || result !== offset + length || result > 1000000) {
      throw failure('Apple Music pagination did not advance', 'temporary_unavailable');
    }
    return result;
  }
  function offsetPage(root, request, sdk, mapper, limit, total, completeOnShort = true) {
    const rows = dataRows(root);
    const state = pageState(request.cursor);
    if (rows.length > limit) throw failure('Apple Music catalog exceeded the requested page size');
    const fingerprint = sdk.crypto.hash('sha256', sdk.bytes.encode(JSON.stringify(rows.map(row => row.id))));
    if (rows.length && state.linglanLast === fingerprint) throw failure('Apple Music pagination repeated a page', 'temporary_unavailable');
    const end = state.offset + rows.length;
    if (total != null && (end > total || (!rows.length && state.offset < total))) {
      throw failure('Apple Music collection total is inconsistent', 'temporary_unavailable');
    }
    const next = nextOffset(root.next, state.offset, rows.length);
    const more = next != null || (total != null ? end < total : completeOnShort && rows.length === limit);
    if (more && !rows.length) throw failure('Apple Music pagination returned an empty continuing page', 'temporary_unavailable');
    let cursor = null;
    if (more) {
      if (end > 1000000) throw failure('Apple Music collection exceeds the supported pagination range');
      const value = JSON.parse(decodeURIComponent(pageCursor(1, end).slice(3)));
      value.linglanLast = fingerprint;
      cursor = 'v2:' + encodeURIComponent(JSON.stringify(value));
    }
    return { items: rows.map(mapper), nextCursor: cursor, ...(total == null ? {} : { total }) };
  }
  function chartGroups(root, type) {
    if (!object(root.results) || !Array.isArray(root.results[type])) throw failure('Apple Music charts response is invalid');
    return root.results[type];
  }
  function chartEntity(group) {
    if (!object(group) || !Array.isArray(group.data)) throw failure('Apple Music chart is invalid');
    const chart = resourceId(group.chart || 'most-played');
    if (!/^[a-zA-Z0-9_-]+$/.test(chart)) throw failure('Apple Music chart ID is invalid');
    return { id: 'cn:' + chart, type: 'chart', title: text(group.name) || chart,
      ...(group.data[0] && group.data[0].attributes ? { artwork: artwork(group.data[0].attributes.artwork) } : {}) };
  }
  function chartName(entity) {
    const match = /^cn:([a-zA-Z0-9_-]+)$/.exec(text(entity.id));
    if (!match) throw failure('Apple Music chart ID is invalid');
    return match[1];
  }
  async function collectionGet(entity, sdk, includeMembers = false) {
    const type = entityKind(entity);
    if (type === 'chart') {
      const name = chartName(entity);
      const root = await catalogGet(sdk, catalogBase + 'charts', { types: 'songs', chart: name, limit: 50 });
      const group = chartGroups(root, 'songs').find(value => value.chart === name);
      if (!group) throw failure('Apple Music chart is unavailable');
      return { entity: { ...entity, ...chartEntity(group) } };
    }
    const names = { sheet: 'playlists', album: 'albums', artist: 'artists' };
    if (!names[type]) throw failure('Unsupported Apple Music collection kind');
    const id = resourceId(entity.id, type !== 'sheet');
    const relation = type === 'artist' ? 'songs' : 'tracks';
    const path = catalogBase + names[type] + '/' + encodeURIComponent(id);
    const row = firstResource(await catalogGet(sdk, path, includeMembers && type !== 'sheet' ? { include: relation } : {}));
    if (String(row.id) !== id) throw failure('Apple Music returned a different collection');
    return { entity: { ...entity, ...collection(row, type) }, row, path, relation };
  }
  async function members(request, sdk) {
    const type = entityKind(request.entity);
    if ((type === 'album' || type === 'artist') && typeof sourceCallbacks.members === 'function') {
      return sourceCallbacks.members(request, sdk);
    }
    if (request.kind && request.kind !== 'music') {
      throw failure('Unsupported Apple Music collection member kind');
    }
    const state = pageState(request.cursor);
    const limit = pageLimit(request);
    if (type === 'chart') {
      const name = chartName(request.entity);
      const root = await catalogGet(sdk, catalogBase + 'charts', { types: 'songs', chart: name, limit, offset: state.offset });
      const group = chartGroups(root, 'songs').find(value => value.chart === name);
      if (!group) throw failure('Apple Music chart is unavailable');
      return { ...offsetPage(group, request, sdk, song, limit, count(group.meta && group.meta.total)), entity: chartEntity(group) };
    }
    const info = await collectionGet(request.entity, sdk, true);
    let root;
    if (type === 'sheet') {
      root = await catalogGet(sdk, info.path + '/tracks', { offset: state.offset, limit });
    } else {
      const group = relationship(info.row, info.relation);
      if (!group || !Array.isArray(group.data)) throw failure('Apple Music collection members are unavailable');
      if (info.entity.worksNum != null && (group.data.length > info.entity.worksNum ||
          !group.next && group.data.length !== info.entity.worksNum)) {
        throw failure('Apple Music collection total is inconsistent', 'temporary_unavailable');
      }
      if (state.offset < group.data.length || !group.next) {
        if (state.offset > group.data.length) throw failure('Apple Music collection cursor is invalid');
        const end = Math.min(group.data.length, state.offset + limit);
        const items = group.data.slice(state.offset, end).map(song);
        if (end < group.data.length || group.next) {
          if (!items.length) throw failure('Apple Music pagination did not advance', 'temporary_unavailable');
          return { items, nextCursor: pageCursor(1, end), entity: info.entity,
            ...(info.entity.worksNum == null ? {} : { total: info.entity.worksNum }) };
        }
        return { items, nextCursor: null, entity: info.entity,
          ...(info.entity.worksNum == null ? {} : { total: info.entity.worksNum }) };
      }
      const next = catalogUrl(group.next);
      if (!next.pathname.startsWith(info.path + '/')) throw failure('Apple Music collection pagination path is invalid');
      root = await catalogGet(sdk, next.href, { offset: state.offset, limit });
    }
    const total = count(root.meta && root.meta.total) ?? info.entity.worksNum;
    return { ...offsetPage(root, request, sdk, song, limit, total), entity: info.entity };
  }
  async function playlistUrl(sdk, initialUrl, codec) {
    let current = httpsUrl(initialUrl);
    const seen = new Set();
    for (let depth = 0; depth < 4; depth++) {
      if (seen.has(current)) throw failure('Apple Music playlist contains a loop');
      seen.add(current);
      const response = await http(sdk, {
        url: current, method: 'GET', headers: { Accept: 'application/vnd.apple.mpegurl, application/x-mpegURL, */*' },
        responseType: 'text', timeoutMs: 20000, maxRedirects: 0,
      }, 'Apple Music playlist');
      if (response.status < 200 || response.status >= 300) throw statusFailure(response.status, 'Apple Music playlist');
      if (typeof response.body !== 'string' || response.body.length > 1024 * 1024) throw failure('Apple Music playlist response is invalid');
      const body = response.body.replace(/^\uFEFF/, '').trim();
      if (!body.startsWith('#EXTM3U')) throw failure('Apple Music returned an invalid HLS playlist');
      const lines = body.split(/\r?\n/).map(value => value.trim());
      const variants = [];
      for (let index = 0; index < lines.length; index++) {
        if (!lines[index].startsWith('#EXT-X-STREAM-INF:')) continue;
        const attributes = lines[index].slice('#EXT-X-STREAM-INF:'.length);
        const match = /(?:^|,)CODECS=("[^"]*"|[^,]*)/.exec(attributes);
        const uri = lines[index + 1];
        if (!uri || uri.startsWith('#')) throw failure('Apple Music master playlist has an invalid variant');
        variants.push({ url: httpsUrl(uri, current), alac: !!match && match[1].replace(/^"|"$/g, '').toLowerCase().split(',').some(value => value.trim() === 'alac') });
      }
      if (variants.length) {
        const wantsAlac = text(codec).toLowerCase() === 'alac';
        current = (variants.find(value => value.alac === wantsAlac) || variants[0]).url;
        continue;
      }
      if (/#EXT-X-(?:STREAM-INF|I-FRAME-STREAM-INF|MEDIA):/.test(body) ||
          !/^#EXT-X-ENDLIST\s*$/m.test(body) || !/^#EXT-X-BYTERANGE:/m.test(body) ||
          !/^#EXT-X-KEY:[^\r\n]*\bMETHOD=SAMPLE-AES(?:,|$)/m.test(body)) {
        throw failure('Apple Music requires a byte-range VOD SAMPLE-AES media playlist');
      }
      return current;
    }
    throw failure('Apple Music playlist nesting limit exceeded');
  }
  async function resolve({ entity, quality }, sdk) {
    const selected = quality == null ? 'hires' : quality;
    if (!qualities.includes(selected)) throw failure('Unsupported Apple Music quality');
    const id = resourceId(entity.id, true);
    const source = await sourceCallbacks.mediaSource({ entity, quality: selected }, sdk);
    if (!object(source)) throw failure('Apple Music source response is invalid');
    const adamId = resourceId(source.adamId ?? id, true);
    const keyEndpoint = text(source.keyEndpoint);
    if (!keyEndpoint || keyEndpoint.length > 2048) throw failure('Apple Music key endpoint is invalid');
    if (text(source.codec).length > 64 || text(source.audioGroup).length > 256) throw failure('Apple Music codec metadata is invalid');
    const finalUrl = await playlistUrl(sdk, source.url, source.codec);
    return {
      type: 'apple-hls', ...(qualities.includes(source.quality) ? { quality: source.quality } : {}),
      appleMusic: { version: 1, playlistUrl: finalUrl, adamId, keyEndpoint,
        ...(text(source.codec) ? { codec: source.codec } : {}),
        ...(text(source.audioGroup) ? { audioGroup: source.audioGroup } : {}) },
    };
  }

  // Source catalog handlers take priority; official handlers fill missing capabilities.
  manifest.supportedSearchType = ['music', ...(typeof sourceCallbacks.search === 'function' ? ['album', 'artist'] : []), 'lyric'];
  handlers.search = async (request, sdk) => {
    if (request.kind && !manifest.supportedSearchType.includes(request.kind)) throw failure('Unsupported Apple Music search kind');
    if (typeof sourceCallbacks.search === 'function') return sourceCallbacks.search(request, sdk);
    const query = text(request.query).trim();
    if (!query) return { items: [], nextCursor: null };
    const limit = Math.min(25, pageLimit(request));
    const offset = pageState(request.cursor).offset;
    const root = await catalogGet(sdk, catalogBase + 'search', { term: query, types: 'songs', limit, offset });
    if (!object(root.results)) throw failure('Apple Music search response is invalid');
    const group = root.results.songs;
    if (!object(group)) throw failure('Apple Music search response is invalid');
    return offsetPage(group, request, sdk, song, limit, count(group.meta && group.meta.total), false);
  };
  handlers.collections = {
    get: async (request, sdk) => {
      const type = entityKind(request.entity);
      if ((type === 'album' || type === 'artist') && typeof sourceCallbacks.collectionGet === 'function') {
        return sourceCallbacks.collectionGet(request, sdk);
      }
      return (await collectionGet(request.entity, sdk)).entity;
    },
    members,
  };
  handlers.discovery = {
    searchSuggestions: async (request, sdk) => {
      const query = text(request.query).trim();
      if (!query) return { items: [], nextCursor: null };
      const state = pageState(request.cursor);
      const root = await catalogGet(sdk, catalogBase + 'search/suggestions', { term: query, kinds: 'terms', limit: 10 });
      if (!object(root.results) || !Array.isArray(root.results.suggestions)) {
        throw failure('Apple Music search suggestions response is invalid');
      }
      const items = root.results.suggestions.map(row => {
        if (!object(row)) throw failure('Apple Music search suggestion is invalid');
        return text(row.searchTerm ?? row.displayTerm);
      }).filter(value => value.trim()).slice(0, 10);
      const fingerprint = sdk.crypto.hash('sha256', sdk.bytes.encode(JSON.stringify(items)));
      if (state.offset > 0 && state.appleSuggestionsFingerprint !== fingerprint) {
        throw failure('Apple Music search suggestions changed during pagination', 'temporary_unavailable');
      }
      const page = pageResult({ data: items, isEnd: true, total: items.length }, request);
      if (page.nextCursor) {
        const next = pageState(page.nextCursor);
        next.appleSuggestionsFingerprint = fingerprint;
        page.nextCursor = 'v2:' + encodeURIComponent(JSON.stringify(next));
      }
      return page;
    },
    playlists: async (request, sdk) => {
      const state = pageState(request.cursor);
      const offset = state.linglanRemoteOffset ?? (state.upstreamPage - 1) * 25;
      if (!Number.isSafeInteger(offset) || offset < 0 || offset > 1000000) throw failure('Apple Music playlist cursor is invalid');
      const root = await catalogGet(sdk, catalogBase + 'charts', { types: 'playlists', limit: 25, offset });
      const groups = chartGroups(root, 'playlists');
      const rows = groups.flatMap(group => dataRows(group).map(row => collection(row, 'sheet')));
      const fingerprint = sdk.crypto.hash('sha256', sdk.bytes.encode(JSON.stringify(rows.map(row => row.id))));
      if (state.linglanRemoteFingerprint != null) {
        if (!/^[a-f0-9]{64}$/.test(state.linglanRemoteFingerprint) ||
            !Number.isSafeInteger(state.linglanFingerprintOffset) || state.linglanFingerprintOffset < 0 ||
            state.linglanFingerprintOffset > 1000000) {
          throw failure('Apple Music playlist cursor is invalid');
        }
        if (offset === state.linglanFingerprintOffset && fingerprint !== state.linglanRemoteFingerprint) {
          throw failure('Apple Music playlist page changed during pagination', 'temporary_unavailable');
        }
        if (offset !== state.linglanFingerprintOffset && rows.length && fingerprint === state.linglanRemoteFingerprint) {
          throw failure('Apple Music playlist pagination repeated a remote page', 'temporary_unavailable');
        }
      }
      const nextOffsets = new Set();
      for (const group of groups) {
        const next = nextOffset(group.next, offset, group.data.length);
        if (next != null) nextOffsets.add(next);
      }
      if (nextOffsets.size > 1) throw failure('Apple Music playlist chart pagination is inconsistent');
      const page = pageResult({ data: rows, isEnd: !nextOffsets.size }, request);
      if (page.nextCursor) {
        const next = pageState(page.nextCursor);
        next.linglanRemoteOffset = next.upstreamPage === state.upstreamPage ? offset : [...nextOffsets][0];
        next.linglanRemoteFingerprint = fingerprint;
        next.linglanFingerprintOffset = offset;
        page.nextCursor = 'v2:' + encodeURIComponent(JSON.stringify(next));
      }
      return page;
    },
    charts: async (request, sdk) => {
      const root = await catalogGet(sdk, catalogBase + 'charts', { types: 'songs', limit: 50 });
      return pageResult({ data: chartGroups(root, 'songs').map(chartEntity), isEnd: true }, request);
    },
  };
  // A source may already return its complete native descriptor (Ikun).
  handlers.media.resolve = typeof sourceCallbacks.mediaSource === 'function' ? resolve : sourceCallbacks.resolve;
  handlers.media.license = async (request, sdk) => {
    const data = await sourceCallbacks.license(request, sdk);
    if (typeof data?.arch !== 'string' || data.arch.trim().toLowerCase() !== 'aes128cbc' ||
        typeof data.key !== 'string' || !data.key.trim() ||
        typeof data.iv !== 'string' || !data.iv.trim()) {
      throw failure('Apple Music AES key is invalid');
    }
    // Native playback validates Base64 and decoded lengths.
    return { arch: 'aes128cbc', key: data.key, iv: data.iv };
  };
  handlers.lyrics.get = sourceCallbacks.lyrics || (async ({ entity }, sdk) => {
    const id = resourceId(entity.id, true);
    let originalFailure;
    try {
      const root = await catalogGet(sdk, catalogBase + 'songs/' + encodeURIComponent(id), { include: 'lyrics' });
      const row = firstResource(root);
      const lyrics = relationship(row, 'lyrics');
      const ttml = lyrics && Array.isArray(lyrics.data) && lyrics.data[0] && text(lyrics.data[0].attributes && lyrics.data[0].attributes.ttml);
      if (ttml) return { rawLrc: ttml, ttml, format: 'ttml', translation: '', romanization: '' };
    } catch (error) { originalFailure = error; }
    const fallback = await sourceCallbacks.lyricFallback(entity, sdk);
    if (object(fallback)) {
      if (!text(fallback.rawLrc) && !text(fallback.ttml) && !text(fallback.chroma) && !text(fallback.chase) && originalFailure) throw originalFailure;
      return fallback;
    }
    const ttml = text(fallback);
    if (!ttml && originalFailure) throw originalFailure;
    return { rawLrc: ttml, ...(ttml ? { ttml, format: 'ttml' } : {}), translation: '', romanization: '' };
  });
}

function operations(sdk) {
  // Generic Apple Music adapter. Provider HTTP functions are injected at distribution.
  // HLS parsing, AES-128-CBC and audio decoding belong to Rust.
  const AM_PAGE_SIZE = 20;
  const AM_QUALITIES = ["320k", "flac", "hires", "dolby"];
  const AM_PUBLIC_KEY = "skd://itunes.apple.com/P000000000/s1/e1";

  function amText(value) {
    return typeof value === "string" ? value : "";
  }
  function amId(item) {
    const id = String((item && item.id) || "");
    if (!/^[1-9]\d*$/.test(id)) throw new Error("Apple Music：歌曲或作品 ID 无效");
    return id;
  }
  function amPage(page) {
    const value = Number(page == null ? 1 : page);
    if (!Number.isSafeInteger(value) || value < 1 || value > 10000)
      throw new Error("Apple Music：页码无效");
    return value;
  }
  function amEnvelope(value) {
    if (typeof value === "string") {
      try {
        value = JSON.parse(value);
      } catch (_) {
        throw new Error("Apple Music：服务响应无效");
      }
    }
    if (!value || Number(value.code) !== 200)
      throw new Error("Apple Music：请求失败，请检查音源 Key 或稍后重试");
    return value;
  }
  async function amPost(path, body) {
    try {
      return amEnvelope(await requestAppleMusicApi(path, body, sdk));
    } catch (_) {
      // Never expose transport errors: config and backend messages can contain credentials.
      throw new Error("Apple Music：请求失败，请检查音源 Key 或稍后重试");
    }
  }
  function amImage(value) {
    return amText(value)
      .replace(/\{w\}|\{h\}|\{size\}/g, "600")
      .replace(/\{f\}/g, "jpg");
  }
  function amDuration(raw) {
    if (raw.durationInMillis != null) {
      const ms = Number(raw.durationInMillis);
      return Number.isFinite(ms) && ms > 0 ? ms / 1000 : 0;
    }
    const value = raw.duration;
    if (typeof value === "string" && value.includes(":")) {
      const parts = value.split(":").map(Number);
      return parts.every((n) => Number.isFinite(n) && n >= 0)
        ? parts.reduce((a, b) => a * 60 + b, 0)
        : 0;
    }
    const n = Number(value);
    return Number.isFinite(n) && n > 0 ? (n > 1000 ? n / 1000 : n) : 0;
  }
  function amSong(raw) {
    const id = String(raw.songId || raw.id || "");
    const title = amText(raw.songName || raw.name || raw.title);
    if (!/^[1-9]\d*$/.test(id) || !title) return null;
    const singers = (Array.isArray(raw.artists) ? raw.artists : [])
      .filter((a) => a && a.name)
      .map((a) => ({ id: String(a.id || ""), name: a.name, avatar: amImage(a.cover) }));
    const qualities = {};
    for (const q of AM_QUALITIES) {
      if (raw.quality && Object.prototype.hasOwnProperty.call(raw.quality, q)) {
        const detail = raw.quality[q];
        qualities[q] =
          typeof detail === "object" && detail ? { ...detail } : { filesize: Number(detail) || 0 };
      }
    }
    if (!Object.keys(qualities).length) qualities["320k"] = {};
    return {
      id,
      title,
      artist: amText(raw.artistName || raw.artist) || singers.map((a) => a.name).join("、"),
      singerList: singers,
      album: amText(raw.albumName || raw.album),
      album_id: String(raw.albumId || ""),
      artwork: amImage(raw.coverUrl || raw.cover),
      duration: amDuration(raw),
      qualities,
    };
  }
  function amCollection(raw, type) {
    const id = String(raw.id || raw[type + "Id"] || "");
    const title = amText(raw.name || raw[type + "Name"] || raw.title);
    if (!/^[1-9]\d*$/.test(id) || !title) return null;
    return {
      id,
      title,
      name: title,
      artist: amText(raw.artistName || raw.artist),
      artwork: amImage(raw.coverUrl || raw.cover),
      description: amText(raw.description),
    };
  }
  function amRows(root, type) {
    return (Array.isArray(root.data) ? root.data : [])
      .filter((row) => row && typeof row === "object")
      .map((row) => (type === "music" ? amSong(row) : amCollection(row, type)))
      .filter(Boolean);
  }
  function amResult(root, type) {
    const result = { isEnd: root.hasNext !== true, data: amRows(root, type) };
    const total = Number(root.total);
    if (root.total != null && Number.isSafeInteger(total) && total >= 0) result.total = total;
    return result;
  }
  function amKeyEndpoint(value) {
    let path = amText(value) || "/music/key";
    const origin = typeof API_URL === "string" ? API_URL.replace(/\/$/, "") : "";
    if (path.startsWith(origin + "/")) path = path.slice(origin.length);
    // Credentials may only go to this source's API, never to a playlist key URI.
    if ((path !== "/app/key" && !/^\/music\/[a-zA-Z0-9/_-]+$/.test(path)) || path.includes("//")) {
      throw new Error("Apple Music：解密接口地址无效");
    }
    return path;
  }

  async function search(query, page = 1, type = "music") {
    const kinds = { music: "song", lyric: "song", album: "album", artist: "artist" };
    if (!kinds[type] || !amText(query).trim()) return { isEnd: true, data: [] };
    const root = await amPost("/music/search", {
      source: "am",
      keyword: query.trim(),
      type: kinds[type],
      page: amPage(page),
      limit: AM_PAGE_SIZE,
    });
    return amResult(root, type === "lyric" ? "music" : type);
  }

  async function getAlbumInfo(item, page = 1) {
    const root = await amPost("/music/album", {
      source: "am",
      musicId: amId(item),
      page: amPage(page),
      limit: 100,
    });
    return {
      isEnd: root.hasNext !== true,
      albumItem: (root.info && amCollection(root.info, "album")) || item,
      musicList: amRows(root, "music"),
    };
  }

  async function getArtistWorks(item, page = 1, type = "music") {
    if (type !== "music" && type !== "album") return { isEnd: true, data: [] };
    return amResult(
      await amPost("/music/artist", {
        source: "am",
        musicId: amId(item),
        view: type === "music" ? "songs" : "albums",
        page: amPage(page),
        limit: AM_PAGE_SIZE,
      }),
      type,
    );
  }

  async function getLyric(item) {
    const root = await amPost("/music/lyric", { source: "am", musicId: amId(item) });
    const data = root.data || {};
    // Keep original TTML, translations and vocal/timing metadata for native parsing.
    const ttml = amText(data.ttml);
    return {
      rawLrc: ttml || amText(data.chroma) || amText(data.chase) || amText(data.lyric),
      ...(ttml ? { format: "ttml" } : {}),
      translation: amText(data.trans),
      romanization: amText(data.roma),
      ttml,
      chroma: amText(data.chroma),
      chase: amText(data.chase),
    };
  }

  async function getMediaSource(item, quality = "320k") {
    if (!AM_QUALITIES.includes(quality)) throw new Error("Apple Music：不支持此音质");
    let root;
    try {
      root = amEnvelope(await requestMusicUrl(item, quality, sdk));
    } catch (_) {
      throw new Error("Apple Music：取流失败，请检查音源 Key 或稍后重试");
    }
    if (!/^https:\/\//i.test(amText(root.url))) throw new Error("Apple Music：播放地址无效");
    const adamId = String(root.adamId || amId(item));
    if (!/^[1-9]\d*$/.test(adamId)) throw new Error("Apple Music：返回的歌曲 ID 无效");
    // Deliberately no top-level url: older hosts must not play encrypted HLS as plaintext.
    return {
      type: "apple-hls",
      quality,
      appleMusic: {
        version: 1,
        playlistUrl: root.url,
        adamId,
        keyEndpoint: amKeyEndpoint(root.keyEndpoint),
        codec: amText(root.codec),
        audioGroup: amText(root.audioGroup),
      },
      ...(Number(root._cacheTTL) > 0
        ? { expiresAt: Math.floor(Date.now() / 1000) + Number(root._cacheTTL) }
        : {}),
    };
  }

  async function getAppleMusicKey(request) {
    if (!request || !/^skd:\/\/itunes\.apple\.com\/[^\s?#]+$/.test(amText(request.uri))) {
      throw new Error("Apple Music：分片密钥标识无效");
    }
    const musicId = request.uri === AM_PUBLIC_KEY ? "0" : amId({ id: request.adamId });
    const root = await amPost(amKeyEndpoint(request.keyEndpoint), {
      source: "am",
      musicId,
      uri: request.uri,
    });
    return root.data;
  }

  return { search, getAlbumInfo, getArtistWorks, getLyric, getMediaSource, getAppleMusicKey };
}

const handlers = {
  search: async (request, sdk) =>
    pageResult(
      await operations(sdk).search(request.query, pageNumber(request.cursor), request.kind),
      request,
    ),
  collections: {
    get: async ({ entity }, sdk) =>
      entityKind(entity) === "artist"
        ? entity
        : { ...entity, ...(await operations(sdk).getAlbumInfo(entity)).albumItem },
    members: async (request, sdk) =>
      pageResult(
        await (entityKind(request.entity) === "artist"
          ? operations(sdk).getArtistWorks(request.entity, pageNumber(request.cursor), request.kind)
          : operations(sdk).getAlbumInfo(request.entity, pageNumber(request.cursor))),
        request,
      ),
  },
  media: {
    prepare: async ({ entity, quality }) => ({
      protocol: "lx",
      source: "am",
      musicInfo: { ...entity, songmid: entity.id },
      quality,
    }),
    resolve: async ({ entity, quality }, sdk) =>
      operations(sdk).getMediaSource(entity, quality || "320k"),
    license: async ({ payload }, sdk) => operations(sdk).getAppleMusicKey(payload),
  },
  lyrics: { get: async ({ entity }, sdk) => operations(sdk).getLyric(entity) },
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
        sort: request.sort,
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
// Sources supply private callbacks; official Apple capabilities always initialize once.
// The default callbacks retain Ikun's source catalog and complete native media contract.
const appleSourceCallbacks = typeof createAppleMusicSourceCallbacks === "function"
  ? createAppleMusicSourceCallbacks()
  : {
      search: handlers.search,
      collectionGet: handlers.collections.get,
      members: handlers.collections.members,
      resolve: handlers.media.resolve,
      license: handlers.media.license,
      lyrics: handlers.lyrics.get,
    };
configureAppleMusicDirectProvider(manifest, handlers, appleSourceCallbacks);
bindPageHandlers();
module.exports = { manifest, handlers };
