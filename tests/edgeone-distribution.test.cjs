const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');

test('EdgeOne packaged assets serve V1 and generate source-specific V2 providers', async () => {
  const cwd = process.cwd();
  const previous = process.env.IN_EDGE_ONE;
  const fixture = fs.mkdtempSync(path.join(os.tmpdir(), 'baka-edgeone-'));
  const marker = '\n// EdgeOne packaged asset fixture\n';
  try {
    for (const version of ['', 'v1']) {
      const source = path.join(__dirname, '../plugins', version);
      const destination = path.join(fixture, 'included_files/plugins', version);
      fs.mkdirSync(destination, { recursive: true });
      for (const name of fs.readdirSync(source).filter(name => name.endsWith('.js'))) {
        fs.writeFileSync(path.join(destination, name), fs.readFileSync(path.join(source, name), 'utf8') + marker);
      }
    }
    process.chdir(fixture);
    process.env.IN_EDGE_ONE = 'true';
    const event = {
      httpMethod: 'GET', headers: {}, baseUrl: 'https://distribution.test',
      queryStringParameters: { source: 'xinghai', format: '.json' },
    };
    const v1Subscription = require('../functions/subscription');
    const v1Plugin = require('../functions/plugin');
    const v2Subscription = require('../functions/v2-subscription-eo');
    const v2Plugin = require('../functions/v2-plugin-eo');
    for (const [version, subscription, plugin, count] of [
      [1, v1Subscription, v1Plugin, 6], [2, v2Subscription, v2Plugin, 7],
    ]) {
      const result = await subscription.handler(event);
      assert.equal(result.statusCode, 200, result.body);
      const entries = JSON.parse(result.body).plugins;
      assert.equal(entries.length, count);
      for (const entry of entries) {
        const url = new URL(entry.url);
        assert.equal(url.origin, event.baseUrl);
        assert.ok(url.pathname.startsWith('/v' + version + '/plugins/'));
        const name = url.pathname.split('/').at(-1);
        const free = ['bilibili.js', 'mg.js', 'soda.js'].includes(name);
        assert.equal(url.searchParams.get('source'), free ? null : 'xinghai');
        const response = await plugin.handler({
          ...event, path: url.pathname,
          queryStringParameters: { plugin: name, ...Object.fromEntries(url.searchParams) },
        });
        assert.equal(response.statusCode, 200, response.body);
        assert.ok(response.body.endsWith(marker), 'must read the packaged EdgeOne asset');
        assert.doesNotMatch(response.body, /\/\/ \{\{REQUEST_HANDLER\}\}/);
        if (version === 1) {
          assert.doesNotMatch(response.body, /^\/\/ @baka-provider 2/);
          if (free) assert.equal(response.body, fs.readFileSync(path.join(fixture, 'included_files/plugins/v1', name), 'utf8'));
          else assert.ok(response.body.includes(JSON.stringify(entry.url)));
        } else {
          assert.match(response.body, /^\/\/ @baka-provider 2/);
          assert.doesNotMatch(response.body, /axios(?:_1)?\s*[.(]|crypto-js|require\(/);
          const scope = { module: { exports: {} } };
          vm.runInNewContext(response.body, scope, { timeout: 1000 });
          assert.equal(scope.module.exports.manifest.id, entry.id);
          assert.equal(scope.module.exports.manifest.srcUrl, entry.url);
          if (!free) assert.match(response.body, /async function _xhEnsureToken\(sdk,/);
        }
      }
    }
  } finally {
    process.chdir(cwd);
    if (previous === undefined) delete process.env.IN_EDGE_ONE;
    else process.env.IN_EDGE_ONE = previous;
    fs.rmSync(fixture, { recursive: true, force: true });
  }
});
