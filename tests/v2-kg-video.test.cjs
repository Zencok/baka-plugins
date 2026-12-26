const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');

test('KG video selects a stream by hash or MV ID without using the song ID', async () => {
  const scope = { module: { exports: {} } };
  vm.runInNewContext(fs.readFileSync(require.resolve('../plugins/kg.js'), 'utf8'), scope);
  const calls = [];
  const sdk = {
    settings: {}, log: { error: message => assert.fail(message) },
    http: { request: async request => {
      calls.push(new URL(request.url).searchParams);
      return { status: 200, headers: {}, body: JSON.stringify({ status: 1, mvdata: {
        le: { downurl: 'http://video.test/low' },
        sq: { downurl: 'http://video.test/high' },
        rq: { downurl: 'http://video.test/top' },
      } }) };
    } },
  };
  const video = entity => scope.module.exports.handlers.media.video({ entity, quality: '1080p' }, sdk);
  const hash = 'A'.repeat(32);
  assert.equal((await video({ mvHash: hash, mvId: 123 })).url, 'http://video.test/high');
  assert.equal(calls[0].get('hash'), hash);
  assert.equal((await video({ id: '456', mvId: '123' })).videoQuality, '1080p');
  assert.equal(calls[1].get('id'), '123');
  assert.equal(calls[1].has('hash'), false);
  assert.equal(await video({ id: '456', mvId: '0' }), null);
  assert.equal(calls.length, 2);
});
