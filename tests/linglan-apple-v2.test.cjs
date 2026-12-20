const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const crypto = require('node:crypto');
const http = require('node:http');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const run = promisify(execFile);
const v1 = require('../functions/plugin');
const v2 = require('../functions/v2-plugin');
const subscription1 = require('../functions/subscription');
const subscription2 = require('../functions/v2-subscription');
const { SOURCE_CONFIG } = require('../functions/source-config');

const probe = process.env.BAKA_V2_PROBE;
const card = 'fixture-linglan-$&-card&only';
const qualities = ['128k', '320k', 'flac', 'flac24bit', 'hires'];
const serviceOrigin = new URL(SOURCE_CONFIG.linglan.url).origin;
const ikunOrigin = new URL(SOURCE_CONFIG.ikun.url).origin;
const ikunQualities = ['320k', 'flac', 'hires', 'dolby'];
const publicUri = 'skd://itunes.apple.com/P000000000/s1/e1';
const trackUri = 'skd://itunes.apple.com/P123/s1/e1';
const plain = value => JSON.parse(JSON.stringify(value));
const lowerHeaders = headers => Object.fromEntries(Object.entries(headers || {})
  .map(([key, value]) => [key.toLowerCase(), value]));
const jwt = issuer => ['eyJhbGciOiJIUzI1NiJ9', Buffer.from(JSON.stringify({ iss: issuer })).toString('base64url'), 'fixture-signature'].join('.');
const token = jwt('AMPWebPlay');
const ttml = '<tt xmlns="http://www.w3.org/ns/ttml"><body><p begin="00:01.000" end="00:02.000">Fixture lyrics</p></body></tt>';
// Synthetic AES data exercises transport only.
const template = { arch: 'aes128cbc', key: 'AAECAwQFBgcICQoLDA0ODw==', iv: 'Dw4NDAsKCQgHBgUEAwIBAA==' };
const mediaPlaylist = '#EXTM3U\n#EXT-X-VERSION:7\n#EXT-X-TARGETDURATION:4\n#EXT-X-PLAYLIST-TYPE:VOD\n'
  + '#EXT-X-KEY:METHOD=SAMPLE-AES,URI="' + trackUri + '",KEYFORMAT="com.apple.streamingkeydelivery"\n'
  + '#EXT-X-MAP:URI="track.mp4",BYTERANGE="100@0"\n#EXTINF:4,\n#EXT-X-BYTERANGE:120@100\ntrack.mp4\n#EXT-X-ENDLIST\n';
const masterPlaylist = '#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=128000,CODECS="mp4a.40.2"\naac-first.m3u8\n'
  + '#EXT-X-STREAM-INF:BANDWIDTH=1000000,CODECS="alac"\nalac-first.m3u8\n'
  + '#EXT-X-STREAM-INF:BANDWIDTH=2000000,CODECS="alac"\nalac-later.m3u8\n';

function song(id) {
  return { id: String(id), type: 'songs', attributes: {
    audioTraits: ['lossy-stereo', 'lossless'], name: 'Track ' + id, artistName: 'Fixture Artist', albumName: 'Fixture Album',
    durationInMillis: 123456, artwork: { url: 'https://image.test/{w}x{h}.{f}' },
  } };
}
function collection(id, type = 'playlists') {
  return { id: String(id), type, attributes: { name: 'Collection ' + id,
    artistName: 'Fixture Artist', description: { standard: 'Fixture description' },
    artwork: { url: 'https://image.test/{w}x{h}.{f}' } } };
}

async function generated(source = 'linglan', credential = card) {
  const response = await v2.handler({ httpMethod: 'GET',
    queryStringParameters: { plugin: 'am', source, key: credential } });
  assert.equal(response.statusCode, 200, response.body);
  return response.body;
}
async function load(respond, settings = {}, credential = card) {
  return loadSource(await generated('linglan', credential), respond, settings);
}
function loadSource(source, respond, settings = {}) {
  // The real lean QuickJS host provides URL/URLSearchParams, but no Node globals.
  const scope = { module: { exports: {} }, URL, URLSearchParams };
  vm.runInNewContext(source, scope, { timeout: 1000 });
  const calls = [];
  const storage = new Map();
  const sdk = {
    settings,
    bytes: {
      encode: (value, encoding = 'utf8') => Buffer.from(value, encoding).toString('hex'),
      decode: (value, encoding = 'utf8') => Buffer.from(value, 'hex').toString(encoding),
    },
    crypto: { hash: (algorithm, value) => crypto.createHash(algorithm).update(Buffer.from(value, 'hex')).digest('hex'), randomBytes: size => 'ab'.repeat(size) },
    session: {
      open: () => 'fixture-session',
      request: async (handle, options) => {
        assert.equal(handle, 'fixture-session');
        const request = { ...options, url: ikunOrigin + options.path, body: JSON.stringify(options.body), nativeSession: true };
        calls.push(request);
        return { status: 200, body: await respond(request, calls.length) };
      },
    },
    text: { decodeHtml: value => String(value) },
    storage: { get: key => storage.get(key) ?? null, set: (key, value) => storage.set(key, value), remove: key => storage.delete(key) },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    http: { request: async request => {
      calls.push(request);
      const response = await respond(request, calls.length);
      const result = response && Object.hasOwn(response, '__http')
        ? response.__http : { status: 200, body: response };
      let body = result.body;
      if (request.responseType === 'json' && typeof body === 'string') body = JSON.parse(body);
      if (request.responseType !== 'json' && typeof body !== 'string') body = JSON.stringify(body);
      return { headers: {}, ...result, body };
    } },
  };
  return { ...scope.module.exports, sdk, calls, source };
}

function directTemplate(respond) {
  const templateSource = fs.readFileSync(path.join(__dirname, '../plugins/am.js'), 'utf8');
  // No production source generator, source origin or card participates in this load.
  // Only the small callback contract is supplied; public HTTP and HLS remain in the template.
  const callbacks = `function createAppleMusicSourceCallbacks() {
    return {
      async mediaSource({ entity, quality }) {
        return { url: 'https://cdn.test/audio/master.m3u8', adamId: String(entity.id),
          keyEndpoint: '/fixture/key', quality, codec: quality === '320k' ? 'aac' : 'alac' };
      },
      async license({ payload }) { return { ...${JSON.stringify(template)}, fixtureUri: payload.uri }; },
      async lyricFallback() { return ${JSON.stringify(ttml)}; }
    };
  }`;
  assert.equal(templateSource.split('// {{REQUEST_HANDLER}}').length, 2);
  return loadSource(templateSource.replace('// {{REQUEST_HANDLER}}', () => callbacks), respond);
}

function catalogFixture(override = () => undefined) {
  return async request => {
    const url = new URL(request.url);
    const headers = lowerHeaders(request.headers);
    const special = await override(request, url);
    if (special !== undefined) return special;
    if (url.origin === 'https://music.apple.com') {
      assert.equal(headers['x-api-key'], undefined);
      assert.equal(headers.authorization, undefined);
      if (url.pathname.endsWith('/browse')) return '<script src="/assets/index-fixture.js"></script>';
      assert.equal(url.pathname, '/assets/index-fixture.js');
      return 'const unrelated="' + jwt('unrelated') + '",preferred="' + token + '";';
    }
    if (url.origin === 'https://amp-api.music.apple.com') {
      assert.equal(request.method, 'GET');
      assert.equal(headers.authorization, 'Bearer ' + token);
      assert.equal(headers.origin, 'https://music.apple.com');
      assert.equal(headers.referer, 'https://music.apple.com/');
      assert.equal(headers['x-api-key'], undefined);
      assert.ok(!request.url.includes(card));
      if (url.pathname.endsWith('/artists')) return {data:[{id:'8',views:{'top-songs':{meta:{total:2}}}}]};
      if (url.pathname.endsWith('/playlists')) return {data:[{id:'pl.fixture',relationships:{tracks:{meta:{total:3}}}}]};
      if (url.pathname.endsWith('/search')) {
        const type = url.searchParams.get('types');
        const id = { albums: '9', artists: '8', playlists: 'pl.fixture' }[type];
        if (id) return { results: { [type]: { data: [collection(id, type)] } } };
        assert.equal(type, 'songs');
        const offset = Number(url.searchParams.get('offset') || 0);
        const size = Math.max(0, Math.min(Number(url.searchParams.get('limit')), 3, 4 - offset));
        return { results: { songs: { data: Array.from({ length: size }, (_, index) => song(offset + index + 1)),
          ...(offset + size < 4 ? { next: '/v1/catalog/hk/search?offset=' + (offset + size) } : {}) } } };
      }
      if (url.pathname.endsWith('/search/suggestions')) {
        assert.equal(url.searchParams.get('kinds'), 'terms');
        assert.equal(url.searchParams.get('limit'), '10');
        assert.equal(url.searchParams.has('offset'), false, 'suggestion pages are local slices');
        return { results: { suggestions: [
          { searchTerm: 'First' }, { displayTerm: 'Second' }, { searchTerm: '' },
        ] } };
      }
      if (/\/songs\/\d+$/.test(url.pathname)) return { data: [{ ...song(url.pathname.split('/').at(-1)),
        relationships: { lyrics: { data: [{ attributes: { ttml } }] } } }] };
      if (/\/albums\/\d+$/.test(url.pathname)) return { data: [{ ...collection('9', 'albums'),
        relationships: { tracks: { data: [song(1), song(2)] } } }] };
      if (url.pathname.endsWith('/artists/8/view/top-songs') || url.pathname.endsWith('/artists/8/albums')) {
        const rows = url.pathname.endsWith('/albums') ? [collection('9', 'albums'), collection('7', 'albums')] : [song(1), song(2)];
        const offset = Number(url.searchParams.get('offset') || 0);
        const data = rows.slice(offset, offset + Number(url.searchParams.get('limit')));
        const end = offset + data.length;
        return { data, ...(end < rows.length ? { next: url.pathname + '?offset=' + end } : {}) };
      }
      if (/\/artists\/\d+$/.test(url.pathname)) return { data: [{ ...collection('8', 'artists'),
        relationships: {} }] };
      if (url.pathname.endsWith('/playlists/pl.fixture/tracks')) {
        const offset = Number(url.searchParams.get('offset') || 0);
        const size = Math.max(0, Math.min(Number(url.searchParams.get('limit')), 2, 3 - offset));
        return { data: Array.from({ length: size }, (_, index) => song(offset + index + 1)),
          ...(offset + size < 3 ? { next: '/v1/catalog/hk/playlists/pl.fixture/tracks?offset=' + (offset + size) } : {}) };
      }
      if (url.pathname.endsWith('/playlists/pl.fixture')) return { data: [collection('pl.fixture')] };
      if (url.pathname.endsWith('/charts')) {
        if (url.searchParams.get('types') === 'playlists') return { results: { playlists: [{ data: [collection('pl.fixture')] }] } };
        assert.equal(url.searchParams.get('types'), 'songs');
        const offset = Number(url.searchParams.get('offset') || 0);
        const size = Math.max(0, Math.min(Number(url.searchParams.get('limit')), 3 - offset));
        return { results: { songs: [{ chart: 'most-played', name: 'Top songs', meta: { total: 3 },
          data: Array.from({ length: size }, (_, index) => song(offset + index + 1)) }] } };
      }
    }
    if (url.origin === serviceOrigin) {
      assert.equal(headers['x-api-key'], card, 'preserve literal replacement tokens in the card');
      assert.ok(!url.search.includes('key='));
      if (url.pathname === '/api/music/url') {
        assert.equal(request.method, 'GET');
        assert.equal(url.searchParams.get('source'), 'am');
        assert.equal(url.searchParams.get('songId'), '123');
        return { code: 200, data: { hls_playlist_url: 'https://cdn.test/audio/master.m3u8',
          adam_id: '456', key_endpoint: serviceOrigin + '/api/music/key', codec: 'alac',
          quality: url.searchParams.get('quality') } };
      }
      if (url.pathname === '/api/music/key') {
        assert.equal(request.method, 'POST');
        return { code: 200, data: template };
      }
      if (url.pathname === '/api/music/lyric') {
        assert.equal(request.method, 'POST');
        assert.deepEqual(JSON.parse(request.body), { source: 'am', musicId: '123' });
        return { code: 200, data: { lyric: ttml } };
      }
    }
    if (url.origin === 'https://cdn.test') {
      assert.equal(headers['x-api-key'], undefined);
      assert.equal(headers.authorization, undefined);
      assert.ok(!JSON.stringify(request).includes(card));
      assert.equal(request.method, 'GET');
      return url.pathname.endsWith('/master.m3u8') ? masterPlaylist : mediaPlaylist;
    }
    throw new Error('Unexpected fixture request: ' + url.origin + url.pathname);
  };
}

