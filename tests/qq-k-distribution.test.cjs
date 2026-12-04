const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const { SOURCE_CONFIG } = require('../functions/source-config');
const providers = [require('../functions/v2-plugin'), require('../functions/v2-plugin-eo')];
const subscriptions = [require('../functions/v2-subscription'), require('../functions/v2-subscription-eo')];

for (let index = 0; index < providers.length; index++) {
  test(`QQ-K distribution ${index}: independent ikun-only V2 package, key and update routing`, async () => {
    const selected = { source: 'ikun', key: 'fixture-qq-k-$&-key' };
    const event = { httpMethod: 'GET', headers: {}, baseUrl: 'https://plugins.example.test', queryStringParameters: selected };
    const sub = await subscriptions[index].handler(event);
    assert.equal(sub.statusCode, 200, sub.body);
    const entries = JSON.parse(sub.body).plugins;
    const entry = entries.find(item => item.id === 'cc.baka.qq-k');
    assert.equal(entry.name, 'QQ音乐[K]');
    assert.equal(entry.version, '1.0.1');
    assert.ok(entries.some(item => item.id === 'cc.baka.qq'));
    const url = new URL(entry.url);
    assert.equal(url.pathname, '/v2/plugins/qq-k.js');
    assert.equal(url.searchParams.get('source'), 'ikun');
    assert.equal(url.searchParams.get('key'), selected.key);
    for (const plugin of ['qq-k', 'qq-k.js']) {
      const result = await providers[index].handler({ ...event, queryStringParameters: { ...selected, plugin } });
      assert.equal(result.statusCode, 200, result.body);
      const context = { module: { exports: {} } };
      vm.runInNewContext(result.body, context);
      const manifest = context.module.exports.manifest;
      assert.equal(manifest.id, entry.id);
      assert.equal(manifest.sourceId, 'qq-k.v1');
      assert.equal(manifest.srcUrl, entry.url);
      assert.deepEqual(Array.from(manifest.supportedQualities), SOURCE_CONFIG.ikun.v2Plugins['qq-k.js']);
    }
    assert.equal((await providers[index].handler({ httpMethod: 'GET', queryStringParameters: { plugin: 'qq-k', source: 'ikun' } })).statusCode, 400);
    for (const source of Object.keys(SOURCE_CONFIG).filter(source => source !== 'ikun')) {
      const key = source === 'oi' ? '0123456789abcdef0123456789abcdef' : 'fixture-key';
      const queryStringParameters = { source, key };
      const result = await subscriptions[index].handler({ ...event, queryStringParameters });
      assert.equal(result.statusCode, 200);
      assert.ok(!JSON.parse(result.body).plugins.some(item => item.id === entry.id));
      assert.equal((await providers[index].handler({ ...event, queryStringParameters: { ...queryStringParameters, plugin: 'qq-k' } })).statusCode, 404);
    }
    assert.equal(Object.hasOwn(SOURCE_CONFIG.ikun.plugins, 'qq-k.js'), false);
    const v1 = await require('../functions/subscription').handler(event);
    assert.equal(v1.statusCode, 200, v1.body);
    assert.ok(!JSON.parse(v1.body).plugins.some(item => item.url.includes('/qq-k')));
  });
}

test('ikun maintained source boundaries are identical on both deployment adapters', () => {
  const primary = require('../functions/v2-source-handler').generateSourceHandler;
  const edge = require('../functions/v2-source-handler-eo').generateSourceHandler;
  const config = providers[0].selectedSource({ source: 'ikun', key: 'fixture-key' }).config;
  for (const platform of ['am', 'wy', 'qq', 'qq-k', 'kg', 'kw']) {
    assert.equal(edge(config, platform, 'fixture-key', 'https://plugins.example.test/update'),
      primary(config, platform, 'fixture-key', 'https://plugins.example.test/update'));
  }
});

test('QQ cloud protected boundary limits platform and request fields before opening a session', async () => {
  const generate = require('../functions/v2-source-handler').generateSourceHandler;
  const config = providers[0].selectedSource({ source: 'ikun', key: 'fixture-key' }).config;
  const calls = [];
  let opened = 0;
  const sdk = {
    storage: { get: async () => 'fixture-device', set: async () => {} },
    session: {
      open() { opened++; return 'fixture-session'; },
      async request(handle, request) {
        assert.equal(handle, 'fixture-session');
        calls.push(JSON.parse(JSON.stringify(request)));
        return { status: 200, body: { code: 200, total: 0, data: [] } };
      },
    },
  };
  for (const platform of ['qq-k', 'wy', 'am']) {
    const scope = {};
    vm.runInNewContext(generate(config, platform, 'fixture-key', '') + '\nglobalThis.cloudSearch = requestQqCloudSearch;', scope);
    for (const body of [{}, { keyword: '', page: 1, limit: 20 }, { keyword: 'x', page: 0, limit: 20 }, { keyword: 'x', page: 1, limit: -1 }]) {
      await assert.rejects(scope.cloudSearch(body, sdk));
    }
    assert.equal(calls.length, 0);
    assert.equal(opened, 0);
    if (platform !== 'qq-k') await assert.rejects(scope.cloudSearch({ keyword: 'x', page: 1, limit: 20 }, sdk));
  }
  const scope = {};
  vm.runInNewContext(generate(config, 'qq-k', 'fixture-key', '') + '\nglobalThis.cloudSearch = requestQqCloudSearch;', scope);
  const input = { keyword: 'fixture', page: 1, limit: 20, authst: 'discard', source: 'discard' };
  await scope.cloudSearch(input, sdk);
  assert.equal(opened, 1);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].path, '/app/search');
  assert.deepEqual(calls[0].body, { keyword: 'fixture', page: 1, limit: 20 });
  assert.equal(input.authst, 'discard');
});
