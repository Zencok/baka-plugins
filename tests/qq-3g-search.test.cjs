const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const zlib = require('node:zlib');
const crypto = require('node:crypto');
const http = require('node:http');
const os = require('node:os');
const { promisify } = require('node:util');
const execFile = promisify(require('node:child_process').execFile);

const base64 = text => Buffer.from(text).toString('base64');
const row = (id = 97773) => ({ gl: String(id), songmid: `mid${id}`, strMediaMid: 'mediaMid',
  info1: base64('<em>晴天</em> &amp; sky'), info2: base64('周杰伦'), info3: base64('叶惠美'),
  singerid: 4558, singermid: 'singerMid', albumid: 8220, albummid: 'albumMid',
  playtime: 269, size128: 4317292, size320: 10792943, flacsize: 55397039, vid: 'nativeVid' });
const body = (rows = [row()], nextpage = -1) => ({ code: 0,
  meta: { ret: 0, nextpage, sum: 600, perpage: 15 }, body: { item_song: rows } });
const cursorState = cursor => JSON.parse(decodeURIComponent(JSON.parse(cursor.slice(4)).cursor.slice(3)));

for (const providerFile of ['qq.js', 'qq-k.js']) test(`${providerFile} search ID follows official anonymous Android year-second formula with exact 64-bit arithmetic`, () => {
  const source = fs.readFileSync(path.join(__dirname, '../plugins', providerFile), 'utf8');
  const declaration = source.match(/  function getSearchId\(\) \{[\s\S]*?\n  \}/)[0];
  const vectors = [
    [[2026, 0, 1, 0, 0, 0, 999], '2'],
    [[2026, 0, 1, 0, 0, 1, 125], '21474836472'],
    [[2026, 0, 2, 0, 0, 0, 789], '1855425871008002'],
    [[2024, 1, 29, 12, 0, 0, 987], '110397839324976002'],
    [[2024, 11, 31, 23, 59, 59, 333], '679085847314091532'],
    [[2026, 11, 31, 23, 59, 59, 456], '677230421443083532'],
    [[2026, 11, 4, 12, 34, 56, 789], '626251242722441122'],
  ];
  for (const [parts, expected] of vectors) {
    const fixed = new Date(...parts).getTime();
    class FixedDate extends Date { constructor(...args) { super(args.length ? args[0] : fixed); } }
    const context = { Date: FixedDate };
    vm.runInNewContext(declaration + '\nresult = getSearchId();', context);
    assert.equal(context.result, expected);
    assert.match(context.result, /^\d+$/);
  }
});
function fixture(reply = body(), options = {}) {
  const calls = [], decompressions = [];
  const context = { module: { exports: {} } };
  vm.runInNewContext(fs.readFileSync(path.join(__dirname, '../plugins/qq.js'), 'utf8'), context);
  const sdk = {
    crypto: { hash: (algorithm, hex) => crypto.createHash(algorithm).update(Buffer.from(hex, 'hex')).digest('hex') },
    bytes: {
      encode: (value, encoding = 'utf8') => Buffer.from(value, encoding).toString('hex'),
      decode: (hex, encoding = 'utf8') => Buffer.from(hex, 'hex').toString(encoding),
      decompress: (hex, algorithm) => {
        assert.equal(algorithm, 'zlib'); decompressions.push(hex);
        return zlib.inflateSync(Buffer.from(hex, 'hex')).toString('hex');
      },
    },
    text: { decodeHtml: text => text.replace(/&amp;/g, '&') },
    http: { request: async request => {
      calls.push(request);
      if (/music[us]\.fcg/.test(request.url)) {
        const data = JSON.parse(request.body);
        if (data.req_1) return { status: 200, body: JSON.stringify({ req_1: { data: {
          meta: { sum: 1 }, body: { singer: { list: [{ singerID: 4558, singerName: '周杰伦' }] } },
        } } }) };
        if (data.album0 && options.albumCounts) return { status: 200, body: JSON.stringify(await options.albumCounts(data)) };
        if (options.detailError) throw Error('detail unavailable');
        return { status: 200, body: JSON.stringify(options.detail || { code: 0, req: { code: 0, data: { tracks: [] } } }) };
      }
      const value = typeof reply === 'function' ? reply(request) : reply;
      let bytes = Buffer.isBuffer(value) ? value : Buffer.from(JSON.stringify(value));
      if (options.compressed) bytes = Buffer.concat([Buffer.from([0, 0, 0, 0, 0]), zlib.deflateSync(bytes)]);
      return { status: options.status || 200, body: { dataHex: bytes.toString('hex') } };
    } },
  };
  const search = request => context.module.exports.handlers.search({ query: '晴天<&😃', kind: 'music', limit: 30, ...request }, sdk);
  return { search, calls, decompressions };
}

