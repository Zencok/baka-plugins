const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const http = require('node:http');
const v1 = require('../functions/plugin');
const v2 = require('../functions/v2-plugin');
const subscription = require('../functions/subscription');
const v2Subscription = require('../functions/v2-subscription');
const { generateSourceHandler } = require('../functions/v2-source-handler');
const { SOURCE_CONFIG } = require('../functions/source-config');

const key = 'fixture-kunyin-$&-key&only';
const endpoint = 'https://c.wwwweb.top/app/getUrl';
const plain = value => JSON.parse(JSON.stringify(value));
const platforms = { wy: 'wyy', qq: 'qq', kg: 'kugou', kw: 'kuwo', am: 'apple' };
const qualities = {
  wy: ['128k', '320k', 'flac', 'hires', 'atmos', 'atmos_plus', 'master'],
  qq: ['128k', '320k', 'flac', 'hires', 'atmos', 'master'],
  kg: ['128k', '320k', 'flac', 'hires', 'master'],
  kw: ['128k', '320k', 'flac', 'hires', 'atmos', 'master'],
  am: ['320k', 'flac', 'hires', 'dolby'],
};
const v2Qualities = {
  ...qualities,
  wy: [...qualities.wy, 'dolby', 'atmos_pro'],
  qq: [...qualities.qq, 'dolby'],
};
const baseHash = 'ABCDEF0123456789ABCDEF0123456789';
const itemFor = platform => platform === 'qq'
  ? { id: 123, songmid: 'fixtureSongMid' }
  : platform === 'kg'
    ? { id: baseHash, hash: baseHash, sqhash: 'C'.repeat(32), '320hash': 'D'.repeat(32) }
    : { id: platform === 'kw' ? 'MUSIC_123' : '123' };
const musicIdFor = platform => platform === 'qq' ? 'fixtureSongMid' : platform === 'kg' ? baseHash.toLowerCase() : '123';
const wireQuality = (platform, quality) => platform === 'wy'
  ? quality === 'atmos_pro' ? 'vivid' : quality === 'atmos' ? 'atmos_plus' : quality === 'atmos_plus' ? 'atmos' : quality
  : quality;
const sourceConfig = () => v2.selectedSource({ source: 'ikun', key }).config;
const mediaHeaders = { 'content-type': 'application/json', 'user-agent': 'okhttp/5.5.1', 'accept-encoding': 'gzip' };
const effectiveHeaders = (headers, excluded = []) => Object.fromEntries(Object.entries(headers)
  .filter(([name, value]) => value !== undefined && !excluded.includes(name.toLowerCase()))
  .map(([name, value]) => [name.toLowerCase(), value]));

function transport(respond) {
  const calls = [];
  const opened = [];
  const axios = async options => {
    calls.push({ url: options.url, body: plain(options.data), config: options });
    return { status: 200, data: await respond(calls.at(-1)) };
  };
  axios.default = axios;
  axios.post = (url, body, config = {}) => axios({ ...config, url, method: 'POST', data: body });
  axios.get = async () => { throw new Error('Unexpected GET request'); };
  const sdk = {
    settings: {},
    log: { debug() {}, info() {}, warn() {}, error() {} },
    bytes: { encode: text => Buffer.from(text).toString('hex') },
    crypto: { hash: (algorithm, hex) => crypto.createHash(algorithm).update(Buffer.from(hex, 'hex')).digest('hex') },
    http: { request: async options => {
      calls.push({ url: options.url, body: options.body ? JSON.parse(options.body) : null, config: options });
      return { status: 200, body: await respond(calls.at(-1)) };
    } },
    storage: { get: async () => 'fixture-device', set: async () => {} },
    session: {
      open(config) {
        opened.push(true);
        assert.deepEqual(Object.keys(config).sort(), ['baseUrl', 'deviceId', 'keyVer', 'proofSecret', 'serverPublicKey']);
        assert.equal(Number.isSafeInteger(config.keyVer), true);
        assert.equal(/^[a-f0-9]{64}$/i.test(config.serverPublicKey), true);
        assert.equal(/^[a-f0-9]{64}$/i.test(config.proofSecret), true);
        assert.equal(Object.hasOwn(config, 'platform'), false);
        assert.equal(Object.hasOwn(config, 'appVer'), false);
        assert.equal(config.deviceId, 'fixture-device');
        return 'fixture-session';
      },
      async request(handle, options) {
        assert.equal(handle, 'fixture-session');
        assert.equal(typeof options.body, 'object');
        assert.equal(options.method, 'POST');
        calls.push({ native: true, url: 'session:' + options.path, body: plain(options.body), config: plain(options) });
        return { status: 200, body: await respond(calls.at(-1)) };
      },
    },
  };
  return { calls, opened, axios, sdk };
}