function redirectedCatalogFixture(mode = () => 'same-origin') {
  return catalogFixture((request, url) => {
    if (url.origin !== 'https://music.apple.com') return;
    const headers = lowerHeaders(request.headers);
    assert.equal(headers['x-api-key'], undefined);
    assert.equal(headers.authorization, undefined);
    assert.ok(!JSON.stringify(request).includes(card));
    const policy = mode();
    if (url.pathname === '/hk/browse') {
      const destinations = { 'same-origin': 'https://music.apple.com/hk/new',
        'cross-origin': 'https://evil.test/hk/new', loop: '/hk/new',
        downgrade: 'http://music.apple.com/hk/new', credentials: 'https://user:password@music.apple.com/hk/new',
        excessive: '/hk/redirect-1' };
      return { __http: { status: 301, headers: policy === 'missing-location' ? {} : { Location: destinations[policy] }, body: '' } };
    }
    if (policy === 'loop') return { __http: { status: 302, headers: { location: '/hk/browse' }, body: '' } };
    if (policy === 'excessive') {
      const next = Number(url.pathname.split('-').at(-1)) + 1;
      return { __http: { status: 307, headers: { LOCATION: '/hk/redirect-' + next }, body: '' } };
    }
    if (url.pathname === '/hk/new') return '<script type="module" src="/assets/index~B8RKPfmaCI.js"></script>';
    assert.equal(url.pathname, '/assets/index~B8RKPfmaCI.js');
    return 'const token="' + token + '";';
  });
}

function ikunFixture() {
  return catalogFixture((request, url) => {
    if (url.origin !== ikunOrigin) return;
    const headers = lowerHeaders(request.headers);
    const body = JSON.parse(request.body);
    const routePath = url.pathname.replace(/^\/app\/(?!getUrl)/, '/music/');
    assert.equal(request.method, 'POST');
    assert.equal(headers.authorization, undefined);
    assert.equal(url.search, '');
    if (url.pathname === '/app/getUrl') {
      assert.deepEqual(body, { platform: 'apple', musicId: '123', quality: body.quality, authst: card });
      assert.deepEqual(Object.keys(body), ['platform', 'musicId', 'quality', 'authst']);
      // The plugin's SDK request omits Accept; the native HTTP client may add */*.
      if (headers.host) assert.ok(headers.accept === undefined || headers.accept === '*/*');
      else assert.equal(headers.accept, undefined);
      assert.deepEqual(Object.fromEntries(Object.entries(headers).filter(([name]) =>
        headers[name] !== undefined && !['host', 'connection', 'content-length', 'transfer-encoding', 'accept'].includes(name))),
      request.nativeSession ? {} : { 'content-type': 'application/json', 'accept-encoding': 'gzip', 'user-agent': 'okhttp/5.5.1' });
      assert.ok(ikunQualities.includes(body.quality));
      return { code: 200, url: 'https://cdn.test/audio/final.m3u8', adamId: '456',
        quality: body.quality, codec: 'alac', audioGroup: 'lossless', keyEndpoint: request.nativeSession ? '/app/key' : '/music/key' };
    }
    assert.equal(headers['x-api-key'], request.nativeSession ? undefined : card);
    assert.equal(headers['content-type'], request.nativeSession ? undefined : 'application/json');
    assert.equal(body.source, 'am');
    assert.equal(Object.hasOwn(body, 'authst'), !!request.nativeSession);
    if (request.nativeSession) { assert.equal(body.authst, card); delete body.authst; }
    if (routePath === '/music/lyric') {
      assert.deepEqual(body, { source: 'am', musicId: '123' });
      return { code: 200, data: { ttml, trans: 'source translation', roma: 'source romanization',
        chroma: 'source chroma', chase: 'source chase' } };
    }
    if (routePath === '/music/key') return { code: 200, data: template };
    throw new Error('Unexpected Ikun fixture endpoint');
  });
}

function suggestionsFixture(reply) {
  return catalogFixture((request, url) => {
    if (url.pathname !== '/v1/catalog/hk/search/suggestions') return;
    assert.equal(url.origin, 'https://amp-api.music.apple.com');
    assert.equal(request.method, 'GET');
    assert.equal(url.searchParams.get('kinds'), 'terms');
    assert.equal(url.searchParams.get('limit'), '10');
    assert.equal(url.searchParams.has('offset'), false);
    assert.equal(request.maxRedirects, 0);
    assert.equal(lowerHeaders(request.headers).authorization, 'Bearer ' + token);
    assert.equal(lowerHeaders(request.headers)['x-api-key'], undefined);
    assert.equal(JSON.stringify(request).includes(card), false);
    return typeof reply === 'function' ? reply(request, url) : reply;
  });
}

function invoke(plugin, capability, request) {
  const handler = capability.split('.').reduce((value, key) => value && value[key], plugin.handlers);
  assert.equal(typeof handler, 'function', capability);
  return handler(request, plugin.sdk);
}
async function enumerate(plugin, capability, request) {
  const result = [];
  let cursor = null;
  do {
    const page = await invoke(plugin, capability, { limit: 1, ...request, cursor });
    assert.ok(page.items.length <= (request.limit || 1));
    assert.ok(page.nextCursor === null || (typeof page.nextCursor === 'string' && page.items.length > 0));
    result.push(...page.items);
    cursor = page.nextCursor;
    assert.ok(result.length <= 20, 'fixture pagination must terminate without duplicates');
  } while (cursor !== null);
  return result;
}

