const test = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const app = require('../server');

const cacheControl = 'no-store, no-cache, must-revalidate, max-age=0';

test('webpage refresh returns current HTML even with an old browser cache validator', async () => {
  const server = app.listen(0, '127.0.0.1');
  await new Promise(resolve => server.once('listening', resolve));
  const request = (target, headers = {}) => new Promise((resolve, reject) => {
    http.get({ hostname: '127.0.0.1', port: server.address().port, path: target, headers }, response => {
      let body = '';
      response.setEncoding('utf8');
      response.on('data', chunk => { body += chunk; });
      response.on('end', () => resolve({ status: response.statusCode, headers: response.headers, body }));
    }).on('error', reject);
  });
  try {
    const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
    for (const target of ['/', '/index.html', '/?source=ikun']) {
      for (const headers of [{}, { 'If-Modified-Since': 'Sat, 01 Jan 2100 00:00:00 GMT' }, { 'If-None-Match': 'W/"old-deployment"' }]) {
        const response = await request(target, headers);
        assert.equal(response.status, 200);
        assert.equal(response.headers['cache-control'], cacheControl);
        assert.equal(response.headers.etag, undefined);
        assert.equal(response.headers['last-modified'], undefined);
        // Compare the app content while allowing local HTTP filters to inject tags.
        assert.match(response.body, /^<!DOCTYPE html>/);
        for (const [block] of html.matchAll(/<(style|script)>[\s\S]*?<\/\1>/g)) {
          assert.ok(response.body.includes(block), 'must serve the current inline styles/scripts');
        }
      }
    }
  } finally {
    await new Promise(resolve => server.close(resolve));
  }
});

test('static hosting disables caching for both webpage entry URLs', () => {
  const edgeone = JSON.parse(fs.readFileSync(path.join(__dirname, '../edgeone.json'), 'utf8'));
  const netlify = fs.readFileSync(path.join(__dirname, '../netlify.toml'), 'utf8');
  for (const target of ['/', '/index.html']) {
    const rule = (edgeone.headers || []).find(rule => rule.source === target);
    assert.ok(rule, `EdgeOne must cover ${target}`);
    assert.equal(rule.headers.find(header => header.key === 'Cache-Control')?.value, cacheControl);
    const block = netlify.split('[[headers]]').slice(1).find(block => block.includes(`for = "${target}"`));
    assert.ok(block, `Netlify must cover ${target}`);
    assert.ok(block.includes(`Cache-Control = "${cacheControl}"`));
  }
});