test('V2 protected adapter stays idle at import and opens one session for concurrent explicit requests', async () => {
  const f = await adapter(2, 'qq', async () => ({ code: 200, url: 'https://audio.example.test/fixture' }));
  assert.equal(f.calls.length, 0);
  assert.equal(f.opened.length, 0);
  let stored;
  let writes = 0;
  let randomCalls = 0;
  f.sdk.crypto.randomBytes = size => { randomCalls++; assert.equal(size, 24); return 'a'.repeat(size * 2); };
  f.sdk.storage = {
    get: async () => stored,
    set: async (name, value) => { assert.equal(name, 'native.session.device'); writes++; stored = value; },
  };
  const open = f.sdk.session.open;
  f.sdk.session.open = config => { assert.equal(config.deviceId, stored); return open({ ...config, deviceId: 'fixture-device' }); };
  await Promise.all([f.request(itemFor('qq'), 'flac'), f.request(itemFor('qq'), 'flac')]);
  await f.request(itemFor('qq'), 'flac');
  assert.equal(randomCalls, 1);
  assert.equal(writes, 1);
  assert.equal(f.opened.length, 1);
  assert.equal(f.calls.length, 3);
});

test('V2 protected adapter retries failed local opening and redacts native HTTP failures', async () => {
  const f = await adapter(2, 'qq', async () => ({ code: 200, url: 'https://audio.example.test/fixture' }));
  const open = f.sdk.session.open;
  let attempts = 0;
  f.sdk.session.open = config => {
    if (++attempts === 1) throw new Error(key + ' private opening diagnostic');
    return open(config);
  };
  await assert.rejects(f.request(itemFor('qq'), 'flac'), error => !error.message.includes(key) && !error.message.includes('diagnostic'));
  assert.equal(f.calls.length, 0);
  await f.request(itemFor('qq'), 'flac');
  assert.equal(attempts, 2);
  f.sdk.session.request = async () => ({ status: 403, body: { code: 200, url: 'https://audio.example.test/rejected' } });
  await assert.rejects(f.request(itemFor('qq'), 'flac'));
});

test('V2 protected adapter asks older clients to update before opening or sending requests', async () => {
  for (const session of [undefined, {}, { open() {} }]) {
    const f = await adapter(2, 'qq', async () => { throw new Error('Unexpected request'); });
    f.sdk.session = session;
    await assert.rejects(f.request(itemFor('qq'), 'flac'), /更新客户端/);
    assert.equal(f.opened.length, 0);
    assert.equal(f.calls.length, 0);
  }
});

async function generatedV1(platform, credential = key) {
  const response = await v1.handler({ httpMethod: 'GET', path: '/plugins/' + platform + '.js',
    queryStringParameters: { source: 'ikun', key: credential } }, {});
  assert.equal(response.statusCode, 200, response.body);
  return response.body;
}

async function generatedV1Handler(platform, credential = key) {
  const source = await generatedV1(platform, credential);
  const [before, after] = fs.readFileSync(path.join(__dirname, '../plugins/v1', platform + '.js'), 'utf8').split('// {{REQUEST_HANDLER}}');
  const end = source.indexOf(after.slice(0, 80), before.length);
  assert.ok(end > before.length);
  return source.slice(before.length, end);
}