test('Apple official catalog and HLS implementation live in the checked-in template while Linglan owns source requests', () => {
  const templateSource = fs.readFileSync(path.join(__dirname, '../plugins/am.js'), 'utf8');
  const distributionSource = fs.readFileSync(path.join(__dirname, '../functions/linglan-apple-source.js'), 'utf8');
  assert.match(templateSource, /function configureAppleMusicDirectProvider\(/);
  for (const literal of ['https://music.apple.com', 'https://amp-api.music.apple.com',
    '/v1/catalog/', '#EXT-X-STREAM-INF', 'AMPWebPlay']) {
    assert.ok(templateSource.includes(literal), 'official template contains ' + literal);
    assert.equal(distributionSource.includes(literal), false, 'source injector must not own ' + literal);
  }
  assert.match(distributionSource, /function createAppleMusicSourceCallbacks\(/);
  assert.equal(distributionSource.includes('configureAppleMusicDirectProvider('), false);
  assert.equal(templateSource.split('configureAppleMusicDirectProvider(manifest, handlers, appleSourceCallbacks);').length, 2);
  for (const endpoint of ['/api/music/url', '/api/music/key', '/api/music/lyric']) {
    assert.ok(distributionSource.includes(endpoint), 'source injector retains ' + endpoint);
    assert.equal(templateSource.includes(endpoint), false, 'template must not own source endpoint ' + endpoint);
  }
  assert.equal(templateSource.includes(serviceOrigin), false);
});

test('Uninjected Apple template independently runs official search, collections, playlists, charts and public TTML', async () => {
  const plugin = directTemplate(catalogFixture());
  assert.deepEqual((await enumerate(plugin, 'search', { query: 'standalone template', kind: 'music' }))
    .map(item => item.id), ['1', '2', '3', '4']);
  for (const [type, id] of [['album', '9'], ['artist', '8'], ['sheet', 'pl.fixture']]) {
    const entity = { id, type };
    assert.equal((await invoke(plugin, 'collections.get', { entity })).title, 'Collection ' + id);
    assert.deepEqual((await enumerate(plugin, 'collections.members', { entity, kind: 'music' })).map(item => item.id),
      type === 'sheet' ? ['1', '2', '3'] : ['1', '2']);
  }
  assert.deepEqual((await enumerate(plugin, 'discovery.playlists', {})).map(item => item.id), ['pl.fixture']);
  const charts = await enumerate(plugin, 'discovery.charts', {});
  assert.equal(charts[0].id, 'hk:most-played');
  assert.deepEqual((await enumerate(plugin, 'collections.members', { entity: charts[0], kind: 'music' }))
    .map(item => item.id), ['1', '2', '3']);
  assert.equal((await invoke(plugin, 'lyrics.get', { entity: { id: '123' } })).rawLrc, ttml);
  assert.ok(plugin.calls.length > 0);
  assert.ok(plugin.calls.every(call => ['https://music.apple.com', 'https://amp-api.music.apple.com'].includes(new URL(call.url).origin)));
  assert.equal(plugin.calls.filter(call => new URL(call.url).pathname.endsWith('/browse')).length, 1);
  assert.equal(plugin.source.includes(card), false);
  assert.equal(plugin.source.includes(serviceOrigin), false);
});

test('Uninjected Apple template independently selects final CDN HLS and invokes only explicit source callbacks', async () => {
  const plugin = directTemplate(catalogFixture((request, url) => {
    if (url.pathname.endsWith('/songs/123')) return { data: [song(123)] };
  }));
  for (const [quality, file] of [['320k', 'aac-first.m3u8'], ['flac', 'alac-first.m3u8']]) {
    const media = await invoke(plugin, 'media.resolve', { entity: { id: '123' }, quality });
    assert.equal(media.type, 'apple-hls');
    assert.equal(media.appleMusic.playlistUrl, 'https://cdn.test/audio/' + file);
    assert.equal(media.appleMusic.keyEndpoint, '/fixture/key');
    assert.equal(media.url, undefined);
    assert.deepEqual(plain(await invoke(plugin, 'media.license', { payload: { ...media.appleMusic, uri: publicUri } })),
      template);
  }
  assert.equal((await invoke(plugin, 'lyrics.get', { entity: { id: '123' } })).rawLrc, ttml);
  assert.ok(plugin.calls.some(call => new URL(call.url).origin === 'https://cdn.test'));
  assert.equal(plugin.calls.some(call => new URL(call.url).origin === serviceOrigin), false);
});

test('Linglan Apple appears only in V2 subscriptions and emitted artifacts retain the native provider contract', async () => {
  assert.equal(Object.hasOwn(SOURCE_CONFIG.linglan.plugins, 'am.js'), false);
  const query = { source: 'linglan', key: card };
  for (const [version, subscription] of [[1, subscription1], [2, subscription2]]) {
    const response = await subscription.handler({ httpMethod: 'GET', queryStringParameters: query, headers: {} }, {});
    assert.equal(response.statusCode, 200);
    const am = JSON.parse(response.body).plugins.find(item => /Apple Music/.test(item.name));
    assert.equal(Boolean(am), version === 2);
    if (am) {
      assert.equal(am.version, '1.0.9');
      assert.equal(new URL(am.url).searchParams.get('key'), card);
    }
  }
  assert.equal((await v1.handler({ httpMethod: 'GET', path: '/plugins/am.js', queryStringParameters: query }, {})).statusCode, 404);
  const plugin = await load(catalogFixture());
  assert.equal(plugin.manifest.id, 'cc.baka.am');
  assert.equal(plugin.manifest.sourceId, 'am.v1');
  assert.deepEqual(Array.from(plugin.manifest.supportedQualities), qualities);
  assert.deepEqual(Array.from(plugin.manifest.supportedSearchType).sort(), ['album', 'artist', 'lyric', 'music', 'sheet']);
  for (const capability of plugin.manifest.capabilities) {
    assert.equal(typeof capability.split('.').reduce((value, key) => value && value[key], plugin.handlers), 'function', capability);
  }
  for (const capability of ['discovery.playlistTags', 'discovery.playlists', 'discovery.charts', 'discovery.searchSuggestions', 'collections.get', 'collections.members', 'lyrics.get', 'media.resolve', 'media.license']) {
    assert.ok(plugin.manifest.capabilities.includes(capability), capability);
  }
  assert.equal(plugin.manifest.capabilities.includes('discovery.hotSearch'), false);
  assert.doesNotMatch(plugin.source, /require\(|\bBuffer\b|\baxios\b|WebAssembly|ceru\./);
  assert.ok(plugin.source.length < 150000, 'do not ship Ceru or embedded WASM resources');
  assert.equal(plugin.calls.length, 0, 'inspection must not perform I/O');
});

test('Both AM sources declare and execute official suggestions independently of the injected source callbacks', async () => {
  for (const source of ['linglan', 'ikun']) {
    const plugin = loadSource(await generated(source), catalogFixture());
    assert.equal(plugin.manifest.version, '1.0.9');
    assert.deepEqual(Array.from(plugin.manifest.supportedQualities), source === 'linglan' ? qualities : ikunQualities);
    assert.deepEqual(Array.from(plugin.manifest.supportedSearchType).sort(), ['album', 'artist', 'lyric', 'music', 'sheet']);
    for (const capability of ['discovery.playlistTags', 'discovery.playlists', 'discovery.charts', 'discovery.searchSuggestions',
      'collections.get', 'collections.members']) {
      assert.ok(plugin.manifest.capabilities.includes(capability), source + ':' + capability);
      assert.equal(typeof capability.split('.').reduce((value, key) => value && value[key], plugin.handlers), 'function');
    }
    assert.equal(plugin.calls.length, 0);
    assert.deepEqual(plain(await invoke(plugin, 'discovery.searchSuggestions', { query: 'both sources', limit: 100 })),
      { items: ['First', 'Second'], nextCursor: null, total: 2 });
    assert.ok(plugin.calls.every(call => ['https://music.apple.com', 'https://amp-api.music.apple.com'].includes(new URL(call.url).origin)));
  }
  const standalone = directTemplate(catalogFixture());
  assert.ok(standalone.manifest.capabilities.includes('discovery.searchSuggestions'));
  const page = await invoke(standalone, 'discovery.searchSuggestions', { query: 'independent', limit: 100 });
  assert.deepEqual(plain(page), { items: ['First', 'Second'], nextCursor: null, total: 2 });
  assert.equal(standalone.source.includes(serviceOrigin), false);
  assert.equal(standalone.source.includes(card), false);
  assert.ok(standalone.calls.every(call => new URL(call.url).origin !== serviceOrigin));
  const injector = fs.readFileSync(path.join(__dirname, '../functions/linglan-apple-source.js'), 'utf8');
  assert.equal(injector.includes('search/suggestions'), false, 'official suggestion HTTP belongs in the template');
});

for (const source of ['linglan', 'ikun']) test(`${source} discovers public playlists and charts and loads their detail and paginated tracks`, async () => {
  const plugin = loadSource(await generated(source), catalogFixture());
  const lists = await enumerate(plugin, 'discovery.playlists', {});
  assert.deepEqual(lists.map(item => item.id), ['pl.fixture']);
  const charts = await enumerate(plugin, 'discovery.charts', {});
  assert.equal(charts[0].id, 'hk:most-played');
  const genre = charts.find(item => item.id === 'hk:most-played:14');
  assert.ok(genre);
  assert.deepEqual((await enumerate(plugin, 'collections.members', { entity: genre, kind: 'music' })).map(item => item.id), ['1', '2', '3']);
  assert.equal(new URL(plugin.calls.at(-1).url).searchParams.get('genre'), '14');
  const tags = await enumerate(plugin, 'discovery.playlistTags', {});
  const tag = tags.find(item => item.id === 'pop');
  assert.ok(tag);
  assert.deepEqual((await enumerate(plugin, 'discovery.playlists', { tag })).map(item => item.id), ['pl.fixture']);
  const tagged = new URL(plugin.calls.findLast(call => call.url.includes('/search?')).url);
  assert.equal(tagged.pathname, '/v1/catalog/hk/search');
  assert.equal(tagged.searchParams.get('types'), 'playlists');
  assert.ok(tagged.searchParams.get('term'));
  for (const entity of [lists[0], { ...lists[0], type: 'playlist' }, charts[0]]) {
    const detail = await invoke(plugin, 'collections.get', { entity });
    assert.equal(detail.id, entity.id);
    assert.equal(detail.title, entity.type === 'chart' ? 'Top songs' : 'Collection pl.fixture');
    assert.deepEqual((await enumerate(plugin, 'collections.members', { entity, kind: 'music' })).map(item => item.id), ['1', '2', '3']);
  }
  assert.ok(plugin.calls.every(call => ['https://music.apple.com', 'https://amp-api.music.apple.com'].includes(new URL(call.url).origin)));
  assert.equal(plugin.calls.filter(call => new URL(call.url).pathname.endsWith('/browse')).length, 1);
});

for (const source of ['linglan', 'ikun']) test(`${source} searches all Apple kinds and opens official album and artist members`, async () => {
  const plugin = loadSource(await generated(source), catalogFixture());
  for (const [kind, type, ids] of [
    ['music', 'songs', ['1', '2', '3', '4']], ['lyric', 'songs', ['1', '2', '3', '4']],
    ['album', 'albums', ['9']], ['artist', 'artists', ['8']], ['sheet', 'playlists', ['pl.fixture']],
  ]) {
    const rows = await enumerate(plugin, 'search', { query: 'catalog fixture', kind });
    assert.deepEqual(rows.map(item => item.id), ids);
    assert.ok(rows.every(item => item.type === (kind === 'lyric' ? 'music' : kind)));
    const search = new URL(plugin.calls.findLast(call => call.url.includes('/search?')).url);
    assert.equal(search.pathname, '/v1/catalog/hk/search');
    assert.equal(search.searchParams.get('types'), type);
    if (kind === 'artist' || kind === 'album') {
      const entity = rows[0];
      assert.equal((await invoke(plugin, 'collections.get', { entity })).title, 'Collection ' + entity.id);
      assert.deepEqual((await enumerate(plugin, 'collections.members', { entity, kind: 'music' })).map(item => item.id), ['1', '2']);
      if (kind === 'artist') {
        assert.deepEqual((await enumerate(plugin, 'collections.members', { entity, kind: 'album' })).map(item => item.id), ['9', '7']);
      }
    }
  }
  assert.ok(plugin.calls.every(call => ['https://music.apple.com', 'https://amp-api.music.apple.com'].includes(new URL(call.url).origin)));
  assert.ok(plugin.calls.every(call => !JSON.stringify(call).includes(card)));
});

test('Apple storefront is selected at generation and defaults to hk', async () => {
  const previous = process.env.AM_STOREFRONT;
  try {
    for (const region of ['us', undefined]) {
      if (region) process.env.AM_STOREFRONT = region;
      else delete process.env.AM_STOREFRONT;
      const plugin = await load(catalogFixture());
      await invoke(plugin, 'search', { query: 'fixture', kind: 'artist', limit: 1 });
      assert.equal(new URL(plugin.calls.find(call => call.url.includes('/search?')).url).pathname, '/v1/catalog/' + (region || 'hk') + '/search');
    }
  } finally {
    if (previous === undefined) delete process.env.AM_STOREFRONT;
    else process.env.AM_STOREFRONT = previous;
  }
});

test('Ikun rich lyrics retain source precedence without Apple preflight', async () => {
  const plugin = loadSource(await generated('ikun'), ikunFixture());
  assert.deepEqual(plain(await invoke(plugin, 'lyrics.get', { entity: { id: '123' } })), {
    rawLrc: ttml, format: 'ttml', translation: 'source translation', romanization: 'source romanization',
    ttml, chroma: 'source chroma', chase: 'source chase',
  });
  assert.ok(plugin.calls.every(call => new URL(call.url).origin === ikunOrigin));
  assert.equal(plugin.calls.at(-1).url, ikunOrigin + '/app/lyric');
});

test('Ikun retains all three private media tiers and its license protocol alongside the common official routes', async () => {
  const plugin = loadSource(await generated('ikun'), ikunFixture());
  for (const quality of ikunQualities) {
    const before = plugin.calls.length;
    const media = plain(await invoke(plugin, 'media.resolve', { entity: { id: '123' }, quality }));
    assert.deepEqual(media, { type: 'apple-hls', quality, appleMusic: {
      version: 1, playlistUrl: 'https://cdn.test/audio/final.m3u8', adamId: '456',
      keyEndpoint: '/app/key', codec: 'alac', audioGroup: 'lossless',
    } });
    assert.equal(plugin.calls.length, before + 1);
    assert.equal(plugin.calls.at(-1).url, ikunOrigin + '/app/getUrl');
  }
  for (const [uri, musicId] of [[publicUri, '0'], [trackUri, '456']]) {
    assert.deepEqual(plain(await invoke(plugin, 'media.license', { payload: { uri, adamId: '456' } })), template);
    assert.equal(plugin.calls.at(-1).url, ikunOrigin + '/app/key');
    assert.deepEqual(JSON.parse(plugin.calls.at(-1).body), { source: 'am', musicId, uri, authst: card });
  }
  const before = plugin.calls.length;
  for (const quality of ['128k', 'flac24bit', 'master']) {
    await assert.rejects(invoke(plugin, 'media.resolve', { entity: { id: '123' }, quality }));
  }
  assert.equal(plugin.calls.length, before);
  assert.ok(plugin.calls.every(call => new URL(call.url).origin === ikunOrigin));
});

for (const mode of ['generated', 'standalone']) test(`Search suggestions ${mode} preserves field precedence, original strings, order and ten-item maximum`, async () => {
  const rows = [
    { searchTerm: ' Preferred ', displayTerm: 'Ignored' }, { displayTerm: 'Display' },
    { searchTerm: null, displayTerm: 'Null fallback' }, { searchTerm: undefined, displayTerm: 'Missing fallback' },
    { searchTerm: '', displayTerm: 'Do not fall back from empty string' },
    { searchTerm: ' \t ', displayTerm: 'Do not fall back from whitespace' },
    { searchTerm: 7, displayTerm: 'Do not coerce a number' }, { displayTerm: false }, {},
    { searchTerm: 'Duplicate' }, { searchTerm: 'Duplicate' },
    ...Array.from({ length: 12 }, (_, index) => ({ searchTerm: 'Extra ' + (index + 1) })),
  ];
  const respond = suggestionsFixture((request, url) => {
    assert.equal(url.searchParams.get('term'), 'A&B / Taylor');
    return { results: { suggestions: rows } };
  });
  const plugin = mode === 'generated' ? await load(respond) : directTemplate(respond);
  const page = await invoke(plugin, 'discovery.searchSuggestions', { query: '  A&B / Taylor  ', limit: 100 });
  assert.deepEqual(plain(page), { items: [' Preferred ', 'Display', 'Null fallback', 'Missing fallback',
    'Duplicate', 'Duplicate', 'Extra 1', 'Extra 2', 'Extra 3', 'Extra 4'], nextCursor: null, total: 10 });
});

test('Search suggestions with an empty query return an empty page without token, catalog or source HTTP', async () => {
  for (const plugin of [await load(catalogFixture()), directTemplate(catalogFixture())]) {
    for (const query of ['', ' \t\n ', null, undefined, 0, {}]) {
      assert.deepEqual(plain(await invoke(plugin, 'discovery.searchSuggestions', { query, limit: 1 })),
        { items: [], nextCursor: null });
    }
    assert.equal(plugin.calls.length, 0);
  }
});

for (const limit of [1, 3, 100]) test(`Search suggestions paginate the bounded official list locally at limit ${limit}`, async () => {
  const rows = Array.from({ length: 12 }, (_, index) => ({ searchTerm: 'Term ' + (index + 1) }));
  const plugin = await load(suggestionsFixture({ results: { suggestions: rows } }));
  const items = [];
  let cursor = null;
  do {
    const page = await invoke(plugin, 'discovery.searchSuggestions', { query: 'terms', limit, cursor });
    assert.ok(page.items.length <= limit);
    assert.equal(page.total, 10);
    if (page.nextCursor !== null) {
      assert.equal(typeof page.nextCursor, 'string');
      assert.ok(page.nextCursor.length < 2048 && page.nextCursor !== cursor);
      assert.ok(page.items.length > 0);
      assert.equal(page.nextCursor.includes(card), false);
    }
    items.push(...page.items);
    cursor = page.nextCursor;
    assert.ok(items.length <= 10, 'local paging must terminate');
  } while (cursor !== null);
  assert.deepEqual(items, rows.slice(0, 10).map(row => row.searchTerm));
  assert.equal(plugin.calls.filter(call => new URL(call.url).pathname.endsWith('/search/suggestions')).length,
    Math.ceil(10 / limit));
});

test('Search suggestion cursors bind the query, source URL, provider and account before performing HTTP', async () => {
  const plugin = await load(catalogFixture());
  const request = { query: 'bound', limit: 1 };
  const first = await invoke(plugin, 'discovery.searchSuggestions', request);
  assert.ok(first.nextCursor);
  async function mismatch(changes = {}) {
    const before = plugin.calls.length;
    await assert.rejects(invoke(plugin, 'discovery.searchSuggestions', { ...request, ...changes, cursor: first.nextCursor }), /cursor/i);
    assert.equal(plugin.calls.length, before);
  }
  await mismatch({ query: 'other' });
  const srcUrl = plugin.manifest.srcUrl;
  plugin.manifest.srcUrl = srcUrl + '&fixtureSourceRevision=changed';
  await mismatch();
  plugin.manifest.srcUrl = srcUrl;
  const id = plugin.manifest.id;
  plugin.manifest.id = id + '.other';
  await mismatch();
  plugin.manifest.id = id;
  plugin.sdk.settings = { accountRevision: 'changed' };
  await mismatch();
  plugin.sdk.settings = {};
  assert.deepEqual(Array.from((await invoke(plugin, 'discovery.searchSuggestions', {
    ...request, cursor: first.nextCursor,
  })).items), ['Second']);
});

for (const change of ['reordered', 'replaced', 'emptied']) test(`Search suggestions reject a ${change} list during local continuation`, async () => {
  let rows = [{ searchTerm: 'One' }, { searchTerm: 'Two' }, { searchTerm: 'Three' }];
  const plugin = await load(suggestionsFixture(() => ({ results: { suggestions: rows } })));
  const first = await invoke(plugin, 'discovery.searchSuggestions', { query: 'changing', limit: 1 });
  rows = change === 'reordered' ? [rows[1], rows[0], rows[2]]
    : change === 'replaced' ? [rows[0], { searchTerm: 'Changed' }, rows[2]] : [];
  await assert.rejects(invoke(plugin, 'discovery.searchSuggestions', {
    query: 'changing', limit: 1, cursor: first.nextCursor,
  }), error => error.code === 'temporary_unavailable' && /changed/i.test(error.message));
});

test('Search suggestions distinguish a genuine empty result from malformed and rejected upstream responses', async () => {
  const empty = await load(suggestionsFixture({ results: { suggestions: [] } }));
  assert.deepEqual(plain(await invoke(empty, 'discovery.searchSuggestions', { query: 'none', limit: 3 })),
    { items: [], nextCursor: null, total: 0 });
  for (const reply of [null, [], {}, { results: null }, { results: {} },
    { results: { suggestions: null } }, { results: { suggestions: {} } },
    { results: { suggestions: [null] } }, { results: { suggestions: [[]] } },
    { results: { suggestions: ['Invalid row'] } },
    { errors: [{ detail: card }], results: { suggestions: [] } },
    { error: card, results: { suggestions: [] } }, 'Access Deny !!!']) {
    const plugin = await load(suggestionsFixture(reply));
    await assert.rejects(invoke(plugin, 'discovery.searchSuggestions', { query: 'invalid', limit: 3 }),
      error => !error.message.includes(card) && !error.message.includes(token));
    assert.equal(plugin.calls.some(call => new URL(call.url).origin === serviceOrigin), false);
  }
});

test('Search suggestion HTTP, authentication and transport failures remain sanitized failures', async () => {
  for (const [status, code] of [[401, 'signature_expired'], [403, 'signature_expired'], [429, 'rate_limited'],
    [500, 'temporary_unavailable'], [503, 'temporary_unavailable'], [302, undefined]]) {
    const plugin = await load(suggestionsFixture({ __http: { status, body: { message: card } } }));
    await assert.rejects(invoke(plugin, 'discovery.searchSuggestions', { query: 'failure', limit: 3 }),
      error => error.code === code && !error.message.includes(card));
  }
  const plugin = await load(suggestionsFixture(() => { throw new Error('Private fixture ' + card); }));
  await assert.rejects(invoke(plugin, 'discovery.searchSuggestions', { query: 'failure', limit: 3 }),
    error => error.code === 'temporary_unavailable' && !error.message.includes(card));
});

test('Linglan catalog uses official token bootstrap and raw attributes; paging binds query and account', async () => {
  const plugin = await load(catalogFixture());
  const request = { query: 'A&B / fixture', kind: 'music', limit: 1, cursor: null };
  const first = await invoke(plugin, 'search', request);
  assert.equal(first.items[0].id, '1');
  assert.equal(first.items[0].title, 'Track 1');
  assert.equal(first.items[0].artist, 'Fixture Artist');
  assert.equal(first.items[0].album, 'Fixture Album');
  assert.equal(first.items[0].duration, 123.456);
  assert.equal(first.items[0].artwork, 'https://image.test/600x600.jpg');
  assert.ok(first.nextCursor);
  assert.equal(first.nextCursor.includes(card), false);
  for (const changes of [{ query: 'other' }, { kind: 'lyric' }]) {
    const before = plugin.calls.length;
    await assert.rejects(invoke(plugin, 'search', { ...request, ...changes, cursor: first.nextCursor }), /cursor/i);
    assert.equal(plugin.calls.length, before);
  }
  plugin.sdk.settings = { accountRevision: 'changed' };
  await assert.rejects(invoke(plugin, 'search', { ...request, cursor: first.nextCursor }), /cursor/i);
  plugin.sdk.settings = {};
  const rows = await enumerate(plugin, 'search', request);
  assert.deepEqual(rows.map(item => item.id), ['1', '2', '3', '4']);
  const requests = plugin.calls.map(call => new URL(call.url));
  assert.equal(requests.filter(url => url.pathname.endsWith('/browse')).length, 1);
  assert.equal(requests.filter(url => url.pathname.endsWith('/assets/index-fixture.js')).length, 1);
  const searches = requests.filter(url => url.pathname.endsWith('/search'));
  assert.ok(searches.every(url => url.searchParams.get('term') === request.query));
  assert.ok(searches.some(url => url.searchParams.get('offset') === '3'), 'follow the real short-page offset');
  assert.ok(searches.every(url => url.pathname.startsWith('/v1/catalog/hk/')));
});

test('Linglan Apple bootstrap follows public same-origin 301 and accepts the current tilde asset name', async () => {
  const plugin = await load(redirectedCatalogFixture());
  const page = await invoke(plugin, 'search', { query: 'fixture', kind: 'music', limit: 1 });
  assert.equal(page.items[0].title, 'Track 1');
  assert.deepEqual(plugin.calls.map(call => new URL(call.url).pathname), [
    '/hk/browse', '/hk/new', '/assets/index~B8RKPfmaCI.js', '/v1/catalog/hk/search',
  ]);
  assert.ok(plugin.calls.every(call => call.maxRedirects === 0), 'only the source-controlled public hop loop may follow redirects');
});

for (const policy of ['cross-origin', 'loop', 'downgrade', 'credentials', 'missing-location', 'excessive']) {
  test(`Linglan Apple public bootstrap rejects ${policy} redirects before catalog or credential requests`, async () => {
    const plugin = await load(redirectedCatalogFixture(() => policy));
    await assert.rejects(invoke(plugin, 'search', { query: 'fixture', kind: 'music', limit: 1 }), /redirect/i);
    assert.ok(plugin.calls.every(call => new URL(call.url).origin === 'https://music.apple.com'));
    assert.ok(plugin.calls.every(call => call.maxRedirects === 0));
    assert.equal(plugin.calls.length, policy === 'excessive' ? 4 : policy === 'loop' ? 2 : 1);
  });
}

test('Linglan detail, playlist and chart handlers retain native collection IDs and truthful paging', async () => {
  const plugin = await load(catalogFixture());
  for (const [type, id] of [['album', '9'], ['artist', '8']]) {
    const detail = await invoke(plugin, 'collections.get', { entity: { id, type } });
    assert.equal(detail.id, id);
    assert.equal(detail.title, 'Collection ' + id);
    assert.deepEqual((await enumerate(plugin, 'collections.members', { entity: { id, type }, kind: 'music' })).map(item => item.id), ['1', '2']);
  }
  const lists = await enumerate(plugin, 'discovery.playlists', {});
  assert.deepEqual(lists.map(item => item.id), ['pl.fixture']);
  const playlist = { ...lists[0], type: 'sheet' };
  const metadata = await invoke(plugin, 'collections.get', { entity: playlist });
  assert.equal(metadata.id, 'pl.fixture');
  assert.equal(metadata.title, 'Collection pl.fixture');
  const members = await enumerate(plugin, 'collections.members', { entity: playlist, kind: 'music' });
  assert.deepEqual(members.map(item => item.id), ['1', '2', '3']);
  const charts = await enumerate(plugin, 'discovery.charts', {});
  assert.equal(charts[0].id, 'hk:most-played');
  const tracks = await enumerate(plugin, 'collections.members', { entity: charts[0], kind: 'music' });
  assert.deepEqual(tracks.map(item => item.id), ['1', '2', '3']);
  const suggestions = await enumerate(plugin, 'discovery.searchSuggestions', { query: 'fi' });
  assert.deepEqual(suggestions, ['First', 'Second']);
});

for (const [type, id, relation] of [['album', '9', 'tracks'], ['artist', '8', 'songs']]) for (const limit of [1, 100]) {
  test(`Linglan ${type} members reject incomplete included data against a known total at limit ${limit}`, async () => {
    const plugin = await load(catalogFixture((request, url) => {
      if (type === 'artist' && url.pathname.endsWith('/artists/8/view/top-songs')) {
        const offset = Number(url.searchParams.get('offset') || 0);
        return { data: [song(1), song(2)].slice(offset, offset + limit), meta: { total: 3 } };
      }
      if (url.pathname.endsWith('/' + (type === 'album' ? 'albums' : 'artists') + '/' + id)) {
        const row = collection(id, type === 'album' ? 'albums' : 'artists');
        row.attributes.trackCount = 3;
        row.relationships = { [relation]: { data: [song(1), song(2)] } };
        return { data: [row] };
      }
    }));
    await assert.rejects(enumerate(plugin, 'collections.members', {
      entity: { id, type }, kind: 'music', limit,
    }));
  });
}

for (const source of ['ikun', 'linglan']) test(source + ' songs open their actual album and all credited artists', async () => {
  const plugin = loadSource(await generated(source), catalogFixture((request, url) => {
    if (url.pathname.endsWith('/search')) {
      assert.equal(url.searchParams.get('include[songs]'), 'artists,albums');
      const row = { ...song(7), relationships: {
        albums: { data: [{ id: '9' }] },
        artists: { data: [{ id: '8', attributes: { name: 'One' } }, { id: '6', attributes: { name: 'Two' } }] },
      } };
      const single = { ...song(8), relationships: { artists: { data: [{ id: '8' }] } } };
      return { results: { songs: { data: [row, single] } } };
    }
    if (url.pathname.endsWith('/artists/6')) return { data: [collection('6', 'artists')] };
  }));
  const [track, single] = (await invoke(plugin, 'search', { query: 'test', kind: 'music', limit: 5 })).items;
  assert.equal(track.albumId, '9');
  assert.deepEqual(plain(track.artists.map(a => [a.id, a.name])), [['8', 'One'], ['6', 'Two']]);
  assert.equal(single.artists[0].name, 'Fixture Artist');
  for (const entity of [{ type: 'album', id: track.albumId }, ...track.artists.map(a => ({ type: 'artist', id: a.id }))]) {
    assert.equal((await invoke(plugin, 'collections.get', { entity })).id, entity.id);
  }
});

test('Linglan catalog preserves raw IDs, unknown totals and absent relationship identities without invention', async () => {
  const plugin = await load(catalogFixture((request, url) => {
    if (url.pathname.endsWith('/search')) return { results: { songs: { data: [{ ...song(7), id: 7 }] } } };
  }));
  const page = await invoke(plugin, 'search', { query: 'fixture', kind: 'music', limit: 5 });
  assert.equal(page.items[0].id, 7);
  assert.equal(page.nextCursor, null);
  assert.equal(Object.hasOwn(page, 'total'), false);
  assert.equal(Object.hasOwn(page.items[0], 'album_id'), false);
  assert.equal(Object.hasOwn(page.items[0].singerList[0], 'id'), false);
  assert.equal(page.items[0].providerData.appleCatalog.attributes.name, 'Track 7');
  assert.deepEqual(plain(await invoke(plugin, 'search', { query: 'fixture', kind: 'album', limit: 5 })),
    { items: [], nextCursor: null });
  const before = plugin.calls.length;
  const empty = await invoke(plugin, 'search', { query: ' ', kind: 'music', limit: 5 });
  assert.deepEqual(plain(empty), { items: [], nextCursor: null });
  assert.equal(plugin.calls.length, before);
});

test('Linglan collection paging rejects mismatched entity cursors and unsafe, empty or repeated continuations', async () => {
  const request = { entity: { id: 'pl.fixture', type: 'sheet' }, kind: 'music', limit: 1 };
  const plugin = await load(catalogFixture());
  const first = await invoke(plugin, 'collections.members', request);
  const before = plugin.calls.length;
  await assert.rejects(invoke(plugin, 'collections.members', { ...request,
    entity: { id: 'pl.other', type: 'sheet' }, cursor: first.nextCursor }), /cursor/i);
  assert.equal(plugin.calls.length, before);
  for (const reply of [
    { data: [], next: '/v1/catalog/hk/playlists/pl.fixture/tracks?offset=1' },
    { data: [song(1)], next: 'https://evil.test/v1/catalog/hk/playlists/pl.fixture/tracks?offset=1' },
    { data: [song(1)], next: '/v1/catalog/hk/playlists/pl.fixture/tracks?offset=0' },
  ]) {
    const broken = await load(catalogFixture((httpRequest, url) => url.pathname.endsWith('/playlists/pl.fixture/tracks') ? reply : undefined));
    await assert.rejects(invoke(broken, 'collections.members', request));
    assert.equal(broken.calls.some(call => new URL(call.url).hostname === 'evil.test'), false);
  }
  const repeated = await load(catalogFixture((httpRequest, url) => {
    if (url.pathname.endsWith('/playlists/pl.fixture/tracks')) {
      const offset = Number(url.searchParams.get('offset'));
      return { data: [song(1)], next: '/v1/catalog/hk/playlists/pl.fixture/tracks?offset=' + (offset + 1) };
    }
  }));
  const page = await invoke(repeated, 'collections.members', request);
  await assert.rejects(invoke(repeated, 'collections.members', { ...request, cursor: page.nextCursor }), /repeated/);
});

for (const limit of [1, 10, 100]) test(`Linglan featured playlists retain every ID after a short continuing page at limit ${limit}`, async () => {
  const plugin = await load(catalogFixture((request, url) => {
    if (url.pathname.endsWith('/charts') && url.searchParams.get('types') === 'playlists') {
      const offset = Number(url.searchParams.get('offset') || 0);
      const end = offset < 10 ? 10 : 12;
      const size = Math.max(0, Math.min(Number(url.searchParams.get('limit')), end - offset));
      return { results: { playlists: [{ chart: 'most-played',
        data: Array.from({ length: size }, (_, index) => collection('pl.' + (offset + index + 1))),
        ...(offset + size < 12 ? { next: '/v1/catalog/hk/charts?types=playlists&offset=' + (offset + size) } : {}),
      }] } };
    }
  }));
  const rows = await enumerate(plugin, 'discovery.playlists', { limit });
  assert.deepEqual(rows.map(item => item.id), Array.from({ length: 12 }, (_, index) => 'pl.' + (index + 1)));
  assert.equal(new Set(rows.map(item => item.id)).size, 12);
  const offsets = plugin.calls.filter(call => new URL(call.url).pathname.endsWith('/charts'))
    .map(call => new URL(call.url).searchParams.get('offset'));
  assert.ok(offsets.includes('10'), 'follow the remote next offset after 10 results, never jump to 25');
  assert.equal(offsets.includes('25'), false);
});

test('Linglan featured playlists reject incompatible continuation offsets across chart groups', async () => {
  const plugin = await load(catalogFixture((request, url) => {
    if (url.pathname.endsWith('/charts') && url.searchParams.get('types') === 'playlists') return {
      results: { playlists: [
        { data: [collection('pl.a')], next: '/v1/catalog/hk/charts?types=playlists&offset=1' },
        { data: [collection('pl.b'), collection('pl.c')], next: '/v1/catalog/hk/charts?types=playlists&offset=2' },
      ] },
    };
  }));
  await assert.rejects(invoke(plugin, 'discovery.playlists', { limit: 100 }));
});

for (const limit of [1, 100]) test(`Linglan featured playlists reject a repeated remote page after local slicing at limit ${limit}`, async () => {
  const offsets = [];
  const plugin = await load(catalogFixture((request, url) => {
    if (url.pathname.endsWith('/charts') && url.searchParams.get('types') === 'playlists') {
      const offset = Number(url.searchParams.get('offset') || 0);
      offsets.push(offset);
      return { results: { playlists: [{ data: [collection('pl.a'), collection('pl.b')],
        next: '/v1/catalog/hk/charts?types=playlists&offset=' + (offset + 2),
      }] } };
    }
  }));
  const request = { limit };
  const first = await invoke(plugin, 'discovery.playlists', request);
  assert.deepEqual(Array.from(first.items, item => item.id), limit === 1 ? ['pl.a'] : ['pl.a', 'pl.b']);
  let cursor = first.nextCursor;
  if (limit === 1) {
    const second = await invoke(plugin, 'discovery.playlists', { ...request, cursor });
    assert.deepEqual(Array.from(second.items, item => item.id), ['pl.b']);
    cursor = second.nextCursor;
    assert.deepEqual(offsets, [0, 0], 'local slices of one remote page remain valid');
  }
  assert.ok(cursor);
  await assert.rejects(invoke(plugin, 'discovery.playlists', { ...request, cursor }), /repeated/i);
  assert.equal(offsets.at(-1), 2, 'detect repetition only when the remote offset advances');
});

test('Linglan lyrics preserve public TTML and use authenticated account fallback only when needed', async () => {
  const publicPlugin = await load(catalogFixture());
  const lyrics = await invoke(publicPlugin, 'lyrics.get', { entity: { id: '123' } });
  assert.equal(lyrics.rawLrc, ttml);
  assert.equal(lyrics.format, 'ttml');
  assert.equal(publicPlugin.calls.some(call => new URL(call.url).origin === serviceOrigin), false);
  const fallback = await load(catalogFixture((request, url) => {
    if (url.origin === 'https://amp-api.music.apple.com' && url.pathname.endsWith('/songs/123')) return { data: [song(123)] };
  }));
  assert.equal((await invoke(fallback, 'lyrics.get', { entity: { id: '123' } })).rawLrc, ttml);
  assert.equal(fallback.calls.filter(call => new URL(call.url).pathname === '/api/music/lyric').length, 1);
});

for (const quality of qualities) test(`Linglan ${quality} media forwards the exact wire tier, resolves master and returns a strict native descriptor`, async () => {
  const plugin = await load(catalogFixture());
  const media = plain(await invoke(plugin, 'media.resolve', { entity: { id: '123' }, quality }));
  assert.deepEqual(media, { type: 'apple-hls', quality, appleMusic: {
    version: 1, playlistUrl: 'https://cdn.test/audio/alac-first.m3u8', adamId: '456',
    keyEndpoint: '/api/music/key', codec: 'alac',
  } });
  assert.equal(plugin.calls.length, 3);
  assert.equal(new URL(plugin.calls[0].url).searchParams.get('quality'), quality);
  assert.equal(JSON.stringify(media).includes(card), false);
  for (const key of ['url', 'headers', 'source', 'ekey', 'audioGroup']) assert.equal(Object.hasOwn(media, key), false);
});

test('Linglan preserves actual returned quality and codec-driven first non-ALAC variant', async () => {
  const plugin = await load(catalogFixture((request, url) => {
    if (url.origin === serviceOrigin && url.pathname === '/api/music/url') return { code: 200,
      url: 'https://cdn.test/audio/master.m3u8', adamId: '123', codec: 'aac', quality: '320k' };
  }));
  const media = await invoke(plugin, 'media.resolve', { entity: { id: '123' }, quality: 'hires' });
  assert.equal(media.quality, '320k');
  assert.equal(media.appleMusic.playlistUrl, 'https://cdn.test/audio/aac-first.m3u8');
  assert.equal(media.appleMusic.codec, 'aac');
  const before = plugin.calls.length;
  await assert.rejects(invoke(plugin, 'media.resolve', { entity: { id: '123' }, quality: 'master' }));
  assert.equal(plugin.calls.length, before);
});

test('Linglan final media playlists skip variant selection and missing actual quality remains unknown', async () => {
  const plugin = await load(catalogFixture((request, url) => {
    if (url.origin === serviceOrigin && url.pathname === '/api/music/url') return {
      m3u8: 'https://cdn.test/audio/final.m3u8', quality: 'unverified-tier',
    };
  }));
  const media = plain(await invoke(plugin, 'media.resolve', { entity: { id: '123' }, quality: 'hires' }));
  assert.deepEqual(media, { type: 'apple-hls', appleMusic: {
    version: 1, playlistUrl: 'https://cdn.test/audio/final.m3u8', adamId: '123', keyEndpoint: '/api/music/key',
  } });
  assert.equal(plugin.calls.length, 2);
  const direct = await load(catalogFixture((request, url) => url.pathname === '/api/music/key' ? template : undefined));
  assert.deepEqual(plain(await invoke(direct, 'media.license', {
    payload: { uri: publicUri, keyEndpoint: serviceOrigin + '/api/music/key' },
  })), template);
});

test('Apple key callback rejects obsolete and malformed responses', async () => {
  for (const data of [{ ctx: 'context', state: 'state' }, { ...template, arch: 'other' },
    { ...template, key: 3 }, { ...template, iv: ' ' }]) {
    const plugin = await load(catalogFixture((request, url) =>
      url.pathname === '/api/music/key' ? { code: 200, data } : undefined));
    await assert.rejects(invoke(plugin, 'media.license', { payload: { uri: publicUri } }), /key/i);
  }
});

test('Linglan key callback consumes {payload}, posts public musicId 0 and returns AES key data', async () => {
  const plugin = await load(catalogFixture());
  for (const [uri, musicId] of [[publicUri, '0'], [trackUri, '456']]) {
    const result = plain(await invoke(plugin, 'media.license', { payload: { uri, adamId: '456', keyEndpoint: '/api/music/key' } }));
    assert.deepEqual(result, template);
    const call = plugin.calls.at(-1);
    assert.equal(call.url, serviceOrigin + '/api/music/key');
    assert.deepEqual(JSON.parse(call.body), { source: 'am', musicId, uri });
    assert.equal(lowerHeaders(call.headers)['x-api-key'], card);
    assert.equal(lowerHeaders(call.headers)['content-type'], 'application/json');
  }
});

test('Linglan key endpoints and native descriptors reject cross-origin, traversal and injected queries before credential requests', async () => {
  const plugin = await load(catalogFixture());
  const invalid = ['https://evil.test/api/music/key', '//evil.test/api/music/key',
    serviceOrigin + '.evil.test/api/music/key', '/api/music/../key', '/api/music/%2e%2e/key',
    '/api/music/key?token=x', '/api/music/key#fragment', '/music/key',
    '/api/music/key\\evil', '/api/music//key'];
  for (const keyEndpoint of invalid) {
    await assert.rejects(invoke(plugin, 'media.license', { payload: { uri: trackUri, adamId: '123', keyEndpoint } }));
  }
  await assert.rejects(invoke(plugin, 'media.license', { payload: { uri: 'https://evil.test/key', adamId: '123' } }));
  await assert.rejects(invoke(plugin, 'media.license', { payload: { uri: trackUri, adamId: '0' } }));
  assert.equal(plugin.calls.length, 0);
  const poisoned = await load(catalogFixture((request, url) => {
    if (url.origin === serviceOrigin && url.pathname === '/api/music/url') return { code: 200,
      url: 'https://cdn.test/audio/final.m3u8', keyEndpoint: 'https://evil.test/api/music/key' };
  }));
  await assert.rejects(invoke(poisoned, 'media.resolve', { entity: { id: '123' }, quality: 'flac' }));
  assert.equal(poisoned.calls.some(call => new URL(call.url).hostname === 'evil.test'), false);
});

test('Linglan malformed catalog, HTTP/auth errors and business failures remain sanitized failures', async () => {
  for (const failure of [
    { __http: { status: 401, body: { message: card } } },
    { __http: { status: 403, body: { message: card } } },
    { __http: { status: 429, body: { message: card } } },
    'Access Deny !!!', {}, { results: { songs: {} } },
  ]) {
    const plugin = await load(catalogFixture((request, url) => url.origin === 'https://amp-api.music.apple.com' ? failure : undefined));
    await assert.rejects(invoke(plugin, 'search', { query: 'fixture', kind: 'music', limit: 2 }), error => !error.message.includes(card));
  }
  for (const failure of [{ code: 403, message: card }, { code: 200, data: {} }, 'Access Deny !!!']) {
    const plugin = await load(catalogFixture((request, url) => url.origin === serviceOrigin ? failure : undefined));
    await assert.rejects(invoke(plugin, 'media.resolve', { entity: { id: '123' }, quality: 'flac' }), error => !error.message.includes(card));
    await assert.rejects(invoke(plugin, 'media.license', { payload: { uri: trackUri, adamId: '123' } }), error => !error.message.includes(card));
  }
});

test('Linglan HLS refuses endless masters, missing byte ranges, live media and unsupported encryption', async () => {
  const cases = [
    '#EXTM3U\n#EXT-X-STREAM-INF:BANDWIDTH=1,CODECS="alac"\nmaster.m3u8\n',
    mediaPlaylist.replace('#EXT-X-BYTERANGE:120@100\n', ''),
    mediaPlaylist.replace('#EXT-X-ENDLIST\n', ''),
    mediaPlaylist.replace('METHOD=SAMPLE-AES', 'METHOD=AES-128'),
    '<html>Access denied</html>',
  ];
  for (const content of cases) {
    const plugin = await load(catalogFixture((request, url) => url.origin === 'https://cdn.test' ? content : undefined));
    await assert.rejects(invoke(plugin, 'media.resolve', { entity: { id: '123' }, quality: 'flac' }));
    assert.ok(plugin.calls.length < 10, 'master nesting and cycles must be bounded');
  }
});

for (const sourceName of ['linglan', 'ikun']) test(`${sourceName} actual artifact passes QuickJS inspection; diagnostic loopback HTTP/session fixture exercises business mapping without session cryptography`, { skip: !probe }, async () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'baka-' + sourceName + '-apple-v2-'));
  const failures = [];
  const captured = [];
  let denyCatalog = false;
  let suggestionsReply;
  let webRedirectMode = 'same-origin';
  const publicRespond = redirectedCatalogFixture(() => webRedirectMode);
  const privateRespond = ikunFixture();
  const respond = request => sourceName === 'ikun' && new URL(request.url).origin === ikunOrigin
    ? privateRespond(request) : publicRespond(request);
  const server = http.createServer(async (request, response) => {
    try {
      let body = '';
      for await (const chunk of request) body += chunk;
      const origins = { '/web': 'https://music.apple.com', '/catalog': 'https://amp-api.music.apple.com',
        '/service': serviceOrigin, '/ikun': ikunOrigin, '/cdn': 'https://cdn.test' };
      const prefix = Object.keys(origins).find(prefix => request.url.startsWith(prefix + '/'));
      assert.ok(prefix, 'URL remap must use an explicit fixture origin');
      const nativeSession = request.headers['x-fixture-session'] === '1';
      const original = { url: origins[prefix] + request.url.slice(prefix.length),
        headers: nativeSession ? {} : request.headers, method: request.method, body, nativeSession };
      captured.push(original);
      if (denyCatalog && prefix === '/catalog') {
        response.writeHead(401, { 'Content-Type': 'application/json' });
        response.end(JSON.stringify({ message: card }));
        return;
      }
      const value = suggestionsReply !== undefined && new URL(original.url).pathname.endsWith('/search/suggestions')
        ? suggestionsReply : await respond(original);
      const reply = value && Object.hasOwn(value, '__http') ? value.__http : { status: 200, body: value };
      response.writeHead(reply.status, { 'Content-Type': typeof reply.body === 'string' ? 'text/plain' : 'application/json', ...reply.headers });
      response.end(typeof reply.body === 'string' ? reply.body : JSON.stringify(reply.body));
    } catch (error) {
      failures.push(error.message);
      response.statusCode = 500;
      response.end('{}');
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const actual = path.join(directory, 'actual.js');
    const diagnostic = path.join(directory, 'diagnostic.js');
    const input = path.join(directory, 'request.json');
    const output = path.join(directory, 'result.json');
    const source = await generated(sourceName);
    fs.writeFileSync(actual, source);
    const inspected = JSON.parse((await run(probe, [actual], { timeout: 20000 })).stdout.trim());
    assert.equal(inspected.providerId, 'cc.baka.am');
    assert.equal(inspected.version, '1.0.9');
    assert.equal(inspected.lean, true);
    // Inspect the exact shipped file above. The diagnostic copy tests business
    // mapping in the native host through loopback HTTP and a plaintext session
    // fixture. It does not exercise session encryption or authentication. Every
    // destination is explicitly remapped; original origins still reach checks.
    const endpoint = 'http://127.0.0.1:' + server.address().port;
    const remaps = [['https://music.apple.com', '/web'], ['https://amp-api.music.apple.com', '/catalog'],
      [serviceOrigin, '/service'], [ikunOrigin, '/ikun'], ['https://cdn.test', '/cdn']];
    assert.ok(source.includes('sdk.http.request('));
    fs.writeFileSync(diagnostic, source + '\n'
      + 'async function _fixtureHttp(sdk, request) { const routes=' + JSON.stringify(remaps) + ';'
      + 'for (const route of routes) if (request.url.startsWith(route[0]+"/")) return sdk.http.request({...request,url:'
      + JSON.stringify(endpoint) + '+route[1]+request.url.slice(route[0].length)}); throw new Error("Non-fixture HTTP destination"); }\n'
      + 'function _fixtureSdk(sdk) { let sessionOrigin; const handle="loopback-business-session"; return {...sdk,'
      + 'http:{...sdk.http,request:request=>_fixtureHttp(sdk,request)},session:{'
      + 'open(config){ if(config.baseUrl!==' + JSON.stringify(ikunOrigin) + ') throw new Error("Non-fixture session origin");'
      + 'sessionOrigin=config.baseUrl; return handle; },'
      + 'request(session,request){ if(session!==handle || !sessionOrigin || request.path[0]!=="/") throw new Error("Invalid fixture session");'
      + 'return _fixtureHttp(sdk,{url:sessionOrigin+request.path,method:request.method,body:JSON.stringify(request.body),'
      + 'responseType:"json",timeoutMs:request.timeoutMs,headers:{"Content-Type":"application/json","X-Fixture-Session":"1"}}); }}}; }\n'
      + 'function _fixtureHandlers(group){ for(const name of Object.keys(group)){ const value=group[name];'
      + 'if(typeof value==="function") group[name]=function(request,sdk){return value(request,_fixtureSdk(sdk));};'
      + 'else if(value && typeof value==="object") _fixtureHandlers(value); }} _fixtureHandlers(module.exports.handlers);\n');
    async function native(capability, request) {
      fs.writeFileSync(input, JSON.stringify(request));
      const result = await run(probe, [diagnostic, capability, input], { timeout: 20000,
        env: { ...process.env, BAKA_PROVIDER_RESULT_FILE: output, BAKA_PROVIDER_STORAGE: path.join(directory, 'storage') } })
        .catch(error => { assert.deepEqual(failures, [], 'native fixture request assertions must pass'); throw error; });
      assert.equal(JSON.parse(result.stdout.trim()).lean, true);
      return JSON.parse(fs.readFileSync(output, 'utf8'));
    }
    const first = await native('search', { query: 'native fixture', kind: 'music', limit: 1 });
    assert.equal(first.items[0].title, 'Track 1');
    assert.deepEqual(captured.slice(0, 4).map(call => new URL(call.url).pathname), [
      '/hk/browse', '/hk/new', '/assets/index~B8RKPfmaCI.js', '/v1/catalog/hk/search',
    ]);
    const second = await native('search', { query: 'native fixture', kind: 'music', limit: 1, cursor: first.nextCursor });
    assert.equal(second.items[0].id, '2');
    const beforeMismatch = captured.length;
    await assert.rejects(native('search', { query: 'other query', kind: 'music', limit: 1, cursor: first.nextCursor }), /cursor/);
    assert.equal(captured.length, beforeMismatch);
    for (const [kind, title] of [['lyric', 'Track 1'], ['album', 'Collection 9'], ['artist', 'Collection 8'], ['sheet', 'Collection pl.fixture']]) {
      const page = await native('search', { query: 'native catalog kinds', kind, limit: 1 });
      assert.equal(page.items[0].title, title);
    }
    const artist = { id: '8', type: 'artist' };
    for (const entity of [{ id: '9', type: 'album' }, artist]) {
      assert.equal((await native('collections.get', { entity })).title, 'Collection ' + entity.id);
      assert.deepEqual((await native('collections.members', { entity, kind: 'music', limit: 100 })).items.map(item => item.id), ['1', '2']);
    }
    assert.deepEqual((await native('collections.members', { entity: artist, kind: 'album', limit: 100 })).items.map(item => item.id), ['9', '7']);
    assert.ok(captured.every(call => ['https://music.apple.com', 'https://amp-api.music.apple.com'].includes(new URL(call.url).origin)));
    if (sourceName === 'ikun') {
      const sourceLyrics = await native('lyrics.get', { entity: { id: '123' } });
      const expectedLyrics = {
        rawLrc: ttml, format: 'ttml', translation: 'source translation', romanization: 'source romanization',
        ttml, chroma: 'source chroma', chase: 'source chase',
      };
      for (const [key, value] of Object.entries(expectedLyrics)) assert.equal(sourceLyrics[key], value);
      assert.equal(sourceLyrics.parserBackend, 'rust');
      assert.equal(sourceLyrics.parsedLines[0].lrc, 'Fixture lyrics');
      assert.equal(captured.at(-1).url, ikunOrigin + '/app/lyric');
    }
    const beforeEmptySuggestions = captured.length;
    assert.deepEqual(await native('discovery.searchSuggestions', { query: '  ', limit: 1 }), { items: [], nextCursor: null });
    assert.equal(captured.length, beforeEmptySuggestions);
    const suggestionRequest = { query: 'native suggestions', limit: 1 };
    const suggestionFirst = await native('discovery.searchSuggestions', suggestionRequest);
    assert.deepEqual(suggestionFirst.items, ['First']);
    assert.equal(suggestionFirst.total, 2);
    assert.ok(suggestionFirst.nextCursor);
    const suggestionCall = captured.at(-1);
    assert.equal(new URL(suggestionCall.url).pathname, '/v1/catalog/hk/search/suggestions');
    assert.equal(new URL(suggestionCall.url).searchParams.get('term'), 'native suggestions');
    const beforeSuggestionMismatch = captured.length;
    await assert.rejects(native('discovery.searchSuggestions', {
      ...suggestionRequest, query: 'other', cursor: suggestionFirst.nextCursor,
    }), /cursor/);
    assert.equal(captured.length, beforeSuggestionMismatch);
    assert.deepEqual(await native('discovery.searchSuggestions', {
      ...suggestionRequest, cursor: suggestionFirst.nextCursor,
    }), { items: ['Second'], nextCursor: null, total: 2 });
    suggestionsReply = { results: { suggestions: [{ searchTerm: 'Changed' }, { searchTerm: 'Second' }] } };
    await assert.rejects(native('discovery.searchSuggestions', {
      ...suggestionRequest, cursor: suggestionFirst.nextCursor,
    }), /temporary_unavailable|changed/i);
    suggestionsReply = {};
    await assert.rejects(native('discovery.searchSuggestions', suggestionRequest), /suggestions response is invalid/i);
    suggestionsReply = { __http: { status: 429, body: { message: card } } };
    await assert.rejects(native('discovery.searchSuggestions', suggestionRequest),
      error => /rate_limited/.test(error.stderr) && !error.stderr.includes(card));
    suggestionsReply = undefined;
    const beforeDiscovery = captured.length;
    const playlists = await native('discovery.playlists', { limit: 1 });
    assert.equal(playlists.items[0].id, 'pl.fixture');
    const charts = await native('discovery.charts', { limit: 1 });
    assert.equal(charts.items[0].id, 'hk:most-played');
    for (const entity of [playlists.items[0], charts.items[0]]) {
      const detail = await native('collections.get', { entity });
      assert.equal(detail.id, entity.id);
      assert.equal(detail.title, entity.type === 'chart' ? 'Top songs' : 'Collection pl.fixture');
      const ids = [];
      let cursor = null;
      do {
        const page = await native('collections.members', { entity, kind: 'music', limit: 1, cursor });
        assert.ok(page.items.length <= 1);
        ids.push(...page.items.map(item => item.id));
        cursor = page.nextCursor;
        assert.ok(cursor === null || typeof cursor === 'string' && page.items.length > 0);
        assert.ok(ids.length <= 3, 'native official pagination must terminate');
      } while (cursor !== null);
      assert.deepEqual(ids, ['1', '2', '3']);
    }
    assert.ok(captured.slice(beforeDiscovery).every(call => ['https://music.apple.com', 'https://amp-api.music.apple.com'].includes(new URL(call.url).origin)));
    const lyric = await native('lyrics.get', { entity: { id: '123' } });
    assert.equal(lyric.rawLrc, ttml);
    const nativeQuality = sourceName === 'linglan' ? 'flac24bit' : 'hires';
    const media = await native('media.resolve', { entity: { id: '123' }, quality: nativeQuality });
    assert.equal(media.type, 'apple-hls');
    assert.equal(media.quality, nativeQuality);
    assert.equal(media.url, undefined);
    assert.equal(media.appleMusic.playlistUrl, 'https://cdn.test/audio/' + (sourceName === 'linglan' ? 'alac-first.m3u8' : 'final.m3u8'));
    assert.equal(media.appleMusic.keyEndpoint, sourceName === 'linglan' ? '/api/music/key' : '/app/key');
    const key = await native('media.license', { payload: { ...media.appleMusic, uri: publicUri } });
    assert.deepEqual(key, template);
    assert.equal(JSON.parse(captured.at(-1).body).musicId, '0');
    const beforeForeign = captured.length;
    await assert.rejects(native('media.license', { payload: { adamId: '123', uri: trackUri,
      keyEndpoint: 'https://evil.test/api/music/key' } }));
    assert.equal(captured.length, beforeForeign);
    denyCatalog = true;
    await assert.rejects(native('discovery.searchSuggestions', { query: 'fixture', limit: 1 }), error =>
      !error.stderr.includes(card) && /signature_expired/.test(error.stderr));
    denyCatalog = false;
    for (const policy of ['cross-origin', 'loop', 'downgrade', 'excessive']) {
      webRedirectMode = policy;
      const before = captured.length;
      await assert.rejects(native('discovery.searchSuggestions', { query: 'fixture', limit: 1 }), /redirect/i);
      const webCalls = captured.slice(before);
      assert.ok(webCalls.every(call => new URL(call.url).origin === 'https://music.apple.com'));
      assert.equal(webCalls.length, policy === 'excessive' ? 4 : policy === 'loop' ? 2 : 1);
    }
    assert.deepEqual(failures, []);
  } finally {
    await new Promise(resolve => server.close(resolve));
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

for (const source of ['linglan','ikun']) test(source + ' honors runtime storefront and enriches catalog rows by ID', async () => {
  const plugin = loadSource(await generated(source), catalogFixture((request, url) => {
    if (!url.pathname.startsWith('/v1/catalog/')) return;
    assert.ok(url.pathname.startsWith('/v1/catalog/jp/'));
    if (url.pathname.endsWith('/artists')) {
      assert.equal(url.searchParams.get('ids'), '8');
      return {data:[{id:'99',attributes:{songCount:999}}, {id:'8',views:{'top-songs':{meta:{total:42}}}}]};
    }
    if (url.pathname.endsWith('/playlists')) {
      assert.equal(url.searchParams.get('ids'), 'pl.fixture');
      return {data:[{id:'pl.fixture',relationships:{tracks:{meta:{total:123},data:[song(1)]}}}]};
    }
    if (url.pathname.endsWith('/charts') && url.searchParams.has('genre')) {
      const genre = url.searchParams.get('genre');
      return {results:{songs:[{chart:'most-played',data:[{attributes:{artwork:{url:'https://image.test/'+genre+'/{w}.jpg'}}}]}]}};
    }
  }), {storefront:' JP '});
  assert.ok(plugin.manifest.userVariables.some(item=>item.key==='storefront'));
  const [artist] = await enumerate(plugin,'search',{kind:'artist',query:'fixture'});
  assert.equal(artist.songCount,42);
  assert.equal(artist.artist,undefined);
  const [playlist] = await enumerate(plugin,'search',{kind:'sheet',query:'fixture'});
  assert.equal(playlist.worksNum,123);
  const charts=await enumerate(plugin,'discovery.charts',{limit:3});
  assert.equal(charts.length,7);
  for(const chart of charts.slice(1)) {
    assert.ok(chart.id.startsWith('jp:'));
    assert.equal(chart.artwork,'https://image.test/'+chart.id.split(':')[2]+'/600.jpg');
  }
  assert.equal(plugin.calls.filter(call=>new URL(call.url).searchParams.has('genre')).length,6);
  plugin.sdk.settings.storefront='jp/invalid';
  await assert.rejects(invoke(plugin,'search',{query:'fixture',kind:'artist'}),/地区/);
});

test('Apple artist search counts visible tracks across short pages and never reports a partial count', async () => {
  const plugin = loadSource(await generated('linglan'), catalogFixture((request,url)=>{
    if(url.pathname.endsWith('/artists')) {
      assert.equal(url.searchParams.get('limit[artists:top-songs]'),'100');
      assert.equal(url.searchParams.has('include[songs]'),false);
      return {data:[{id:'8',views:{'top-songs':{data:[song(1)],next:'/v1/catalog/hk/artists/8/view/top-songs?offset=2'}}}]};
    }
    if(url.pathname.endsWith('/view/top-songs')) {
      assert.equal(url.searchParams.get('offset'),'2');
      return {data:[song(3),song(4)]};
    }
    if(url.pathname.endsWith('/search') && url.searchParams.get('types')==='playlists'){
      assert.equal(url.searchParams.get('extend[playlists]'),'trackCount');
      return {results:{playlists:{data:[{id:'pl.1',attributes:{name:'List',trackCount:68}}]}}};
    }
  }));
  assert.equal((await enumerate(plugin,'search',{kind:'artist',query:'fixture'}))[0].songCount,3);
  assert.equal((await enumerate(plugin,'search',{kind:'sheet',query:'fixture'}))[0].worksNum,68);
  assert.equal(plugin.calls.filter(call=>new URL(call.url).pathname.endsWith('/playlists')).length,0);
});

test('Apple artist search follows native offsets and rejects cursors after switching regions', async () => {
  const plugin = loadSource(await generated('ikun'), catalogFixture((request,url)=>{
    if (!url.pathname.endsWith('/search')) return;
    assert.equal(url.searchParams.get('limit'),'4');
    const offset=Number(url.searchParams.get('offset'));
    return {results:{artists:{
      data:Array.from({length:offset?1:4},(_,i)=>({id:String(i+offset+1),attributes:{name:'Artist',songCount:3}})),
      ...(!offset?{next:'/v1/catalog/hk/search?offset=4'}:{})
    }}};
  }));
  const request={kind:'artist',query:'fixture',limit:25};
  const first=await invoke(plugin,'search',request);
  assert.equal(first.items.length,4);
  const next={...request,cursor:first.nextCursor};
  assert.equal((await invoke(plugin,'search',next)).items[0].id,'5');
  plugin.sdk.settings.storefront='jp';
  await assert.rejects(invoke(plugin,'search',next),/cursor/);
});
test('AM uses catalog traits, batches missing rows and reads sizes only on demand', async () => {
  const plugin = loadSource(await generated('ikun'), catalogFixture((request, url) => {
    const track = song(1);
    track.attributes.audioTraits = ['lossy-stereo', 'lossless'];
    if (url.pathname.endsWith('/search')) return { results: { songs: { data: [track, ...[2,3].map(id => ({ ...song(id), attributes: {name: 'Unknown'} }))] } } };
    if (url.pathname.endsWith('/songs')) {
      assert.equal(url.searchParams.get('ids'), '2,3');
      return { data: [3, 2].map(id => ({ id: String(id), attributes: {
        audioTraits: id === 2 ? ['lossless', 'hi-res-lossless', 'atmos'] : ['lossy-stereo', 'spatial'],
      } })) };
    }
    if (url.pathname.endsWith('/songs/1')) {
      track.attributes.extendedAssetUrls = { enhancedHls: 'https://aod.itunes.apple.com/variants' };
      return { data: [track] };
    }
    if (url.hostname === 'aod.itunes.apple.com') {
      assert.equal(request.headers?.Authorization, undefined);
      if (url.pathname === '/variants') return masterPlaylist.replace('BANDWIDTH=128000', 'AVERAGE-BANDWIDTH=256000,BANDWIDTH=270000');
      if (url.pathname === '/aac-first.m3u8') return mediaPlaylist.replace('120@100', '120@102');
      if (url.pathname === '/alac-first.m3u8') return mediaPlaylist;
    }
  }));
  const { items } = await invoke(plugin, 'search', { kind: 'music', query: 'songs', limit: 3 });
  assert.deepEqual(plain(items.map(x => Object.keys(x.qualities))), [['320k','flac'], ['flac','hires','dolby'], ['320k']]);
  assert.equal(plugin.calls.filter(x => x.url.includes('/songs?')).length, 1);
  assert.equal(plugin.calls.some(x => x.url.includes('itunes.apple.com')), false);
  const request = { entity: items[0], quality: null, qualityDetails: true };
  const details = await invoke(plugin, 'media.prepare', request);
  assert.deepEqual(plain(details), { qualities: { '320k': { size: 3950592, estimated: true }, flac: { size: 220 } } });
  const count = plugin.calls.length;
  await invoke(plugin, 'media.prepare', request);
  assert.equal(plugin.calls.length, count);
  assert.equal((await invoke(plugin, 'media.prepare', {entity: items[0], quality: 'flac'})).protocol, 'lx');
});

test('AM keeps the supported catalog tiers when CDN metadata is unavailable or unsafe', async () => {
  for (const source of ['ikun', 'linglan']) {
    const plugin = loadSource(await generated(source), catalogFixture((request, url) => {
      if (!url.pathname.endsWith('/songs/1')) return;
      const track = song(1);
      track.attributes.audioTraits.push('hi-res-lossless', 'atmos');
      track.attributes.extendedAssetUrls = { enhancedHls: 'https://aod.itunes.apple.com.other.test/master' };
      return { data: [track] };
    }));
    const details = await invoke(plugin, 'media.prepare', { entity: { id: '1' }, quality: null, qualityDetails: true });
    assert.deepEqual(Object.keys(details.qualities), source === 'ikun' ? ikunQualities : qualities);
    assert.ok(plugin.calls.every(call => !call.url.includes('other.test')));
  }
});

test('AM deduplicates shared ALAC playlists and selects standard stereo and Atmos variants', async () => {
  const plugin = loadSource(await generated('ikun'), catalogFixture((request, url) => {
    if (url.pathname.endsWith('/songs/1')) {
      const track = song(1);
      track.attributes.audioTraits.push('hi-res-lossless', 'atmos');
      track.attributes.extendedAssetUrls = { enhancedHls: 'https://aod.itunes.apple.com/master' };
      return { data: [track] };
    }
    if (url.pathname === '/master') return [
      '#EXTM3U',
      '#EXT-X-STREAM-INF:BANDWIDTH=270000,CODECS="mp4a.40.2",AUDIO="audio-stereo-256-binaural"', 'ignored',
      '#EXT-X-STREAM-INF:BANDWIDTH=268000,CODECS="mp4a.40.2",AUDIO="audio-stereo-256"', 'aac',
      '#EXT-X-STREAM-INF:BANDWIDTH=1910000,CODECS="alac",AUDIO="audio-alac-stereo-48000-24"', 'alac',
      '#EXT-X-STREAM-INF:BANDWIDTH=770000,CODECS="ec-3",AUDIO="audio-atmos-2768"', 'atmos',
    ].join('\n');
    if (url.hostname === 'aod.itunes.apple.com') return mediaPlaylist;
  }));
  const request = { entity: { id: '1' }, qualityDetails: true };
  const [details] = await Promise.all([invoke(plugin, 'media.prepare', request), invoke(plugin, 'media.prepare', request)]);
  assert.deepEqual(plain(details.qualities), { '320k': { size: 220 }, flac: { size: 220 }, hires: { size: 220 }, dolby: { size: 220 } });
  assert.deepEqual(plugin.calls.filter(call => call.url.includes('aod.itunes.apple.com')).map(call => new URL(call.url).pathname).sort(),
    ['/aac', '/alac', '/atmos', '/master']);
});

test('AM ranks ALAC by declared format and never infers initialization bytes from a gap', async () => {
  const plugin = loadSource(await generated('ikun'), catalogFixture((request, url) => {
    if (url.pathname.endsWith('/songs/1')) {
      const track = song(1);
      track.attributes.audioTraits.push('hi-res-lossless');
      track.attributes.extendedAssetUrls = { enhancedHls: 'https://aod.itunes.apple.com/master' };
      return { data: [track] };
    }
    if (url.pathname === '/master') return [
      '#EXTM3U',
      '#EXT-X-STREAM-INF:BANDWIDTH=2000000,CODECS="alac",AUDIO="audio-alac-stereo-44100-16"', 'cd',
      '#EXT-X-STREAM-INF:BANDWIDTH=1900000,CODECS="alac",AUDIO="audio-alac-stereo-96000-24"', 'hd',
    ].join('\n');
    if (url.pathname === '/hd') return mediaPlaylist.replace('120@100', '345@100');
    if (url.pathname === '/cd') return mediaPlaylist.replace(/#EXT-X-MAP:.*\n/, '');
  }));
  const result = await invoke(plugin, 'media.prepare', { entity: { id: '1' }, qualityDetails: true });
  assert.deepEqual(plain(result.qualities), { '320k': {}, flac: {}, hires: { size: 445 } });
});
