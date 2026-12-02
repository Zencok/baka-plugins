const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const app = require('../server');

test('V2 endpoints and legacy V1 endpoints retain distinct formats and secure update URLs', async () => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const request = target => new Promise((resolve, reject) => {
    http.get({ hostname: '127.0.0.1', port: server.address().port, path: target,
      headers: { Host: 'distribution.test', 'X-Forwarded-Proto': 'http' } }, response => {
      let body = '';
      response.setEncoding('utf8');
      response.on('data', chunk => { body += chunk; });
      response.on('end', () => resolve({ status: response.statusCode, body }));
    }).on('error', reject);
  });
  try {
    // Public subscription URLs are a version contract independent of where
    // the templates are stored. Exercise the exact source from the report.
    for (const [endpoint, apiVersion] of [
      ['/api/subscription.json?source=xinghai', 1],
      ['/api/v2/subscription.json?source=xinghai', 2],
    ]) {
      const response = await request(endpoint);
      assert.equal(response.status, 200);
      const entries = JSON.parse(response.body).plugins;
      assert.ok(entries.length > 0);
      assert.ok(entries.every(entry => (typeof entry.id === 'string') === (apiVersion === 2)));
      const selected = entries.find(entry => new URL(entry.url).pathname.endsWith('/wy.js'));
      assert.ok(selected);
      const url = new URL(selected.url);
      assert.equal(url.searchParams.get('source'), 'xinghai');
      assert.ok(url.pathname.startsWith(apiVersion === 2 ? '/v2/plugins/' : '/v1/plugins/'));
      const body = await request(url.pathname + url.search);
      assert.equal(body.status, 200);
      if (apiVersion === 2) {
        assert.match(body.body, /^\/\/ @baka-provider 2/);
      } else {
        assert.doesNotMatch(body.body, /^\/\/ @baka-provider 2/);
        const expected = await require('../v1/functions/plugin').handler({
          httpMethod: 'GET', baseUrl: 'https://distribution.test',
          queryStringParameters: { source: 'xinghai', plugin: 'wy.js' },
        });
        assert.equal(body.body, expected.body);
      }
    }
    for (const prefix of ['/api/v2/subscription', '/api/v2/subscription.json']) {
      const response = await request(prefix + '?source=quandouyao');
      assert.equal(response.status, 200);
      const entries = JSON.parse(response.body).plugins;
      assert.equal(entries.length, 7);
      for (const entry of entries) {
        const url = new URL(entry.url);
        assert.equal(url.origin, 'https://distribution.test');
        assert.equal(url.pathname, '/v2/plugins/' + entry.id.split('.').at(-1) + '.js');
        if (['bilibili', 'soda', 'mg'].includes(entry.id.split('.').at(-1))) assert.equal(url.search, '');
      }
    }
    for (const prefix of ['/v2/plugins/']) {
      const response = await request(prefix + 'wy.js?source=quandouyao');
      assert.equal(response.status, 200);
      assert.match(response.body, /^\/\/ @baka-provider 2/);
      const context = { module: { exports: {} } };
      vm.runInNewContext(response.body, context, { timeout: 1000 });
      assert.equal(context.module.exports.manifest.srcUrl, 'https://distribution.test/v2/plugins/wy.js?source=quandouyao');
    }
    for (const prefix of ['/api/subscription', '/api/subscription.json', '/v1/api/subscription', '/v1/api/subscription.json']) {
      const response = await request(prefix + '?source=quandouyao');
      assert.equal(response.status, 200);
      const entries = JSON.parse(response.body).plugins;
      assert.ok(entries.length > 0);
      assert.ok(entries.every(entry => entry.url.startsWith('https://distribution.test/v1/plugins/')));
    }
    for (const prefix of ['/plugins/', '/plugin/', '/v1/plugins/', '/v1/plugin/']) {
      const response = await request(prefix + 'wy.js?source=quandouyao');
      assert.equal(response.status, 200);
      assert.doesNotMatch(response.body, /^\/\/ @baka-provider 2/);
      assert.equal(JSON.parse(response.body.match(/const UPDATE_URL = ("[^\n]*");/)[1]),
        'https://distribution.test/v1/plugins/wy.js?source=quandouyao');
    }
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});

test('V1 implementation and templates are archived and included in Vercel output', () => {
  for (const id of ['am', 'wy', 'qq', 'kg', 'kw', 'mg', 'bilibili']) {
    assert.ok(fs.existsSync(path.join(__dirname, '../v1/plugins', id + '.js')));
    assert.match(fs.readFileSync(path.join(__dirname, '../plugins', id + '.js'), 'utf8'), /^\/\/ @baka-provider 2/);
  }
  assert.equal(fs.existsSync(path.join(__dirname, '../plugins/v2')), false);
  assert.equal(require('../functions/subscription'), require('../v1/functions/subscription'));
  assert.equal(require('../functions/plugin'), require('../v1/functions/plugin'));
  assert.equal(require('../functions/v1-subscription'), require('../v1/functions/subscription'));
  assert.equal(require('../functions/v1-plugin'), require('../v1/functions/plugin'));
  const config = JSON.parse(fs.readFileSync(path.join(__dirname, '../vercel.json'), 'utf8'));
  assert.ok(config.builds[0].config.includeFiles.includes('v1/**'));
});