async function adapter(version, platform, respond, credential = key) {
  const network = transport(respond);
  let code;
  if (version === 1) {
    code = await generatedV1Handler(platform, credential);
  } else {
    code = generateSourceHandler(sourceConfig(), platform, credential, 'https://plugins.test/v2/plugins/' + platform);
    assert.doesNotMatch(code, /axios(?:_1)?\s*[.(]|require\(|crypto-js/);
  }
  const scope = { module: { exports: {} }, axios_1: network.axios };
  vm.runInNewContext(code + '\nmodule.exports = { requestMusicUrl };', scope);
  return { ...network, request: (item, quality) => version === 1
    ? scope.module.exports.requestMusicUrl(platform === 'qq' ? 'tx' : platform,
      platform === 'qq' ? item.songmid : platform === 'kg' && quality === 'flac' ? item.sqhash || item.id : item.id,
      quality, item)
    : scope.module.exports.requestMusicUrl(item, quality, network.sdk) };
}

function assertMediaCall(call, platform, quality) {
  assert.equal(call.url, call.native ? 'session:/app/getUrl' : endpoint);
  assert.equal(call.config.method, 'POST');
  assert.deepEqual(call.body, { platform: platforms[platform], musicId: musicIdFor(platform), quality: wireQuality(platform, quality), authst: key });
  assert.deepEqual(Object.keys(call.body), ['platform', 'musicId', 'quality', 'authst']);
  if (call.native) {
    assert.equal(Object.hasOwn(call.config, 'headers'), false);
    assert.equal(Object.hasOwn(call.config, 'url'), false);
  } else assert.deepEqual(effectiveHeaders(call.config.headers), mediaHeaders);
}

async function localMediaReceiver(t) {
  const calls = [];
  const server = http.createServer((request, response) => {
    const chunks = [];
    request.on('data', chunk => chunks.push(chunk));
    request.on('end', () => {
      const body = Buffer.concat(chunks);
      calls.push({ method: request.method, path: request.url, headers: request.headers, body });
      response.writeHead(200, { 'Content-Type': 'application/json' });
      response.end(JSON.stringify({ code: 200, url: 'https://audio.example.test/fixture', quality: JSON.parse(body).quality }));
    });
  });
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(0, '127.0.0.1', resolve);
  });
  t.after(() => new Promise((resolve, reject) => {
    server.closeAllConnections();
    server.close(error => error ? reject(error) : resolve());
  }));
  return { calls, origin: 'http://127.0.0.1:' + server.address().port };
}

function localSdk() {
  const calls = [];
  return { calls, http: { request: options => new Promise((resolve, reject) => {
    // Native SDK arguments cross a JSON boundary before the host sends HTTP.
    const requestOptions = plain(options);
    calls.push(requestOptions);
    const request = http.request(requestOptions.url, { method: requestOptions.method, headers: requestOptions.headers }, response => {
      const chunks = [];
      response.on('data', chunk => chunks.push(chunk));
      response.on('error', reject);
      response.on('end', () => {
        try { resolve({ status: response.statusCode, body: JSON.parse(Buffer.concat(chunks)) }); }
        catch (error) { reject(error); }
      });
    });
    request.on('error', reject);
    request.end(requestOptions.body);
  }) } };
}

for (const version of [1]) test(`ikun V${version}: real loopback HTTP preserves exactly three media headers and ordered UTF-8 JSON`, async t => {
  const receiver = await localMediaReceiver(t);
  const credential = 'fixture-kunyin-密钥-🎵-$&-only';
  const axios = require('axios').create({ proxy: false });
  const sdk = localSdk();
  for (const [platform, levels] of Object.entries({ wy: ['atmos', 'atmos_plus'], qq: ['atmos'], kg: ['flac', 'master'], kw: ['atmos'], am: ['hires'] })) {
    let code;
    if (version === 1) {
      code = await generatedV1Handler(platform, credential);
      const declaration = 'const API_URL = ' + JSON.stringify(sourceConfig().url) + ';';
      assert.ok(code.includes(declaration));
      code = code.replace(declaration, 'const API_URL = ' + JSON.stringify(receiver.origin) + ';');
    } else code = generateSourceHandler({ ...sourceConfig(), url: receiver.origin }, platform, credential, 'https://plugins.test/v2/plugins/' + platform);
    const scope = { module: { exports: {} }, axios_1: axios };
    vm.runInNewContext(code + '\nmodule.exports = { requestMusicUrl };', scope);
    for (const quality of levels) {
      const item = itemFor(platform);
      const result = version === 1
        ? await scope.module.exports.requestMusicUrl(platform === 'qq' ? 'tx' : platform,
          platform === 'qq' ? item.songmid : platform === 'kg' && quality === 'flac' ? item.sqhash : item.id, quality, item)
        : await scope.module.exports.requestMusicUrl(item, quality, sdk);
      assert.equal(result.quality, quality);
      const call = receiver.calls.at(-1);
      const expected = JSON.stringify({ platform: platforms[platform], musicId: musicIdFor(platform), quality: wireQuality(platform, quality), authst: credential });
      assert.equal(call.method, 'POST');
      assert.equal(call.path, '/app/getUrl');
      assert.equal(call.body.toString('utf8'), expected);
      assert.deepEqual(call.body, Buffer.from(expected));
      assert.equal(call.headers['content-length'], String(Buffer.byteLength(expected)));
      assert.deepEqual(effectiveHeaders(call.headers, ['host', 'connection', 'content-length', 'transfer-encoding']), mediaHeaders);
      if (version === 2) assert.equal(Object.hasOwn(sdk.calls.at(-1).headers, 'Accept'), false);
    }
  }
  assert.equal(receiver.calls.length, 7);
});

