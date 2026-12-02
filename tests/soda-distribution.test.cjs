const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const plugin = require('../functions/v2-plugin');
const subscription = require('../functions/v2-subscription');
const { FREE_PLUGINS, SOURCE_CONFIG } = require('../functions/source-config');

test('Soda is a source-independent V2 provider and never enters V1 configuration', async () => {
  assert.ok(!FREE_PLUGINS.includes('soda.js'));
  for (const config of Object.values(SOURCE_CONFIG)) assert.ok(!Object.hasOwn(config.plugins, 'soda.js'));
  for (const raw of ['soda', 'soda.js']) {
    const result = await plugin.handler({ httpMethod: 'GET', queryStringParameters: { plugin: raw, source: 'invalid' } });
    assert.equal(result.statusCode, 200);
    const context = { module: { exports: {} } };
    vm.runInNewContext(result.body, context, { timeout: 1000 });
    const { manifest } = context.module.exports;
    assert.equal(manifest.id, 'cc.baka.soda');
    assert.equal(manifest.sourceId, 'soda.v1');
    assert.equal(manifest.author, 'BakaMusic');
    assert.equal(manifest.version, '1.1.1');
    assert.equal(new URL(manifest.srcUrl).search, '');
    assert.ok(result.headers['Cache-Control'].includes('no-store'));
    assert.doesNotMatch(result.body, /lyra\.mesh|require\(/);
  }
  for (const source of Object.keys(SOURCE_CONFIG)) {
    const result = await subscription.handler({ httpMethod: 'GET', queryStringParameters: {
      source, key: source === 'oi' ? '0123456789abcdef0123456789abcdef' : 'fixture-key',
    } });
    assert.equal(result.statusCode, 200);
    const entries = JSON.parse(result.body).plugins.filter(p => p.id === 'cc.baka.soda');
    assert.equal(entries.length, 1);
    assert.equal(new URL(entries[0].url).pathname, '/v2/plugins/soda.js');
    assert.equal(new URL(entries[0].url).search, '');
  }
});

test('Soda deployment defaults are injected as literal data without replacement-token expansion', async () => {
  const old = { key: process.env.SODA_KEY, session: process.env.SODA_SESSIONID };
  try {
    process.env.SODA_KEY = 'xh_fixture-$&-"\\\n';
    process.env.SODA_SESSIONID = 'fixture-session-$&';
    const result = await plugin.handler({ httpMethod: 'GET', queryStringParameters: { plugin: 'soda' } });
    assert.equal(result.statusCode, 200);
    const scope = { module: { exports: {} } };
    vm.runInNewContext(result.body + '\nmodule.exports.defaults = [SODA_DEFAULT_KEY, SODA_DEFAULT_SESSIONID];', scope);
    assert.deepEqual(Array.from(scope.module.exports.defaults), [process.env.SODA_KEY.trim(), process.env.SODA_SESSIONID]);
    assert.equal(new URL(scope.module.exports.manifest.srcUrl).search, '');
  } finally {
    if (old.key === undefined) delete process.env.SODA_KEY; else process.env.SODA_KEY = old.key;
    if (old.session === undefined) delete process.env.SODA_SESSIONID; else process.env.SODA_SESSIONID = old.session;
  }
});

test('subscription webpage offers Soda only for V2 and creates a source-free link', () => {
  const source = fs.readFileSync(require.resolve('../index.html'), 'utf8');
  const code = [...source.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];
  let version = '2';
  const cards = [];
  const element = () => {
    const children = new Map();
    return { classList: { add() {}, remove() {} }, addEventListener() {}, querySelector: selector => {
      if (!children.has(selector)) children.set(selector, { addEventListener() {}, textContent: '' });
      return children.get(selector);
    } };
  };
  const grid = { innerHTML: '', appendChild: card => cards.push(card) };
  const context = {
    document: { getElementById: id => id === 'pluginApiVersion' ? { value: version } : id === 'pluginGrid' ? grid : element(),
      createElement: element, querySelectorAll: () => [], addEventListener() {}, documentElement: { removeAttribute() {}, setAttribute() {} } },
    window: { location: { origin: 'https://distribution.test' }, addEventListener() {} },
    navigator: {}, URLSearchParams, setTimeout() {}, localStorage: { getItem() { return null; } },
  };
  vm.createContext(context);
  vm.runInContext(code, context);
  vm.runInContext("selectedSource={source:'cihedai'}; generatePluginCards('', 'https://distribution.test');", context);
  assert.equal(cards.filter(card => card.innerHTML.includes('汽水音乐')).length, 1);
  assert.equal(cards.find(card => card.innerHTML.includes('汽水音乐')).querySelector('.plugin-url-detail').textContent,
    'https://distribution.test/v2/plugins/soda.js');
  cards.length = 0;
  version = '1';
  vm.runInContext("generatePluginCards('', 'https://distribution.test');", context);
  assert.equal(cards.filter(card => card.innerHTML.includes('汽水音乐')).length, 0);
});
