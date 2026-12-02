const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');
const crypto = require('node:crypto');

// Native search fields observed 2026-11-29; no mapper/search replacement.
const native = pic => ({ PN: '1', RN: '30', TOTAL: '69', abslist: [{
  ARTISTID: '336', ARTIST: 'Jay &amp; Chou', SONGNUM: '1706',
  desc: 'Singer', ...(pic === undefined ? {} : { hts_PICPATH: pic }),
}] });

for (const format of ['v1', 'v2']) {
  for (const [label, pic, expected] of [
    ['native relative path', '120/s4s56/58/291211030.jpg', 'https://img1.kuwo.cn/star/starheads/500/s4s56/58/291211030.jpg'],
    ['absolute URL', 'https://img1.kuwo.cn/star/starheads/500/avatar.jpg', 'https://img1.kuwo.cn/star/starheads/500/avatar.jpg'],
    ['missing image', undefined, ''], ['empty image', '', ''],
  ]) {
    test(`Kuwo ${format} exported artist search resolves ${label}`, async () => {
      const requests = [];
      const source = fs.readFileSync(path.join(__dirname, format === 'v1' ? '../v1/plugins/kw.js' : '../plugins/kw.js'), 'utf8');
      const decode = value => String(value).replace(/&amp;/g, '&');
      const axios = async request => { requests.push(request); return { data: native(pic) }; };
      axios.default = axios;
      const scope = { module: { exports: {} }, exports: {}, Buffer, URL, UPDATE_URL: 'https://example.test/kw.js',
        require: name => name === 'axios' ? axios : name === 'he' ? { decode } : name === 'buffer' ? { Buffer } : {},
      };
      vm.runInNewContext(source, scope);
      let result;
      if (format === 'v1') {
        result = await scope.module.exports.search('Jay', 2, 'artist');
      } else {
        const sdk = {
          settings: {}, text: { decodeHtml: decode },
          bytes: { encode: (v, e = 'utf8') => Buffer.from(v, e).toString('hex') },
          crypto: { hash: (a, v) => crypto.createHash(a).update(Buffer.from(v, 'hex')).digest('hex') },
          log: { error() {}, warn() {}, info() {}, debug() {} },
          http: { request: async request => { requests.push(request); return { status: 200, headers: {}, body: JSON.stringify(native(pic)) }; } },
        };
        // Exercise the real public adapter, including its opaque cursor output.
        const first = await scope.module.exports.handlers.search({ query: 'Jay', kind: 'artist', limit: 30 }, sdk);
        assert.ok(first.nextCursor);
        result = first;
      }
      const row = (result.data || result.items)[0];
      assert.equal(row.avatar, expected);
      assert.equal(String(row.id), '336');
      assert.equal(row.name, 'Jay & Chou');
      assert.equal(Number(row.songCount), 1706);
      assert.equal(requests.length, 1);
      const request = requests[0];
      const url = new URL(request.url);
      const params = format === 'v1' ? request.params : Object.fromEntries(url.searchParams);
      assert.equal(params.ft, 'artist');
      assert.equal(params.all, 'Jay');
      assert.equal(String(params.pn), format === 'v1' ? '1' : '0');
      assert.equal(format === 'v1' ? result.isEnd : result.nextCursor === null, false);
    });
  }
}
