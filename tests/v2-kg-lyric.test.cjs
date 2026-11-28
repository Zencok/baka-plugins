const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const vm = require('node:vm');
const zlib = require('node:zlib');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const run = promisify(execFile);
const probe = process.env.BAKA_V2_PROBE;
const source = fs.readFileSync(path.join(__dirname, '../plugins/v2/kg.js'), 'utf8');
const entity = { id: 'A'.repeat(32), title: 'Fixture', duration: 180 };
const key = [0x40, 0x47, 0x61, 0x77, 0x5e, 0x32, 0x74, 0x47,
  0x51, 0x36, 0x31, 0x2d, 0xce, 0xd2, 0x6e, 0x69];
const compressed = zlib.deflateSync(Buffer.from('[1000,2000]<0,2000,0>Native KG lyric'));
const krc = Buffer.concat([Buffer.from('krc1'),
  Buffer.from(compressed.map((byte, i) => byte ^ key[i % key.length]))]).toString('base64');

function responseFor(url, format) {
  if (url.pathname === '/search') {
    assert.equal(url.searchParams.get('hash'), entity.id);
    return { candidates: [{ id: '7', accesskey: 'fixture-key' }] };
  }
  assert.equal(url.pathname, '/download');
  assert.equal(url.searchParams.get('id'), '7');
  assert.equal(url.searchParams.get('accesskey'), 'fixture-key');
  return { content: url.searchParams.get('fmt') === 'krc'
    ? format === 'krc' ? krc : ''
    : Buffer.from('[00:01.00]Native KG lyric').toString('base64') };
}

test('KG lyric search and download use string-valued native SDK headers', async () => {
  const scope = { module: { exports: {} } };
  vm.runInNewContext(source, scope);
  const requests = [];
  const sdk = {
    settings: {},
    log: { debug() {}, info() {}, warn() {}, error() {} },
    bytes: {
      encode: (value, encoding = 'utf8') => Buffer.from(value, encoding).toString('hex'),
      decode: (value, encoding = 'utf8') => Buffer.from(value, 'hex').toString(encoding),
      decompress: value => zlib.inflateSync(Buffer.from(value, 'hex')).toString('hex'),
    },
    text: { decodeHtml: value => value },
    http: { request: async request => {
      for (const value of Object.values(request.headers)) assert.equal(typeof value, 'string');
      assert.equal(request.headers['KG-RC'], '1');
      const url = new URL(request.url);
      requests.push(url.pathname);
      return { status: 200, headers: {}, body: JSON.stringify(responseFor(url, 'krc')) };
    } },
  };
  const lyric = await scope.module.exports.handlers.lyrics.get({ entity }, sdk);
  assert.match(lyric.rawLrc, /Native KG lyric/);
  assert.deepEqual(requests, ['/search', '/download']);
});

for (const format of ['krc', 'lrc']) {
  test(`KG ${format} lyrics run through the actual lean native HTTP SDK`, { skip: !probe }, async () => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'baka-kg-lyric-'));
    const requests = [];
    const server = http.createServer((request, response) => {
      try {
        assert.equal(request.headers['kg-rc'], '1');
        const url = new URL(request.url, 'http://localhost');
        requests.push(url.pathname === '/search' ? 'search' : url.searchParams.get('fmt'));
        response.setHeader('Content-Type', 'application/json');
        response.end(JSON.stringify(responseFor(url, format)));
      } catch (error) {
        response.statusCode = 500;
        response.end(JSON.stringify({ error: error.message }));
      }
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    try {
      const file = path.join(directory, 'kg.js');
      const input = path.join(directory, 'request.json');
      const output = path.join(directory, 'result.json');
      fs.writeFileSync(file, source.replaceAll('http://lyrics.kugou.com',
        `http://127.0.0.1:${server.address().port}`));
      fs.writeFileSync(input, JSON.stringify({ entity }));
      const result = await run(probe, [file, 'lyrics.get', input], {
        env: { ...process.env, BAKA_PROVIDER_RESULT_FILE: output }, timeout: 20000,
      });
      const summary = JSON.parse(result.stdout.trim());
      assert.equal(summary.lean, true);
      assert.equal(summary.hasLyrics, true);
      const lyric = JSON.parse(fs.readFileSync(output, 'utf8'));
      assert.match(lyric.rawLrc, /Native KG lyric/);
      assert.deepEqual(requests, format === 'krc' ? ['search', 'krc'] : ['search', 'krc', 'lrc']);
    } finally {
      await new Promise(resolve => server.close(resolve));
      assert.equal(path.dirname(path.resolve(directory)), path.resolve(os.tmpdir()));
      fs.rmSync(directory, { recursive: true, force: true });
    }
  });
}
