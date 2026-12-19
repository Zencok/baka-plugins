const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const crypto = require('node:crypto');
const { generateSourceHandler } = require('../functions/v2-source-handler');
const { SOURCE_CONFIG } = require('../functions/source-config');
const plugin = require('../functions/v2-plugin');
const subscription = require('../functions/v2-subscription');

test('V2 Apple packages use only a normalized deployment storefront', async () => {
  const previous = process.env.AM_STOREFRONT;
  try {
    for (const endpoint of [plugin, require('../functions/v2-plugin-eo')]) {
      for (const source of ['ikun', 'linglan']) {
        for (const [raw, expected] of [[undefined, 'hk'], [' JP ', 'jp'], ['us', 'us'], ['cn/extra', 'hk'], ['KR', 'hk']]) {
          if (raw === undefined) delete process.env.AM_STOREFRONT;
          else process.env.AM_STOREFRONT = raw;
          const response = await endpoint.handler({
            httpMethod: 'GET',
            queryStringParameters: { plugin: 'am', source, key: 'fixture', storefront: 'gb' },
          });
          assert.equal(response.statusCode, 200);
          assert.deepEqual(response.body.match(/const AM_STOREFRONT = "[a-z]+";/g), [`const AM_STOREFRONT = "${expected}";`]);
        }
      }
    }
  } finally {
    if (previous === undefined) delete process.env.AM_STOREFRONT;
    else process.env.AM_STOREFRONT = previous;
  }
});