test('ikun uses explicit client quality lists and keeps V1/V2 subscription URLs and credentials stable', async () => {
  for (const [platform, list] of Object.entries(v2Qualities)) assert.deepEqual(sourceConfig().plugins[platform + '.js'], list);
  for (const [platform, list] of Object.entries(qualities)) assert.deepEqual(SOURCE_CONFIG.ikun.plugins[platform + '.js'], list);
  for (const [service, credential] of [[subscription, key + '.json'], [v2Subscription, key]]) {
    const response = await service.handler({ httpMethod: 'GET', headers: {}, queryStringParameters: { source: 'ikun', key: credential } }, {});
    assert.equal(response.statusCode, 200);
    for (const entry of JSON.parse(response.body).plugins) {
      const url = new URL(entry.url);
      if (['bilibili.js', 'mg.js', 'soda.js'].some(file => url.pathname.endsWith('/' + file))) assert.equal(url.search, '');
      else {
        assert.equal(url.searchParams.get('source'), 'ikun');
        assert.equal(url.searchParams.get('key'), key);
      }
    }
  }
});

for (const version of [1, 2]) for (const platform of Object.keys(platforms)) {
  test(`ikun V${version} ${platform}: declared tiers construct Kunyin POST through a synthetic transport`, async () => {
    const f = await adapter(version, platform, async call => ({ code: 200, url: 'https://audio.example.test/fixture',
      quality: call.body.quality, _cacheTTL: 73, ekey: 'fixture-only-encryption-key',
      ...(platform === 'am' ? { adamId: '123', codec: 'alac', audioGroup: 'lossless', keyEndpoint: '/music/key' } : {}) }));
    const supported = (version === 2 ? v2Qualities : qualities)[platform];
    for (const quality of supported) {
      const result = await f.request(itemFor(platform), quality);
      assertMediaCall(f.calls.at(-1), platform, quality);
      assert.equal(result.quality, quality);
      if (version === 1 || platform === 'am') assert.equal(result._cacheTTL, 73);
      if (['qq', 'kw'].includes(platform)) assert.equal(result.ekey, 'fixture-only-encryption-key');
      else assert.equal(Object.hasOwn(result, 'ekey'), false);
      if (platform === 'am') {
        assert.equal(result.adamId, '123');
        assert.equal(result.codec, 'alac');
        assert.equal(result.audioGroup, 'lossless');
        assert.equal(result.keyEndpoint, '/music/key');
      }
    }
    assert.equal(f.calls.length, supported.length);
  });
  test(`ikun V${version} ${platform}: empty encryption key is omitted`, async () => {
    const f = await adapter(version, platform, async () => ({ code: 200, url: 'https://audio.example.test/fixture', ekey: '' }));
    assert.equal(Object.hasOwn(await f.request(itemFor(platform), qualities[platform][0]), 'ekey'), false);
  });
  test(`ikun V${version} ${platform}: missing key makes no media request`, async () => {
    const f = await adapter(version, platform, async () => { throw new Error('Unexpected network call'); }, '');
    await assert.rejects(f.request(itemFor(platform), qualities[platform][0]));
    assert.equal(f.calls.length, 0);
  });
  test(`ikun V${version} ${platform}: invalid IDs and qualities fail before network access`, async () => {
    const f = await adapter(version, platform, async () => { throw new Error('Unexpected network call'); });
    await assert.rejects(f.request({}, qualities[platform][0]));
    await assert.rejects(f.request(itemFor(platform), 'invented-fixture-tier'));
    assert.equal(f.calls.length, 0);
  });
  test(`ikun V${version} ${platform}: transport errors do not expose credentials or backend diagnostics`, async () => {
    const f = await adapter(version, platform, async () => { throw new Error(key + ' PRIVATE-BACKEND-DETAIL'); });
    await assert.rejects(f.request(itemFor(platform), qualities[platform][0]), error => !error.message.includes(key) && !error.message.includes('PRIVATE-BACKEND-DETAIL'));
    assert.equal(f.calls.length, 1);
    assert.equal(f.calls[0].url, version === 2 ? 'session:/app/getUrl' : endpoint);
  });
  test(`ikun V${version} ${platform}: failures never fall back to old music/url`, async () => {
    for (const reply of [{ code: 403, msg: 'fixture rejected' }, { code: 200 }, 'invalid']) {
      const f = await adapter(version, platform, async () => reply);
      let result;
      try { result = await f.request(itemFor(platform), qualities[platform][0]); }
      catch (error) { assert.equal(typeof error.message, 'string'); }
      assert.ok(!result || !result.url);
      assert.equal(f.calls.length, 1);
      assert.equal(f.calls[0].url, version === 2 ? 'session:/app/getUrl' : endpoint);
    }
  });
}