for (const compressed of [false, true]) test(`QQ 3g ${compressed ? 'compressed' : 'plain'} reply uses real XML/bytes SDK and legacy mapper`, async () => {
  const f = fixture(body(), { compressed });
  const result = await f.search();
  const request = f.calls[0];
  assert.equal(request.url, 'https://c.y.qq.com/3gmusic/fcgi-bin/3g_search_tab_json');
  assert.equal(request.method, 'POST'); assert.equal(request.responseType, 'bytes');
  assert.equal(request.headers['Content-Type'], 'text/xml; charset=utf-8');
  assert.equal(request.headers.Referer, 'https://y.qq.com/');
  assert.match(request.body, /<cid>205360860<\/cid>/);
  assert.ok(request.body.includes(`<query>${base64('晴天<&😃')}</query>`));
  for (const [key, value] of Object.entries({ tab: 0, page: 1, pagesize: 15, sin: 0, ein: 14, highlight: 0 }))
    assert.ok(request.body.includes(`<${key}>${value}</${key}>`));
  assert.equal(f.decompressions.length, Number(compressed));
  const item = result.items[0];
  assert.equal(item.id, 97773); assert.equal(item.songmid, 'mid97773');
  assert.equal(item.title, '晴天 & sky'); assert.equal(item.artist, '周杰伦');
  assert.equal(item.album, '叶惠美'); assert.equal(item.duration, 269);
  assert.equal(item.albumid, 8220); assert.equal(item.albummid, 'albumMid');
  assert.match(item.artwork, /T002R800x800M000albumMid.jpg$/);
  assert.equal(item.mvVid, 'nativeVid'); assert.equal(item.qualities.flac.size, 55397039);
  assert.equal(item.qualities['128k'].size, 4317292); assert.equal(item.qualities['320k'].size, 10792943);
  assert.equal(result.total, 600);
  assert.equal(result.nextCursor, null); assert.equal(f.calls.length, 2);
});

test('QQ 3g nextpage wins over totals/short pages and local slices keep upstream page', async () => {
  const rows = Array.from({ length: 15 }, (_, i) => row(i + 1));
  const f = fixture(request => {
    const page = Number(request.body.match(/<page>(\d+)<\/page>/)[1]);
    return { ...body(page === 1 ? rows : [row(20)], page === 1 ? 3 : -1), meta: { ret: 0, sum: 0, nextpage: page === 1 ? 3 : -1 } };
  });
  let result = await f.search({ limit: 10 });
  assert.equal(result.items.length, 10);
  let state = cursorState(result.nextCursor);
  assert.deepEqual(state, { upstreamPage: 1, offset: 10 });
  result = await f.search({ cursor: result.nextCursor, limit: 10 });
  assert.deepEqual(Array.from(result.items, x => x.id), [11, 12, 13, 14, 15]);
  state = cursorState(result.nextCursor);
  assert.deepEqual(state, { upstreamPage: 3, offset: 0 });
  result = await f.search({ cursor: result.nextCursor, limit: 10 });
  assert.equal(result.items[0].id, 20); assert.equal(result.nextCursor, null);
  assert.match(f.calls.at(-2).body, /<sin>30<\/sin><ein>44<\/ein>/);
});

