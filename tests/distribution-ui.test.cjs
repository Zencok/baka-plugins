const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
const script = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].at(-1)[1];

function page(origin = 'https://distribution.example') {
  const nodes = new Map();
  function node() {
    const children = new Map();
    return {
      value: '', textContent: '', innerHTML: '', cards: [],
      classList: { add() {}, remove() {}, toggle() {} },
      addEventListener() {}, scrollIntoView() {}, focus() {},
      appendChild(card) { this.cards.push(card); },
      querySelector(selector) {
        if (!children.has(selector)) children.set(selector, node());
        return children.get(selector);
      },
    };
  }
  const document = {
    getElementById(id) {
      if (!nodes.has(id)) nodes.set(id, node());
      return nodes.get(id);
    },
    createElement: node,
    querySelectorAll: () => [],
    documentElement: { removeAttribute() {}, setAttribute() {} },
  };
  document.getElementById('pluginApiVersion').value = '2';
  const scope = vm.createContext({
    document, URL, URLSearchParams, window: { location: { origin } },
    localStorage: { getItem() { return null; } }, setTimeout() {}, clearTimeout() {},
  });
  vm.runInContext(script, scope);
  return {
    generate(version, source, key = '') {
      document.getElementById('pluginApiVersion').value = version;
      document.getElementById('apiKey').value = key;
      document.getElementById('pluginGrid').cards = [];
      scope.fixtureSource = { source, requiresKey: Boolean(key) };
      vm.runInContext('selectedSource = fixtureSource; generateLinks(true);', scope);
      return {
        subscription: document.getElementById('subscriptionUrl').textContent,
        plugins: document.getElementById('pluginGrid').cards.map(card => card.querySelector('.plugin-url-detail').textContent),
      };
    },
  };
}

test('default UI advertises V2 and generates versioned V2 HTTPS distribution links', () => {
  assert.match(html, /id="pluginApiVersion" value="2"/);
  assert.match(html, /V2（推荐）/);
  assert.match(html, /V1（已归档）/);
  const result = page('http://distribution.example').generate('2', 'ikun', 'card&value/.json');
  const url = new URL(result.subscription);
  assert.equal(url.protocol, 'https:');
  assert.equal(url.pathname, '/api/v2/subscription.json');
  assert.equal(url.searchParams.has('format'), false);
  assert.equal(url.searchParams.get('key'), 'card&value/.json');
  assert.ok(result.plugins.some(value => new URL(value).pathname === '/v2/plugins/qq.js'));
  assert.ok(result.plugins.some(value => new URL(value).pathname === '/v2/plugins/qq-k.js'));
  for (const value of result.plugins) {
    const plugin = new URL(value);
    assert.equal(plugin.protocol, 'https:');
    assert.match(plugin.pathname, /^\/v2\/plugins\//);
    if (['/v2/plugins/bilibili.js', '/v2/plugins/mg.js', '/v2/plugins/soda.js'].includes(plugin.pathname)) {
      assert.equal(plugin.search, '');
    } else {
      assert.equal(plugin.searchParams.get('key'), 'card&value/.json');
    }
  }
});

test('V1 selection preserves original compatibility routes and uses a dedicated format parameter', () => {
  const result = page().generate('1', 'ikun', 'card&value');
  const url = new URL(result.subscription);
  assert.equal(url.pathname, '/api/subscription.json');
  assert.equal(url.searchParams.get('key'), 'card&value');
  assert.equal(url.searchParams.get('source'), 'ikun');
  assert.equal(url.searchParams.get('format'), '.json');
  assert.ok(result.subscription.endsWith('&format=.json'));
  const free = new URL(page().generate('1', 'xinghai').subscription);
  assert.equal(free.searchParams.get('source'), 'xinghai');
  assert.equal(free.searchParams.has('key'), false);
  assert.equal(free.searchParams.get('format'), '.json');
  for (const value of result.plugins) assert.match(new URL(value).pathname, /^\/plugins\//);
  assert.ok(!result.plugins.some(value => new URL(value).pathname.endsWith('/soda.js')));
  assert.ok(!result.plugins.some(value => new URL(value).pathname.endsWith('/qq-k.js')));
});

test('QQ-K webpage card is only offered by ikun V2', () => {
  for (const [version, source, expected] of [['2', 'ikun', true], ['1', 'ikun', false], ['2', 'linglan', false], ['2', 'xinghai', false]]) {
    const result = page().generate(version, source, 'fixture-key');
    assert.equal(result.plugins.some(value => new URL(value).pathname.endsWith('/qq-k.js')), expected);
  }
});

test('local development links keep the local HTTP origin', () => {
  const result = page('http://localhost:3000').generate('2', 'cihedai');
  assert.equal(new URL(result.subscription).origin, 'http://localhost:3000');
  assert.equal(new URL(result.subscription).searchParams.has('key'), false);
});
