const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { createRequire } = require('node:module');

// Serverless builders can relocate executable modules. Assets must resolve via
// the shared loader, independently of the handler's runtime directory.
function relocatedHandler(name, loader) {
  const filename = path.join(__dirname, '../functions', name + '.js');
  const localRequire = createRequire(filename);
  const context = {
    exports: {}, console,
    __dirname: path.join(__dirname, '../missing-serverless-handler-directory'),
    require: id => loader && id === './v1-templates' ? loader : localRequire(id),
  };
  vm.runInNewContext(fs.readFileSync(filename, 'utf8'), context, { filename });
  return context.exports.handler;
}

test('relocated V1 subscription lists frozen templates and every returned download works', async () => {
  const subscription = relocatedHandler('subscription');
  const plugin = relocatedHandler('plugin');
  const event = { httpMethod: 'GET', headers: {}, queryStringParameters: { source: 'xinghai.json' } };
  const response = await subscription(event);
  assert.equal(response.statusCode, 200);
  const entries = JSON.parse(response.body).plugins;
  assert.equal(entries.length, 6);
  for (const entry of entries) {
    const url = new URL(entry.url);
    assert.ok(url.pathname.startsWith('/v1/plugins/'));
    const name = url.pathname.split('/').at(-1);
    const free = ['bilibili.js', 'mg.js'].includes(name);
    assert.equal(url.searchParams.get('source'), free ? null : 'xinghai');
    const result = await plugin({ ...event, queryStringParameters: { plugin: name, ...Object.fromEntries(url.searchParams) } });
    assert.equal(result.statusCode, 200, result.body);
    assert.doesNotMatch(result.body, /^\/\/ @baka-provider 2/);
    const template = fs.readFileSync(path.join(__dirname, '../plugins/v1', name), 'utf8');
    assert.ok(template.includes(entry.version));
    if (free) assert.equal(result.body, template);
    else {
      assert.doesNotMatch(result.body, /\/\/ \{\{REQUEST_HANDLER\}\}/);
      assert.ok(result.body.includes(JSON.stringify(entry.url)));
    }
  }
});

test('missing V1 deployment assets return an error instead of a successful empty subscription', async () => {
  const subscription = relocatedHandler('subscription', {
    pluginNames: ['wy.js'], readTemplate() { throw new Error('Missing packaged template'); },
  });
  const result = await subscription({ httpMethod: 'GET', headers: {}, queryStringParameters: { source: 'xinghai.json' } });
  assert.equal(result.statusCode, 500);
  assert.equal(JSON.parse(result.body).error, 'Internal server error');
});

test('V1 template loader rejects names outside the frozen catalog', () => {
  const loader = require('../functions/v1-templates');
  for (const name of ['../plugins/wy.js', 'soda.js', 'toString', '__proto__']) {
    assert.throws(() => loader.readTemplate(name), /Unknown V1 template/);
  }
});