test('QQ 3g optional native detail batch preserves identity/order and enriches full quality tiers', async () => {
  const tracks = [2, 1].map(id => ({ id, mid: `mid${id}`, title: 'Full track title',
    singer: [{ id: 8, mid: 'fullSinger', name: 'Full artist' }], interval: 300,
    album: { id: 9, mid: 'fullAlbum', title: 'Full album' }, mv: { id: 11, vid: 'fullVideo' },
    file: { size_hires: 900, size_new: [100, 200, 300, 0, 400] }, vs: ['', 'songCover'] }));
  const f = fixture(body([row(1), row(2)]), { detail: { code: 0, req: { code: 0, data: { tracks } } } });
  const result = await f.search();
  const request = JSON.parse(f.calls[1].body);
  assert.equal(request.comm.ct, 19); assert.equal(request.comm.cv, 1859);
  assert.equal(request.req.module, 'music.trackInfo.UniformRuleCtrl');
  assert.equal(request.req.method, 'CgiGetTrackInfo');
  assert.deepEqual(request.req.param.mids, ['mid1', 'mid2']);
  assert.deepEqual(request.req.param.types, [1, 1]);
  assert.deepEqual(Array.from(result.items, x => x.id), [1, 2]);
  assert.equal(result.items[0].title, 'Full track title');
  assert.equal(result.items[0].artist, 'Full artist'); assert.equal(result.items[0].singerList[0].id, 8);
  assert.equal(result.items[0].albumid, 9); assert.equal(result.items[0].album, 'Full album');
  assert.equal(result.items[0].albummid, 'fullAlbum'); assert.equal(result.items[0].duration, 300);
  assert.equal(result.items[0].mvVid, 'fullVideo'); assert.equal(result.items[0].mvId, 11);
  for (const quality of ['128k', '320k', 'flac', 'hires', 'master', 'atmos', 'atmos_plus', 'vinyl'])
    assert.ok(result.items[0].qualities[quality], quality);
  assert.match(result.items[0].artwork, /T062R800x800M000songCover.jpg$/);
});

test('QQ 3g detail errors or mismatched identity preserve successful basic results', async () => {
  for (const options of [{ detailError: true }, { detail: { code: 0, req: { code: 0, data: { tracks: [{ id: 9, mid: 'mid97773', file: { size_hires: 9 } }] } } } }]) {
    const result = await fixture(body(), options).search();
    assert.equal(result.items[0].id, 97773); assert.ok(result.items[0].qualities.flac);
    assert.equal(result.items[0].qualities.hires, undefined);
  }
});

test('QQ 3g detail batches are bounded and deduplicated without losing source rows', async () => {
  const rows = Array.from({ length: 205 }, (_, index) => row(index + 1));
  const f = fixture(body([...rows, rows[0]]));
  const ids = [], sizes = [];
  let cursor = null;
  do {
    const result = await f.search({ cursor, limit: 100 });
    ids.push(...result.items.map(item => item.id)); cursor = result.nextCursor;
  } while (cursor);
  assert.equal(ids.length, 206); assert.equal(ids[205], 1);
  // Local slices refetch their original page, each with bounded detail batches.
  for (const request of f.calls.filter(request => /music[us]\.fcg/.test(request.url)))
    sizes.push(JSON.parse(request.body).req.param.mids.length);
  assert.deepEqual(sizes, [100, 100, 5, 100, 100, 5, 100, 100, 5]);
});

test('QQ 3g malformed optional detail falls back per row without losing valid search results', async () => {
  const tracks = [{ id: 1, mid: 'mid1', singer: [null], title: 'Broken detail' },
    { id: 2, mid: 'mid2', singer: [{ id: 8, name: 'Full artist' }], title: 'Valid detail' }];
  const f = fixture(body([row(1), row(2)]), { detail: { code: 0, req: { code: 0, data: { tracks } } } });
  const result = await f.search();
  assert.equal(result.items.length, 2);
  assert.equal(result.items[0].id, 1); assert.equal(result.items[0].title, '晴天 & sky');
  assert.equal(result.items[0].artist, '周杰伦'); assert.equal(result.items[0].qualities.flac.size, 55397039);
  assert.equal(result.items[1].id, 2); assert.equal(result.items[1].title, 'Valid detail');
  assert.equal(result.items[1].artist, 'Full artist');
});

test('QQ 3g rejects HTTP/business/malformed/pagination failures before detail requests', async () => {
  const valid = body();
  for (const response of [Buffer.from('<html>failure</html>'), Buffer.from([0, 0, 0, 0, 0, 0x78, 0x9c, 1]),
    { ...valid, code: -6 }, { ...valid, meta: { ret: -6, nextpage: -1 } },
    { ...valid, body: {} }, { ...valid, meta: { ret: 0 } }, body([], 2), body([row()], 1),
    body([{ ...row(), gl: '9007199254740993' }])]) {
    const f = fixture(response); await assert.rejects(f.search()); assert.equal(f.calls.length, 1);
  }
  const f = fixture(body(), { status: 429 });
  await assert.rejects(f.search(), error => error.code === 'rate_limited');
  assert.equal(f.calls.length, 1);
});

