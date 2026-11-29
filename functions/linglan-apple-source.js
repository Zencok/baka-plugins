/** Build-time V2 Apple source injection. No legacy executor is shipped. */
function generateLinglanAppleSource(config, key, updateUrl) {
  const base = new URL(config.url);
  if (base.protocol !== 'https:' || base.username || base.password || base.search || base.hash ||
      !['', '/', '/api/music', '/api/music/'].includes(base.pathname)) {
    throw new Error('Invalid Linglan Apple API origin');
  }
  return 'const API_URL = ' + JSON.stringify(base.origin) + ';\n' +
    'const API_KEY = ' + JSON.stringify(key) + ';\n' +
    'const UPDATE_URL = ' + JSON.stringify(updateUrl) + ';\n' +
    createAppleMusicSourceCallbacks.toString() + '\n';
}

// Source protocol adapted from 聆澜 Apple Music 0.2.0 (MIT).
// Original author: 聆澜. Only source configuration and private API callbacks are injected.
function createAppleMusicSourceCallbacks() {
  const qualities = ['128k', '320k', 'flac', 'flac24bit', 'hires'];
  const publicKey = 'skd://itunes.apple.com/P000000000/s1/e1';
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
  function business(value, area) {
    const root = json(value, area);
    if (root.code != null) {
      const code = Number(root.code);
      if (!Number.isFinite(code) || (code !== 0 && (code < 200 || code >= 300))) {
        throw statusFailure(Number.isFinite(code) ? code : 500, area);
      }
    }
    if (root.success === false || root.error || (Array.isArray(root.errors) && root.errors.length)) {
      throw failure(area + ' request was rejected');
    }
    const payload = root.data ?? root;
    if (!object(payload)) throw failure(area + ' response is invalid');
    return payload;
  }
  function endpoint(value) {
    let path = text(value) || '/api/music/key';
    if (path.startsWith(API_URL + '/')) path = path.slice(API_URL.length);
    // Test the raw path before URL normalization can erase traversal segments.
    if (path.length > 2048 || !/^\/api\/music\/[a-zA-Z0-9/_-]+$/.test(path) || path.includes('//')) {
      throw failure('Apple Music key endpoint is invalid');
    }
    return path;
  }
  async function sourceRequest(sdk, path, body, query) {
    if (!text(API_KEY).trim()) throw failure('Linglan source key is required', 'authentication_required');
    const url = new URL(endpoint(path), API_URL);
    for (const name of Object.keys(query || {})) url.searchParams.set(name, String(query[name]));
    const response = await http(sdk, {
      url: url.href, method: body == null ? 'GET' : 'POST',
      headers: { Accept: 'application/json', 'x-api-key': API_KEY,
        ...(body == null ? {} : { 'Content-Type': 'application/json' }) },
      ...(body == null ? {} : { body: JSON.stringify(body) }),
      responseType: 'json', timeoutMs: path === '/api/music/lyric' ? 35000 : 30000,
      maxRedirects: 0,
    }, 'Linglan Apple Music');
    if (response.status < 200 || response.status >= 300) throw statusFailure(response.status, 'Linglan Apple Music');
    return business(response.body, 'Linglan Apple Music');
  }
  function resourceId(value, numeric = false) {
    const id = typeof value === 'number' && Number.isSafeInteger(value) ? String(value) : text(value);
    if (!(numeric ? /^[1-9]\d{0,31}$/.test(id) : /^[a-zA-Z0-9][a-zA-Z0-9._:-]{0,199}$/.test(id))) {
      throw failure('Apple Music resource ID is invalid');
    }
    return id;
  }
  return {
    async mediaSource({ entity, quality }, sdk) {
      if (!qualities.includes(quality)) throw failure('Unsupported Apple Music quality');
      const id = resourceId(entity.id, true);
      const source = await sourceRequest(sdk, '/api/music/url', null, { source: 'am', songId: id, quality });
      return {
        url: source.url ?? source.hlsPlaylistUrl ?? source.hls_playlist_url ?? source.m3u8,
        adamId: resourceId(source.adamId ?? source.adam_id ?? id, true),
        keyEndpoint: endpoint(source.keyEndpoint ?? source.key_endpoint),
        ...(source.quality == null ? {} : { quality: source.quality }),
        ...(source.codec == null ? {} : { codec: source.codec }),
        ...(source.audioGroup == null ? {} : { audioGroup: source.audioGroup }),
      };
    },
    async license({ payload }, sdk) {
      if (!object(payload) || text(payload.uri).length > 2048 || !/^skd:\/\/itunes\.apple\.com\/[^\s?#\\]+$/.test(text(payload.uri))) {
        throw failure('Apple Music segment key identifier is invalid');
      }
      const path = endpoint(payload.keyEndpoint);
      const musicId = payload.uri === publicKey ? '0' : resourceId(payload.adamId, true);
      const template = await sourceRequest(sdk, path, { source: 'am', musicId, uri: payload.uri });
      if (!text(template.ctx) || !text(template.state)) throw failure('Apple Music key template is invalid');
      return template;
    },
    async lyricFallback(entity, sdk) {
      if (!text(API_KEY).trim()) return '';
      const id = resourceId(entity.id, true);
      const result = await sourceRequest(sdk, '/api/music/lyric', { source: 'am', musicId: id });
      return text(result.lyric ?? result.ttml);
    },
  };
}

module.exports = { generateLinglanAppleSource };
