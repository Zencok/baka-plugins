const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const v2 = require('../functions/v2-plugin');
const plain = value => JSON.parse(JSON.stringify(value));
const key = 'fixture-qq-k-$&-only';
const row = id => ({ id, mid: 'mid' + id, name: 'Cloud ' + id, artist: 'Cloud artist', album: 'Cloud album', albummid: 'album' + id });
const track = id => ({ id, mid: 'official' + id, title: 'Official ' + id, singer: [{ id: 42, mid: 'singer42', name: 'Artist' }], album: { id: 4, mid: 'album4', title: 'Album' }, interval: 215, file: { size_128mp3: 100, size_flac: 900 } });
async function fixture({ cloud = () => ({ code: 200, data: [] }), official = () => ({ req: { data: { tracks: [] } } }), media = () => ({ code: 200, url: 'https://audio.example.test/song', quality: 'flac', ekey: 'fixture-ekey' }) } = {}) {
  const response = await v2.handler({ httpMethod: 'GET', queryStringParameters: { plugin: 'qq-k', source: 'ikun', key } });
  assert.equal(response.statusCode, 200, response.body);
  const module = { exports: {} };
  vm.runInNewContext(response.body, { module, exports: module.exports });
  const calls = [], opened = [];
  const sdk = {
    settings: {},
    log: { error() {}, warn() {}, info() {}, debug() {} },
    bytes: { encode: text => Buffer.from(text).toString('hex'), decode: (hex, encoding) => Buffer.from(hex, 'hex').toString(encoding || 'utf8') },
    crypto: { hash: (algorithm, hex) => crypto.createHash(algorithm).update(Buffer.from(hex, 'hex')).digest('hex'), randomBytes: size => 'ab'.repeat(size) },
    storage: { get: async () => 'fixture-device', set: async () => {} },
    session: {
      open(config) { opened.push(plain(config)); return 'fixture-session'; },
      async request(handle, options) {
        assert.equal(handle, 'fixture-session');
        const call = { native: true, ...plain(options) };
        calls.push(call);
        assert.equal(call.method, 'POST');
        return { status: 200, body: await (call.path === '/app/search' ? cloud(call) : media(call)) };
      },
    },
    http: { request: async request => {
      const call = { ...plain(request), body: request.body ? JSON.parse(request.body) : null };
      calls.push(call);
      return { status: 200, headers: {}, body: await official(call) };
    } },
  };
  return { plugin: module.exports, sdk, calls, opened, source: response.body,
    search: request => module.exports.handlers.search({ query: 'test', kind: 'music', limit: 20, ...request }, sdk) };
}

