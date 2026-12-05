const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');

function fixture(reply) {
  const scope = { module: { exports: {} } };
  vm.runInNewContext(fs.readFileSync('plugins/kw.js', 'utf8'), scope);
  const pages = [], details = [];
  const sdk = {
    settings: {}, text: { decodeHtml: v => String(v) },
    bytes: { encode: (v, encoding = 'utf8') => Buffer.from(v, encoding).toString('hex') },
    crypto: { hash: (a, v) => crypto.createHash(a).update(Buffer.from(v, 'hex')).digest('hex') },
    log: { error() {}, warn() {}, debug() {}, info() {} },
    http: { request: async request => {
      const u = new URL(request.url);
      if (u.hostname === 'musicpay.kuwo.cn') {
        details.push(u.searchParams.get('ids').split(','));
        return { status: 200, body: JSON.stringify({ songs: [] }) };
      }
      assert.equal(u.protocol, 'https:');
      assert.equal(u.hostname, 'kbangserver.kuwo.cn');
      assert.equal(u.searchParams.get('rn'), '100');
      assert.equal(u.searchParams.get('id'), '16');
      const pn = Number(u.searchParams.get('pn'));pages.push(pn);
      const result = reply(pn);
      return { status: 200, body: JSON.stringify(result) };
    } },
  };
  const entity = { id: '16', type: 'chart', title: 'Chart', artwork: 'https://image.test/chart' };
  return { pages, details, entity, sdk, plugin: scope.module.exports,
    members: request => scope.module.exports.handlers.collections.members({ entity, kind: 'music', limit: 100, ...request }, sdk) };
}
function sourcePage(total, pn, explicit = true) {
  const count = Math.max(0, Math.min(100, total - pn * 100));
  return { ...(explicit ? { num: String(total) } : {}),
    musiclist: Array.from({ length: count }, (_, n) => ({ id: String(pn * 100 + n + 1),
      name: 'Song', artist: 'Artist', artistid: '1', album: 'Album', duration: 200 })) };
}
async function walk(f, limit) {
  let cursor = null;
  const ids = [], lengths = [];
  do {
    const page = await f.members({ cursor, limit });
    ids.push(...page.items.map(x => x.id));lengths.push(page.items.length);
    assert.equal(page.entity.id, '16');assert.equal(page.entity.title, 'Chart');
    cursor = page.nextCursor;
    assert.ok(lengths.length < 30, 'bounded continuation must finish');
  } while (cursor);
  return { ids, lengths };
}

test('public Kuwo charts load every 100-song source page and preserve totals and metadata', async () => {
  const f = fixture(p => sourcePage(300, p));
  const result = await walk(f, 100);
  assert.deepEqual(result.lengths, [100, 100, 100]);
  assert.deepEqual(f.pages, [0, 1, 2]);
  assert.equal(new Set(result.ids).size, 300);
  assert.equal(result.ids[299], '300');
  assert.deepEqual(f.details.map(ids => ids.length), [100, 100, 100]);
  const meta = await f.plugin.handlers.collections.get({ entity: f.entity }, f.sdk);
  assert.equal(meta.worksNum, 300);assert.equal(meta.musicList, undefined);
  assert.equal((await f.members()).total, 300);
});

test('public Kuwo chart local slicing drains 100-song pages before advancing pn', async () => {
  const f = fixture(p => sourcePage(250, p));
  const result = await walk(f, 30);
  assert.deepEqual(result.lengths, [30,30,30,10,30,30,30,10,30,20]);
  assert.deepEqual(f.pages, [0,0,0,0,1,1,1,1,2,2]);
  assert.equal(new Set(result.ids).size, 250);
  assert.deepEqual(result.ids, Array.from({length:250},(_,i)=>String(i+1)));
});

test('public Kuwo unknown chart totals stop only on a short native page, including empty charts', async () => {
  const f = fixture(p => sourcePage(205, p, false));
  const result = await walk(f, 100);
  assert.deepEqual(result.lengths, [100,100,5]);
  assert.equal((await f.members()).total, undefined);
  const empty = await fixture(p => sourcePage(0,p)).members();
  assert.equal(empty.total, 0);assert.equal(empty.items.length, 0);assert.equal(empty.nextCursor,null);
});

test('public Kuwo rejects malformed and prematurely short chart pages instead of truncating', async () => {
  for (const value of [{}, {num:300,musiclist:[]}, sourcePage(20,0), {num:300,musiclist:[{}]}]) {
    const bad = value.musiclist?.length === 20 ? {...value,num:300} : value;
    await assert.rejects(fixture(()=>bad).members(), /unavailable|incomplete/);
  }
  await assert.rejects(fixture(()=>({num:101,musiclist:sourcePage(101,0).musiclist.concat({})})).members(), /unavailable/);
});