test('QQ artist search keeps its supported official route', async () => {
  const f = fixture(); const result = await f.search({ kind: 'artist' });
  assert.equal(result.items[0].id, 4558);
  assert.equal(f.calls.length, 1);
  assert.match(f.calls[0].url, /^https:\/\/u\.y\.qq\.com\/cgi-bin\/musics\.fcg\?sign=zzc/);
  assert.equal(JSON.parse(f.calls[0].body).req_1.param.search_type, 1);
});

test('QQ 3g compressed wire and full detail batch execute through native QuickJS HTTP SDK', { skip: !process.env.BAKA_V2_PROBE }, async () => {
  const calls = [];
  const server = http.createServer(async (request, response) => {
    let data = ''; for await (const chunk of request) data += chunk;
    calls.push({ url: request.url, data });
    if (request.url === '/search') {
      const compressed = zlib.deflateSync(Buffer.from(JSON.stringify(body())));
      response.end(Buffer.concat([Buffer.alloc(5), compressed]));
    } else {
      response.setHeader('Content-Type', 'application/json');
      response.end(JSON.stringify({ code: 0, req: { code: 0, data: { tracks: [{
        id: 97773, mid: 'mid97773', title: 'Native full song', singer: [{ name: 'Native singer' }],
        album: { id: 8, mid: 'nativeAlbum', title: 'Native album' }, interval: 301,
        file: { size_new: [100, 200, 300, 0, 0] },
      }] } } }));
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'baka-qq-3g-'));
  try {
    const origin = `http://127.0.0.1:${server.address().port}`;
    const source = fs.readFileSync(path.join(__dirname, '../plugins/qq.js'), 'utf8')
      .replaceAll('https://c.y.qq.com/3gmusic/fcgi-bin/3g_search_tab_json', origin + '/search')
      .replaceAll('https://u.y.qq.com/cgi-bin/musicu.fcg', origin + '/details');
    fs.writeFileSync(path.join(dir, 'qq.js'), source);
    fs.writeFileSync(path.join(dir, 'request.json'), JSON.stringify({ query: '晴天', kind: 'music', limit: 15 }));
    const output = path.join(dir, 'result.json');
    await execFile(process.env.BAKA_V2_PROBE, [path.join(dir, 'qq.js'), 'search', path.join(dir, 'request.json')], {
      env: { ...process.env, BAKA_PROVIDER_RESULT_FILE: output },
    });
    const result = JSON.parse(fs.readFileSync(output, 'utf8'));
    assert.equal(result.items[0].id, 97773); assert.equal(result.items[0].title, 'Native full song');
    assert.equal(result.items[0].artist, 'Native singer'); assert.equal(result.items[0].duration, 301);
    assert.equal(result.items[0].albumid, 8); assert.equal(result.items[0].qualities.master.size, 100);
    assert.equal(result.items[0].qualities.flac.size, 55397039); assert.equal(result.nextCursor, null);
    assert.equal(calls.length, 2); assert.match(calls[0].data, /<query>5pm05aSp<\/query>/);
    assert.equal(JSON.parse(calls[1].data).req.param.mids[0], 'mid97773');
  } finally {
    await new Promise(resolve => server.close(resolve));
    fs.rmSync(dir, { recursive: true, force: true });
  }
});


test('QQ 3g album search maps original IDs/date/Base64 text without fabricating a missing count', async () => {
  const f=fixture({code:0,meta:{ret:0,nextpage:2,sum:40},body:{item_album:[{
    id:8220,albummid:'albumMid',name:base64('<em>Album</em>'),singer:base64('Artist'),
    description:base64('Description'),publish_date:'2003-07-31',pic:'https://image.test/a?x=1&amp;y=2'
  }]}});
  const page=await f.search({kind:'album'});const item=page.items[0];
  assert.match(f.calls[0].body,/<tab>2<\/tab>/);assert.equal(f.calls.length,2);
  assert.equal(item.id,8220);assert.equal(item.albumMID,'albumMid');assert.equal(item.title,'Album');
  assert.equal(item.artist,'Artist');assert.equal(item.date,'2003-07-31');assert.equal(item.worksNum,undefined);
  assert.equal(item.artwork,'https://image.test/a?x=1&y=2');assert.ok(page.nextCursor);
});

test('QQ 3g playlist search maps creator, cover, zero/count and respects short-page continuation',async()=>{
  const f=fixture({code:0,meta:{ret:0,nextpage:2,sum:100},body:{item_songlist:[0,99].map((songnum,i)=>({
    dissid:String(i+1),dissname:base64('Playlist'),nickname:base64('Creator'),
    logo:'https://image.test/p?a=1&amp;b=2',songnum,listennum:1000,description:base64('Intro'),createtime:'2026-01-01'
  }))}});
  const page=await f.search({kind:'sheet',limit:30});assert.match(f.calls[0].body,/<tab>3<\/tab>/);
  assert.equal(f.calls.length,1);assert.deepEqual(Array.from(page.items,x=>x.worksNum),[0,99]);
  assert.equal(page.items[0].artist,'Creator');assert.equal(page.items[0].title,'Playlist');
  assert.equal(page.items[0].description,'Intro');assert.equal(page.items[0].artwork,'https://image.test/p?a=1&b=2');
  assert.ok(page.nextCursor);assert.equal(cursorState(page.nextCursor).upstreamPage,2);
});

test('QQ 3g lyric search keeps decoded full lyrics and batches the same full detail enrichment',async()=>{
  const song={...row(),content:base64('<em>line</em>\\nnext'),lyric:'plain matching snippet'};
  const f=fixture(body([song]));const page=await f.search({kind:'lyric'});
  assert.match(f.calls[0].body,/<tab>7<\/tab>/);assert.equal(f.calls.length,2);
  assert.equal(page.items[0].rawLrcTxt,'line\nnext');assert.equal(page.items[0].lrc,'plain matching snippet');
  assert.ok(page.items[0].qualities.flac);
});


test('QQ desktop artist business errors cannot masquerade as an empty successful result', async()=>{
 // Use the exported provider with a source-shaped desktop business rejection.
 const context={module:{exports:{}}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../plugins/qq.js'),'utf8'),context);
 const sdk={crypto:{hash:(a,h)=>crypto.createHash(a).update(Buffer.from(h,'hex')).digest('hex')},
 bytes:{encode:(v,e='utf8')=>Buffer.from(v,e).toString('hex'),decode:(h,e='utf8')=>Buffer.from(h,'hex').toString(e)},
 http:{request:async()=>({status:200,body:JSON.stringify({code:0,req_1:{code:2001,data:{meta:{sum:0},body:{singer:{list:[]}}}}})})}};
 await assert.rejects(context.module.exports.handlers.search({query:'Artist',kind:'artist',limit:20},sdk),/desktop search unavailable/);
});


test('QQ 3g album totals use one signed deduplicated RPC with exact MID matches and preserve zero', async () => {
  const rows = [0,1,2,3,4,5].map(id => ({id,albummid:'mid'+id,name:base64('Album '+id),
    songnum:id===0?0:undefined}));
  rows.push({...rows[1],id:99});
  const f=fixture({code:0,meta:{ret:0,nextpage:-1},body:{item_album:rows}}, {
    albumCounts: data => {
      assert.deepEqual(Object.keys(data).filter(k=>k!=='comm'), ['album0','album1','album2','album3','album4']);
      for(const req of Object.values(data).filter(v=>v.method)) {
        assert.equal(req.method,'GetAlbumSongList'); assert.equal(req.param.num,1);
      }
      return {code:0,
        album0:{code:0,data:{albumMid:'mid1',totalNum:'12',songList:[{}]}},
        album1:{code:0,data:{albumMid:'mid2',totalNum:0}},
        album2:{code:0,data:{albumMid:'wrong',totalNum:999}},
        album3:{code:5,data:{albumMid:'mid4',totalNum:999}},
        album4:{code:0,data:{albumMid:'mid5',totalNum:-1,songList:[{}]}},
      };
    },
  });
  const result=await f.search({kind:'album',limit:30});
  assert.equal(f.calls.length,2);
  assert.match(f.calls[1].url,/musicu\.fcg\?sign=zzc/);
  assert.deepEqual(Array.from(result.items,x=>x.id),[0,1,2,3,4,5,99]);
  assert.deepEqual(Array.from(result.items,x=>x.worksNum),[0,12,0,undefined,undefined,undefined,12]);
});

test('QQ missing album count enrichment failures keep usable base metadata',async()=>{
  const reply={code:0,meta:{ret:0,nextpage:-1},body:{item_album:[{id:1,albummid:'mid',name:base64('Album')}]}};
  for(const albumCounts of [()=>{throw Error('offline')},()=>({code:5}),()=>({code:0,album0:{code:0,data:{albumMid:'mid',songList:[{}]}}})]) {
    const f=fixture(reply,{albumCounts});const page=await f.search({kind:'album'});
    assert.equal(page.items[0].title,'Album');assert.equal(page.items[0].worksNum,undefined);
  }
});