test('QQ-K generated package retains the shared QQ catalog contract and stays idle on import', async () => {
  const f = await fixture();
  const manifest = f.plugin.manifest;
  assert.equal(manifest.id, 'cc.baka.qq-k');
  assert.equal(manifest.sourceId, 'qq-k.v1');
  assert.equal(manifest.name, 'QQ\u97f3\u4e50[K]');
  assert.equal(manifest.version, '1.0.9');
  assert.deepEqual(f.calls, []);
  assert.deepEqual(f.opened, []);
  const original = { module: { exports: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../plugins/qq.js'), 'utf8'), original);
  assert.deepEqual(plain(manifest.capabilities), plain(original.module.exports.manifest.capabilities.filter(name => name !== 'recognition.identify')));
  assert.deepEqual(plain(manifest.supportedSearchType), ['music', 'album', 'sheet', 'artist', 'lyric']);
  assert.equal(f.source.includes('"cc.baka.qq"'), false);
  // The shared implementation outside independently maintained search routes is retained.
  const originalTemplate = fs.readFileSync(path.join(__dirname, '../plugins/qq.js'), 'utf8').replace(/\r\n/g, '\n');
  const cloudTemplate = fs.readFileSync(path.join(__dirname, '../plugins/qq-k.js'), 'utf8').replace(/\r\n/g, '\n');
  // Main-provider recognition is intentionally outside the QQ-K catalog scope.
  const stripRecognition = source => source
    .replace('// @baka-provider 2\n"use strict";\n', '// @baka-provider 2\n')
    .replace(/\n\/\*! MIT License[\s\S]*?(?=\n\n"use strict";)/, '')
    .replace('    "recognition.identify",\n', '')
    .replace('    identify,\n', '')
    .replace(/  recognition: \{identify: async \([\s\S]*?\n/, '')
    .replace(/  (?:async function identify\(payload\) \{|const identify =)[\s\S]*?(?=  function formatMusicItem)/, '');
  const stripMusicSearch = source => stripRecognition(source).replace(
    /  (?:function legacySearchText\(|async function searchMusicDesktop\()[\s\S]*?(?=\n  async function searchAlbum)/,
    '  // Source-specific music search implementation.\n',
  ).replace(/  async function searchAlbum\([\s\S]*?(?=\n  async function searchArtist)/,
    '  // Source-specific album search.\n')
    .replace(/  async function searchMusicSheet\([\s\S]*?(?=\n  function normalizeRequestedVideoHeight)/,
      '  // Source-specific playlist and lyric search.\n')
    .replace(/  function getSearchId\(\) \{[\s\S]*?\n  \}/, '  // Source-specific search ID.\n')
    .replace('pageCursor(result.nextPage || state.upstreamPage + 1, 0)', 'pageCursor(state.upstreamPage + 1, 0)');
  const restored = stripMusicSearch(cloudTemplate)
    .replaceAll('cc.baka.qq-k', 'cc.baka.qq')
    .replace('"qq-k.v1"', '"qq.v1"')
    .replace('name: "QQ\u97f3\u4e50[K]"', 'name: "QQ\u97f3\u4e50"')
    .replace('version: "1.0.9"', `version: "${original.module.exports.manifest.version}"`);
  assert.equal(restored, stripMusicSearch(originalTemplate));

});

test('QQ-K cloud search orders its wire body and hydrates once per page in source order', async () => {
  const f = await fixture({
    cloud: () => ({ code: 200, data: [row(2), row(1), row(2), row(3)], total: 4 }),
    official: call => {
      assert.match(call.url, /^https:\/\/u\.y\.qq\.com\/cgi-bin\/musics\.fcg\?sign=zzc/);
      assert.equal(call.method, 'POST');
      assert.deepEqual(call.body, { comm: { ct: 19, cv: 1859, uin: 0 }, req: { module: 'music.trackInfo.UniformRuleCtrl', method: 'CgiGetTrackInfo', param: { ids: [2, 1, 3], types: [1, 1, 1] } } });
      return { req: { data: { tracks: [track(1), track(99), track(2), { ...track(2), title: 'Duplicate' }] } } };
    },
  });
  const result = await f.search();
  assert.deepEqual(Object.keys(f.calls[0].body), ['keyword', 'page', 'limit']);
  assert.deepEqual(f.calls[0].body, { keyword: 'test', page: 1, limit: 20 });
  assert.equal(f.calls[0].path, '/app/search');
  assert.equal(Object.hasOwn(f.calls[0].body, 'authst'), false);
  assert.equal(f.calls.length, 2);
  assert.deepEqual(plain(result.items.map(item => item.id)), [2, 1, 2, 3]);
  assert.deepEqual(plain(result.items.map(item => item.title)), ['Official 2', 'Official 1', 'Official 2', 'Cloud 3']);
  assert.equal(result.items[0].singerList[0].mid, 'singer42');
  assert.equal(result.items[0].qualities.flac.size, 900);
  assert.equal(result.items[3].songmid, 'mid3');
  assert.deepEqual(Object.keys(result.items[3].qualities), ['128k']);
});

test('QQ-K placeholders keep QQ identity, album cover and only basic quality when details fail', async () => {
  const f = await fixture({ cloud: () => ({ code: '200', data: [row(7)] }), official: () => { throw new Error('offline'); } });
  const result = await f.search();
  const item = result.items[0];
  assert.equal(item.id, 7);
  assert.equal(item.songmid, 'mid7');
  assert.equal(item.mid, 'mid7');
  assert.equal(item.title, 'Cloud 7');
  assert.equal(item.artist, 'Cloud artist');
  assert.equal(item.album, 'Cloud album');
  assert.equal(item.albummid, 'album7');
  assert.equal(item.artwork, 'https://y.gtimg.cn/music/photo_new/T002R800x800M000album7.jpg');
  assert.deepEqual(Object.keys(item.qualities), ['128k']);
  assert.equal(result.nextCursor, null);
  assert.equal(result.total, 0);
});

test('QQ-K batches oversized pages at 100 IDs without per-song requests or unrelated detail matches', async () => {
  const rows = Array.from({ length: 205 }, (_, index) => row(index + 1));
  const f = await fixture({ cloud: () => ({ code: 200, data: rows }), official: call => {
    const ids = call.body.req.param.ids;
    assert.ok(ids.length <= 100);
    return { req: { data: { tracks: [track(ids[0]), track(ids[0] + 100)] } } };
  } });
  const result = await f.search();
  assert.equal(f.calls.length, 4);
  assert.deepEqual(f.calls.slice(1).map(call => call.body.req.param.ids.length), [100, 100, 5]);
  assert.equal(result.items[0].title, 'Official 1');
  assert.equal(result.items[1].title, 'Cloud 2');
});

test('QQ-K native continuation follows optional total and local cursors preserve native page', async () => {
  const f = await fixture({ cloud: call => ({ code: 200, data: call.body.page === 1 ? [row(1), row(2)] : [row(3)], total: 21 }) });
  const first = await f.search({ limit: 1 });
  const second = await f.search({ limit: 1, cursor: first.nextCursor });
  const third = await f.search({ limit: 1, cursor: second.nextCursor });
  assert.equal(first.items[0].id, 1);
  assert.equal(second.items[0].id, 2);
  assert.equal(third.items[0].id, 3);
  assert.equal(third.nextCursor, null);
  assert.deepEqual(f.calls.filter(call => call.native).map(call => call.body.page), [1, 1, 2]);
  for (const total of [undefined, 0, 'bad', -1]) {
    const g = await fixture({ cloud: () => ({ code: 200, data: Array.from({ length: 20 }, (_, i) => row(i + 1)), total }) });
    assert.equal((await g.search()).nextCursor, null);
  }
});

test('QQ-K preserves business, malformed-response and cloud transport errors', async () => {
  for (const response of [{ code: 500, data: [] }, { code: 200, data: {} }, null]) {
    const f = await fixture({ cloud: () => response });
    await assert.rejects(f.search(), /invalid response/);
    assert.equal(f.calls.length, 1);
  }
  const f = await fixture({ cloud: () => { throw new Error('fixture cloud transport failed'); } });
  await assert.rejects(f.search(), /Search request failed/);
  assert.equal(f.calls.length, 1);
});

test('QQ-K media sends songmid, original quality and preserves encryption without cloud search', async () => {
  const f = await fixture();
  const result = await f.plugin.handlers.media.resolve({ entity: { id: 42, songmid: 'wireMid' }, quality: 'flac' }, f.sdk);
  assert.equal(result.url, 'https://audio.example.test/song');
  assert.equal(result.quality, 'flac');
  assert.equal(result.ekey, 'fixture-ekey');
  assert.equal(f.calls.length, 1);
  assert.equal(f.calls[0].path, '/app/getUrl');
  assert.deepEqual(Object.keys(f.calls[0].body), ['platform', 'musicId', 'quality', 'authst']);
  assert.deepEqual(f.calls[0].body, { platform: 'qq', musicId: 'wireMid', quality: 'flac', authst: key });
});

test('QQ-K nonmusic searches and artist navigation remain official and never request cloud search', async () => {
  const singer = { singerID: 42, singerMID: 'artist42', singerName: 'Artist', singerPic: 'https://example.test/artist.jpg', songNum: 3 };
  const f = await fixture({ official: call => {
    const body = call.body || JSON.parse(new URL(call.url).searchParams.get('data'));
    if (body.singerSongList) return { singerSongList: { data: { totalNum: 0, songList: [] } } };
    if (body.singerAlbum) return { singerAlbum: { data: { total: 0, list: [] } } };
    const types = { 1: ['singer', [singer]], 2: ['album', []], 3: ['songlist', []], 7: ['song', []] };
    const [kind, list] = types[body.req_1.param.search_type];
    return { req_1: { data: { meta: { sum: list.length }, body: { [kind]: { list } } } } };
  } });
  const result = await f.search({ kind: 'artist' });
  const entity = { ...result.items[0], type: 'artist', opaque: 'retained' };
  assert.deepEqual(plain(await f.plugin.handlers.entities.get({ entity }, f.sdk)), plain(entity));
  assert.deepEqual(plain(await f.plugin.handlers.collections.get({ entity }, f.sdk)), plain(entity));
  await f.plugin.handlers.collections.members({ entity, kind: 'music', limit: 20 }, f.sdk);
  await f.plugin.handlers.collections.members({ entity, kind: 'album', limit: 20 }, f.sdk);
  for (const kind of ['album', 'sheet', 'lyric']) await f.search({ kind });
  assert.equal(f.calls.some(call => call.native), false);
  assert.equal(f.opened.length, 0);
});


test('QQ-K desktop playlist search exposes canonical validated song counts',async()=>{
 const values=[0,'25',undefined,'',-1,1.5,false];
 const list=values.map((count,id)=>({dissid:id,dissname:'Playlist',creator:{name:'Creator'},song_count:count}));
 const f=await fixture({official:()=>({code:0,req_1:{code:0,data:{meta:{sum:values.length},body:{songlist:{list}}}}})});
 const result=await f.search({kind:'sheet',limit:30});
 assert.deepEqual(Array.from(result.items,x=>x.worksNum),[0,25,undefined,undefined,undefined,undefined,undefined]);
 for(const item of result.items) assert.equal(Object.hasOwn(item,'worksNums'),false);
 assert.equal(f.calls.length,1);assert.equal(f.opened.length,0);
});