for (const version of [1, 2]) for (const platform of ['qq', 'kw']) {
  test(`ikun V${version} ${platform}: unadvertised atmos_plus is rejected before network access`, async () => {
    const f = await adapter(version, platform, async () => { throw new Error('Unexpected network call'); });
    await assert.rejects(f.request(itemFor(platform), 'atmos_plus'));
    assert.equal(f.calls.length, 0);
  });
}

async function mediaProvider(version, platform, respond, credential = key) {
  const network = transport(respond);
  let source;
  if (version === 1) source = await generatedV1(platform, credential);
  else {
    const response = await v2.handler({ httpMethod: 'GET', queryStringParameters: { plugin: platform, source: 'ikun', key: credential } });
    assert.equal(response.statusCode, 200, response.body);
    source = response.body;
  }
  const module = { exports: {} };
  vm.runInNewContext(source, { module, exports: module.exports, Buffer, Date, console: { log() {}, warn() {}, error() {} },
    require(name) {
      if (name === 'axios') return network.axios;
      if (name === 'buffer') return { Buffer };
      if (name === 'he') return { decode: value => value };
      return {};
    } });
  return { ...network, plugin: module.exports, resolve: (item, quality) => version === 1
    ? module.exports.getMediaSource(item, quality)
    : module.exports.handlers.media.resolve({ entity: item, quality }, network.sdk) };
}

for (const version of [1, 2]) for (const platform of Object.keys(platforms)) {
  test(`ikun V${version} ${platform}: real media path retains metadata and selected encryption`, async () => {
    const quality = 'hires';
    const f = await mediaProvider(version, platform, async () => ({ code: 200, url: 'https://audio.example.test/fixture.m3u8',
      quality, _cacheTTL: 73, ekey: 'fixture-only-encryption-key', adamId: '123', codec: 'alac', audioGroup: 'lossless', keyEndpoint: '/music/key' }));
    const versions = version === 1
      ? { am: '0.1.2', wy: '1.2.3', qq: '1.3.8', kg: '1.4.3', kw: '1.3.2' }
      : { am: '1.0.5', wy: '1.1.0', qq: '1.1.4', kg: '1.1.1', kw: '1.1.6' };
    assert.equal((f.plugin.manifest || f.plugin).version, versions[platform]);
    const result = await f.resolve(itemFor(platform), quality);
    assert.equal(f.calls.length, 1);
    assertMediaCall(f.calls[0], platform, quality);
    if (version === 2 || platform === 'am') assert.equal(result.quality, quality);
    assert.equal(Object.hasOwn(result, 'ekey'), ['qq', 'kw'].includes(platform));
    if (platform === 'am') {
      assert.equal(result.type, 'apple-hls');
      assert.equal(result.url, undefined);
      assert.equal(result.appleMusic.playlistUrl, 'https://audio.example.test/fixture.m3u8');
      assert.equal(result.appleMusic.codec, 'alac');
      assert.equal(result.appleMusic.audioGroup, 'lossless');
      assert.ok(result.expiresAt >= Math.floor(Date.now() / 1000) + 72);
      assert.equal(JSON.stringify(result).includes(key), false);
    }
  });
}