test('V1/V2 links prefer event baseUrl and fall back to deployment URLs', async () => {
  const v1Plugin = require('../functions/plugin');
  const v1Subscription = require('../functions/subscription');
  const previous = { BASE_URL: process.env.BASE_URL, URL: process.env.URL };
  const query = { source: 'ikun', key: 'sample&key' };
  try {
    for (const [baseUrl, configured, deployment, expected] of [
      ['https://request.example/prefix///', 'https://configured.example', 'https://deployment.example', 'https://request.example/prefix'],
      [undefined, 'https://configured.example/', 'https://deployment.example', 'https://configured.example'],
      [undefined, undefined, 'https://deployment.example/', 'https://deployment.example'],
      [undefined, undefined, undefined, 'https://music.cwo.cc.cd'],
      ['', '', 'https://deployment.example', 'https://deployment.example'],
      [null, 'https://configured.example', undefined, 'https://configured.example'],
      ['http://request.example/prefix/', undefined, undefined, 'https://request.example/prefix'],
      [undefined, 'http://configured.example/', undefined, 'https://configured.example'],
      ['http://localhost:3000/', undefined, undefined, 'http://localhost:3000'],
      ['http://127.0.0.1:3000/', undefined, undefined, 'http://127.0.0.1:3000'],
    ]) {
      for (const [name, value] of Object.entries({ BASE_URL: configured, URL: deployment })) {
        if (value === undefined) delete process.env[name];
        else process.env[name] = value;
      }
      const event = { httpMethod: 'GET', headers: {}, queryStringParameters: query };
      if (baseUrl !== undefined) event.baseUrl = baseUrl;
      for (const [sub, provider, prefix] of [
        [v1Subscription, v1Plugin, '/v1/plugins/'],
        [subscription, plugin, '/v2/plugins/'],
      ]) {
        const response = await sub.handler(event);
        assert.equal(response.statusCode, 200, response.body);
        const entries = JSON.parse(response.body).plugins;
        const paidUrl = expected + prefix + 'wy.js?source=ikun&key=sample%26key';
        assert.ok(entries.some(entry => entry.url === paidUrl), paidUrl);
        assert.ok(entries.some(entry => entry.url === expected + prefix + 'bilibili.js'));
        const served = await provider.handler({ ...event, queryStringParameters: { ...query, plugin: 'wy.js' } });
        assert.equal(served.statusCode, 200);
        const updateUrl = served.body.match(/const UPDATE_URL\s*=\s*("[^\n]*");/);
        assert.ok(updateUrl);
        assert.equal(JSON.parse(updateUrl[1]), paidUrl);
        if (provider === plugin) {
          const free = await provider.handler({ ...event, queryStringParameters: { ...query, plugin: 'bilibili' } });
          assert.equal(free.statusCode, 200);
          assert.equal(JSON.parse(free.body.match(/const UPDATE_URL = ("[^\n]*");/)[1]), expected + prefix + 'bilibili.js');
        }
      }
    }
  } finally {
    for (const [name, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[name];
      else process.env[name] = value;
    }
  }
});

test('Netlify routes force dynamic V2 responses and package runtime-read dependencies', () => {
  const fs = require('node:fs');
  const path = require('node:path');
  const config = fs.readFileSync(path.join(__dirname, '../netlify.toml'), 'utf8');
  const redirects = [...config.matchAll(/\[\[redirects\]\]([\s\S]*?)(?=\[\[redirects\]\]|$)/g)].map(match => match[1]);
  for (const [from, to] of [
    ['/api/v2/subscription', '/.netlify/functions/v2-subscription'],
    ['/api/v2/subscription.json', '/.netlify/functions/v2-subscription'],
    ['/v2/plugins/:plugin', '/.netlify/functions/v2-plugin?plugin=:plugin'],
    ['/api/subscription', '/.netlify/functions/subscription'],
    ['/api/subscription.json', '/.netlify/functions/subscription'],
    ['/plugins/:plugin', '/.netlify/functions/plugin?plugin=:plugin'],
    ['/plugin/:plugin', '/.netlify/functions/plugin?plugin=:plugin'],
    ['/v1/api/subscription', '/.netlify/functions/v1-subscription'],
    ['/v1/api/subscription.json', '/.netlify/functions/v1-subscription'],
    ['/v1/plugins/:plugin', '/.netlify/functions/v1-plugin?plugin=:plugin'],
    ['/v1/plugin/:plugin', '/.netlify/functions/v1-plugin?plugin=:plugin'],
  ]) {
    const rule = redirects.find(value => value.includes('from = "' + from + '"'));
    assert.ok(rule, from);
    assert.ok(rule.includes('to = "' + to + '"'));
    assert.match(rule, /status\s*=\s*200/);
    assert.match(rule, /force\s*=\s*true/);
  }
  assert.match(config, /node_bundler\s*=\s*"zisi"/);
  assert.match(config, /included_files\s*=\s*\["plugins\/\*\*",\s*"functions\/\*\*"\]/);
});

test('credential-specific V2 documents forbid shared caching and source transformation', async () => {
  const query = { source: 'ikun', key: 'key&value.json' };
  for (const response of [
    await subscription.handler({ httpMethod: 'GET', queryStringParameters: query }),
    await plugin.handler({ httpMethod: 'GET', queryStringParameters: { ...query, plugin: 'am' } }),
  ]) {
    assert.equal(response.statusCode, 200);
    for (const directive of ['private', 'no-store', 'no-transform']) assert.ok(response.headers['Cache-Control'].includes(directive));
    assert.equal(response.headers['X-Content-Type-Options'], 'nosniff');
  }
  assert.equal((await subscription.handler({ httpMethod: 'GET', queryStringParameters: null })).statusCode, 400);
});
function fixture(config, platform, responses, key = 'test-key') {
  const calls = [];
  const sdk = {
    storage: { get: async () => 'fixture-device' },
    session: {
      open: () => 'fixture-session',
      request: async (handle, options) => { assert.equal(handle, 'fixture-session'); calls.push(options); const next = responses.shift(); if (next instanceof Error) throw next; return { status: 200, body: next }; },
    },
    http: { request: async options => { calls.push(options); const next = responses.shift(); if (next instanceof Error) throw next; return { status: 200, body: next }; } },
    bytes: { encode: value => Buffer.from(value).toString('hex') },
    crypto: { hash: (algorithm, hex) => crypto.createHash(algorithm).update(Buffer.from(hex, 'hex')).digest('hex'), randomBytes: n => 'ab'.repeat(n) },
  };
  const code = generateSourceHandler(config, platform, key, 'https://distribution.test/v2/plugins/' + platform);
  assert.doesNotMatch(code, /axios(?:_1)?\s*[.(]|crypto-js|require\(/);
  const scope = { module: { exports: {} } };
  vm.runInNewContext(code + '\nmodule.exports={requestMusicUrl,api:typeof requestAppleMusicApi === "function" ? requestAppleMusicApi : null};', scope);
  return { ...scope.module.exports, calls, sdk, code };
}
const audio = Buffer.from('ID3audio').toString('hex');
test('ikun and query source adapters use direct SDK calls and encode identifiers', async () => {
  const f = fixture(plugin.selectedSource({ source: 'ikun', key: 'test-key' }).config, 'qq', [{ code: 200, url: 'https://audio.test/qq' }]);
  assert.equal((await f.requestMusicUrl({ songmid: 'abc' }, 'flac', f.sdk)).url, 'https://audio.test/qq');
  assert.equal(f.calls[0].path, '/app/getUrl');
  assert.deepEqual(JSON.parse(JSON.stringify(f.calls[0].body)), { platform: 'qq', musicId: 'abc', quality: 'flac', authst: 'test-key' });
  assert.equal(f.calls[0].headers, undefined);
  const q = fixture(SOURCE_CONFIG.linglan, 'wy', [{ code: 200, url: 'https://audio.test/wy' }]);
  await q.requestMusicUrl({ id: 'a&b/?' }, 'flac', q.sdk);
  assert.equal(new URL(q.calls[0].url).searchParams.get('songId'), 'a&b/?');
  assert.equal(new URL(q.calls[0].url).searchParams.get('source'), 'wy');
  const qq = fixture(plugin.selectedSource({ source: 'linglan', key: 'test-key' }).config, 'qq', [{ code: 200, url: 'https://audio.test/qq-plus' }]);
  assert.equal((await qq.requestMusicUrl({ songmid: '510240500' }, 'atmos_plus', qq.sdk)).url, 'https://audio.test/qq-plus');
  const qqUrl = new URL(qq.calls[0].url);
  assert.equal(qqUrl.searchParams.get('source'), 'tx');
  assert.equal(qqUrl.searchParams.get('songId'), '510240500');
  assert.equal(qqUrl.searchParams.get('quality'), 'atmos_plus');
  assert.equal(qq.calls[0].headers['X-API-Key'], 'test-key');
});
test('lxmusic applies configured source mapping and auth header', async () => {
  const f = fixture({ url: 'https://api.test', apiType: 'lxmusic', authHeader: 'X-Token', sourceMap: { tx: 'qq' } }, 'qq', [{ code: 0, url: 'https://audio.test/lx' }]);
  assert.equal((await f.requestMusicUrl({ songmid: 'a/b' }, 'flac', f.sdk)).url, 'https://audio.test/lx');
  assert.equal(f.calls[0].url, 'https://api.test/url/qq/a%2Fb/flac');
  assert.equal(f.calls[0].headers['X-Token'], 'test-key');
});
test('Apple source adapter retains public authentication and endpoint envelope', async () => {
  const f = fixture(plugin.selectedSource({ source: 'ikun', key: 'test-key' }).config, 'am', [{ code: 200, data: { items: [] } }]);
  assert.equal((await f.api('/music/search', { source: 'am', keyword: 'test' }, f.sdk)).code, 200);
  assert.equal(f.calls[0].path, '/app/search');
  assert.equal(f.calls[0].body.authst, 'test-key');
  assert.equal(f.calls[0].headers, undefined);
});
test('OI packet preserves SHA256 core, XOR framing and MD5 trailer using SDK primitives', async () => {
  const key = '0123456789abcdef0123456789abcdef';
  const f = fixture(SOURCE_CONFIG.oi, 'wy', [{ code: 200, data: { url: 'https://audio.test/oi', quality: 'lossless', ekey: 'encrypted' } }], key);
  const result = await f.requestMusicUrl({ id: 42 }, 'flac', f.sdk);
  assert.equal(result.ekey, 'encrypted');
  const packet = new URL(f.calls[0].url).searchParams.get('Oimc');
  assert.match(packet, /^v2[0-8][0-9a-f]+$/);
  const core = packet.slice(-48, -32), encrypted = packet.slice(16, -48), tail = packet.slice(-32);
  const digest = crypto.createHash('sha256').update('42' + key).digest('hex');
  assert.equal(core, [7,15,3,21,45,36,18,27,55,14,26,39,40,8,19,48].map(i => digest[i]).join(''));
  assert.equal(tail, crypto.createHash('md5').update(encrypted + core + key).digest('hex'));
  const bytes = Buffer.from(encrypted, 'hex');
  const plain = [...bytes.subarray(1)].map((b, i) => String.fromCharCode(b ^ core.charCodeAt(i % 16) ^ bytes[0])).join('');
  assert.equal(plain, 'server=wy&id=42&type=song&level=lossless&format=json&getEekey=1&onlyGetUrl=1&sign=' + core);
});
test('xinghai refreshes rejected token and verifies byte signatures', async () => {
  const f = fixture(SOURCE_CONFIG.xinghai, 'qq', [
    { data: { token: 'first' } }, { auth: { tk_mismatch: true } },
    { data: { token: 'second' } }, { code: 200, url: 'https://audio.test/direct' }, audio,
  ], '');
  assert.equal((await f.requestMusicUrl({ songmid: 'mid' }, 'flac', f.sdk)).url, 'https://audio.test/direct');
  assert.equal(f.calls[1].headers['X-Token'], 'first');
  assert.equal(f.calls[3].headers['X-Token'], 'second');
  assert.equal(new URL(f.calls[3].url).searchParams.get('source'), 'qq');
  assert.equal(f.calls[4].responseType, 'bytes');
});
test('aggregate sources preserve provider ordering, fallback and QQ quality fields', async () => {
  for (const source of ['cihedai', 'quandouyao']) {
    const f = fixture(SOURCE_CONFIG[source], 'qq', [{ song_play_url_sq: 'https://audio.test/sq' }, audio], '');
    assert.equal((await f.requestMusicUrl({ songmid: 'mid' }, 'flac', f.sdk)).url, 'https://audio.test/sq');
    assert.match(f.calls[0].url, /tang\.api\.s01s\.cn/);
    const providers = SOURCE_CONFIG[source].platformProviders['wy.js'];
    const responses = providers[0].type === 'xinghai'
      ? [{ data: { token: 'token' } }, { code: 500 }, { code: 200, url: 'https://audio.test/wy' }, audio]
      : [{ code: 500 }, { data: { token: 'token' } }, { code: 200, url: 'https://audio.test/wy' }, audio];
    const g = fixture(SOURCE_CONFIG[source], 'wy', responses, '');
    assert.equal((await g.requestMusicUrl({ id: 42 }, 'flac', g.sdk)).url, 'https://audio.test/wy');
    assert.ok(g.calls[0].url.startsWith(providers[0].url));
  }
});
test('V2 source/key validation never applies V1 json suffix rewriting', async () => {
  assert.throws(() => plugin.selectedSource({ source: 'ikun.json', key: 'test' }), /Invalid source/);
  assert.throws(() => plugin.selectedSource({ source: 'ikun' }), /key required/);
  assert.throws(() => plugin.selectedSource({ source: 'oi', key: 'bad' }), /OI key/);
  const selected = plugin.selectedSource({ source: 'ikun', key: 'a&b/.json' });
  const url = new URL(plugin.pluginUrl({}, 'qq', selected));
  assert.equal(url.searchParams.get('key'), 'a&b/.json');
  assert.equal(new URL(plugin.pluginUrl({}, 'bilibili', selected)).search, '');
  for (const raw of ['../qq', 'qq.js.js', 'toString', 'qq.json']) {
    assert.equal((await plugin.handler({ httpMethod: 'GET', queryStringParameters: { plugin: raw, key: 'test' } })).statusCode, 400);
  }
});
test('V2 subscription metadata is extracted without host modules or network', () => {
  const source = '// @baka-provider 2\nconst manifest={apiVersion:2,kind:"provider",id:"cc.baka.qq",sourceId:"qq.v1",name:"QQ",author:"Public",version:"1.0.0"};module.exports={manifest,handlers:{}}';
  assert.equal(subscription.manifestOf(source, 'qq').author, 'Public');
  assert.throws(() => subscription.manifestOf(source.replace('// @baka-provider 2\n', ''), 'qq'), /Exact V2 source marker/);
  assert.throws(() => subscription.manifestOf(source.replace('cc.baka.qq', 'lyra.mesh.qq'), 'qq'));
});
test('distribution serves suffixless and js routes with manifest-derived subscription metadata', async () => {
  const selected = { source: 'ikun', key: 'a&b/.json' };
  const sub = await subscription.handler({ httpMethod: 'GET', queryStringParameters: selected });
  assert.equal(sub.statusCode, 200, sub.body);
  const entries = JSON.parse(sub.body).plugins;
  assert.equal(entries.length, 9);
  for (const entry of entries) {
    const platform = entry.id.split('.').at(-1);
    for (const suffix of ['', '.js']) {
      const served = await plugin.handler({ httpMethod: 'GET', path: '/v2/plugins/' + platform + suffix, queryStringParameters: selected });
      assert.equal(served.statusCode, 200, served.body);
      assert.match(served.body, /^\/\/ @baka-provider 2/);
      assert.doesNotMatch(served.body, /axios(?:_1)?\s*[.(]|crypto-js|require\(/);
      const context = { module: { exports: {} } };
      vm.runInNewContext(served.body, context, { timeout: 1000 });
      assert.equal(context.module.exports.manifest.id, entry.id);
      assert.equal(context.module.exports.manifest.name, entry.name);
      assert.equal(context.module.exports.manifest.version, entry.version);
      assert.equal(context.module.exports.manifest.author, 'BakaMusic');
      assert.equal(entry.author, 'BakaMusic');
    }
  }
});


test('every configured V2 source emits loadable SDK-only providers and correct quality overrides', async () => {
  for (const source of Object.keys(SOURCE_CONFIG)) {
    const key = source === 'oi' ? '0123456789abcdef0123456789abcdef' : 'sample&key.json';
    const { config } = plugin.selectedSource({ source, key });
    const sub = await subscription.handler({ httpMethod: 'GET', queryStringParameters: { source, key } });
    assert.equal(sub.statusCode, 200, source + ': ' + sub.body);
    for (const entry of JSON.parse(sub.body).plugins) {
      const platform = entry.id.split('.').at(-1);
      const served = await plugin.handler({ httpMethod: 'GET', queryStringParameters: { plugin: platform, source, key } });
      assert.equal(served.statusCode, 200, source + '/' + platform);
      const scope = { module: { exports: {} } };
      vm.runInNewContext(served.body, scope, { timeout: 1000 });
      const manifest = scope.module.exports.manifest;
      assert.equal(manifest.sourceId, platform + '.v1');
      assert.equal(manifest.version, platform === 'qq-k' ? '1.0.8' : platform === 'soda' ? '1.1.2' : platform === 'kg' ? '1.1.8' : platform === 'kw' ? '1.2.0' : platform === 'mg' ? '1.0.7' : platform === 'wy' ? '1.1.7' : platform === 'am' ? '1.0.8' : platform === 'qq' ? '1.2.1' : '1.0.5');
      if (['qq', 'qq-k', 'kw', 'kg', 'wy'].includes(platform)) {
        assert.ok(!manifest.capabilities.includes('library.playlists'));
        assert.deepEqual(Array.from(manifest.optionalCapabilities), ['library.playlists']);
        assert.equal(typeof scope.module.exports.handlers.library.playlists, 'function');
      }
      if (config.plugins[platform + '.js']) assert.deepEqual(Array.from(manifest.supportedQualities), config.plugins[platform + '.js']);
      assert.doesNotMatch(served.body, /axios(?:_1)?\s*[.(]|crypto-js|require\(/);
    }
  }
});