for (const [platform, tiers] of Object.entries({ wy: ['dolby', 'atmos_pro'], qq: ['dolby'] })) {
  for (const quality of tiers) test(`ikun V2 ${platform}: ${quality} survives the exported media handler without fallback`, async () => {
    const f = await mediaProvider(2, platform, async () => ({ code: 200, url: 'https://audio.example.test/fixture', quality: wireQuality(platform, quality) }));
    const result = await f.resolve(itemFor(platform), quality);
    assert.equal(f.calls.length, 1);
    assertMediaCall(f.calls[0], platform, quality);
    assert.equal(result.quality, quality);
    assert.equal(result.url, 'https://audio.example.test/fixture');
  });
}

test('ikun V2 WY: wire Vivid is private and downgrade responses retain their actual client quality', async () => {
  let returnedQuality = 'vivid';
  const f = await adapter(2, 'wy', async () => ({ code: 200, url: 'https://audio.example.test/fixture', quality: returnedQuality }));
  await assert.rejects(f.request(itemFor('wy'), 'vivid'));
  assert.equal(f.calls.length, 0);
  assert.equal((await f.request(itemFor('wy'), 'atmos_pro')).quality, 'atmos_pro');
  assertMediaCall(f.calls.at(-1), 'wy', 'atmos_pro');
  returnedQuality = 'hires';
  assert.equal((await f.request(itemFor('wy'), 'atmos_pro')).quality, 'hires');
  for (const platform of ['qq', 'kg', 'kw', 'am']) {
    const other = await adapter(2, platform, async () => { throw new Error('Unexpected network'); });
    await assert.rejects(other.request(itemFor(platform), 'atmos_pro'));
    assert.equal(other.calls.length, 0);
  }
});

test('QQ V2 Dolby metadata requires an authoritative positive finite size', () => {
  const scope = { module: { exports: {} }, exports: {}, console };
  let code = fs.readFileSync(path.join(__dirname, '../plugins/qq.js'), 'utf8');
  code = code.replace(/return \{\s*search,/, 'globalThis.parseQualityFixture = parseQualities; return { search,');
  vm.runInNewContext(code + '\noperations({});', scope);
  for (const size of [undefined, null, 0, '0', -1, 'invalid', Infinity, true]) {
    assert.equal(Object.hasOwn(scope.parseQualityFixture({ size_dolby: size }), 'dolby'), false);
  }
  for (const size of [1234, '1234']) {
    assert.equal(scope.parseQualityFixture({ size_dolby: size }).dolby.size, size);
  }
});

for (const version of [1, 2]) test(`Apple V${version}: catalog and native key APIs use their versioned transport`, async () => {
  const f = await mediaProvider(version, 'am', async call => /\/(?:music|app)\/search$/.test(call.url)
    ? { code: 200, hasNext: false, data: [{ id: 123, name: 'Fixture Apple catalog song' }] }
    : { code: 200, data: version === 2 ? { arch: 'aes128cbc', key: 'AAECAwQFBgcICQoLDA0ODw==', iv: 'Dw4NDAsKCQgHBgUEAwIBAA==' } : { ctx: 'fixture-context', state: 'fixture-state' } });
  if (version === 1) {
    assert.equal((await f.plugin.search('fixture')).data[0].title, 'Fixture Apple catalog song');
    await f.plugin.getAppleMusicKey({ uri: 'skd://itunes.apple.com/P000000000/s1/e1' });
  } else {
    assert.equal((await f.plugin.handlers.search({ query: 'fixture', kind: 'music', limit: 20 }, f.sdk)).items[0].title, 'Fixture Apple catalog song');
    await f.plugin.handlers.media.license({ payload: { uri: 'skd://itunes.apple.com/P000000000/s1/e1' } }, f.sdk);
  }
  assert.deepEqual(f.calls.map(call => call.url), version === 2 ? ['session:/app/search','session:/app/key'] : ['https://c.wwwweb.top/music/search', 'https://c.wwwweb.top/music/key']);
  for (const call of f.calls) {
    if (version === 1) {
      assert.equal(call.config.headers['X-API-Key'], key);
      assert.equal(call.config.headers['Content-Type'], 'application/json');
    } else assert.equal(call.config.headers, undefined);
    assert.equal(call.body.source, 'am');
    assert.equal(Object.hasOwn(call.body, 'authst'), version === 2);
  }
  assert.equal(f.calls[1].body.musicId, '0');
});

for (const version of [1, 2]) for (const keyEndpoint of ['/app/key', 'https://c.wwwweb.top/app/key']) for (const quality of ['flac', 'dolby']) {
  test(`Apple V${version} ${quality}: returned ${keyEndpoint} survives media resolution and native license callback`, async () => {
    const template = version === 2 ? { arch: 'aes128cbc', key: 'AAECAwQFBgcICQoLDA0ODw==', iv: 'Dw4NDAsKCQgHBgUEAwIBAA==' } : { ctx: 'fixture-context', state: 'fixture-state', rdx: '12' };
    const codec = quality === 'dolby' ? 'ec-3' : 'alac';
    const audioGroup = quality === 'dolby' ? 'audio-atmos-2768' : 'lossless';
    const f = await mediaProvider(version, 'am', async call => call.url.endsWith('/app/getUrl')
      ? { code: 200, url: 'https://audio.example.test/fixture.m3u8', adamId: '123', codec, audioGroup, keyEndpoint }
      : { code: 200, data: template });
    const media = await f.resolve({ id: '123' }, quality);
    assertMediaCall(f.calls[0], 'am', quality);
    assert.equal(media.quality, quality);
    assert.equal(media.appleMusic.codec, codec);
    assert.equal(media.appleMusic.audioGroup, audioGroup);
    assert.equal(media.appleMusic.keyEndpoint, '/app/key');
    const license = payload => version === 1
      ? f.plugin.getAppleMusicKey(payload)
      : f.plugin.handlers.media.license({ payload }, f.sdk);
    for (const [uri, musicId] of [['skd://itunes.apple.com/P000000000/s1/e1', '0'], ['skd://itunes.apple.com/P123/s1/e1', '123']]) {
      assert.deepEqual(plain(await license({ ...media.appleMusic, uri })), template);
      const call = f.calls.at(-1);
      assert.equal(call.url, version === 2 ? 'session:/app/key' : 'https://c.wwwweb.top/app/key');
      if (version === 1) assert.equal(call.config.headers['X-API-Key'], key);
      assert.deepEqual(call.body, { source: 'am', musicId, uri, ...(version === 2 ? {authst:key} : {}) });
    }
    for (const invalid of ['https://foreign.test/app/key', '//foreign.test/app/key', '/app/../key', '/app/key?token=x', '/app/key#x', '/app/other', '/app//key', '/app/key/']) {
      await assert.rejects(license({ adamId: '123', uri: 'skd://itunes.apple.com/P123/s1/e1', keyEndpoint: invalid }));
    }
    assert.equal(f.calls.length, 3);
  });
}

test('V1 Kugou template preserves its legacy quality hash and passes original item context', async () => {
  const f = await mediaProvider(1, 'kg', async () => ({ code: 200, url: 'https://audio.example.test/fixture' }));
  const item = itemFor('kg');
  const calls = [];
  const source = await generatedV1('kg');
  const module = { exports: {} };
  const scope = { module, exports: module.exports, Buffer, console: { log() {}, error() {} },
    require: name => name === 'buffer' ? { Buffer } : f.axios };
  vm.createContext(scope);
  vm.runInContext(source, scope);
  scope.record = (...args) => { calls.push(args); return { code: 200, url: 'https://audio.example.test/fixture' }; };
  vm.runInContext('requestMusicUrl = record;', scope);
  await module.exports.getMediaSource(item, 'flac');
  assert.deepEqual(calls[0].slice(0, 3), ['kg', item.sqhash, 'flac']);
  assert.equal(calls[0][3], item);
});
