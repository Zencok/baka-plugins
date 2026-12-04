const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const { promisify } = require('node:util');
const run = promisify(require('node:child_process').execFile);
const test = require('node:test');
const plain = value => JSON.parse(JSON.stringify(value));
const decode = value => String(value).replace(/&amp;/g, '&');
const malformed = '{"code":"000000","data":{"hasNext":false,"contentItemList":[{"itemList":[{"subTitle":"Singer-Track","subTitle1":" {"tagId":"1","tagName":"Pop"} {"tagId":"2","tagName":"Mandarin"}","actionUrl":"mgmusic://song-player?id=product","song":{"songId":"1125329711","copyrightId":"60054704101","songName":"Track","singer":"Singer","singerId":"112"}}]}]}}';
const kwBody = { name: "Guns N' Roses &amp; friends", pic: '120/s4s56/58/291211030.jpg', musicnum: '1706', albumnum: '45' };
const kgAvatar = 'https://singerimg.kugou.com/uploadpic/softhead/{size}/artist.jpg';
function load(platform, format, respond) {
  const source = fs.readFileSync(path.join(__dirname, format === 'v2' ? '../plugins' : '../plugins/v1', platform + '.js'), 'utf8');
  const request = async req => {
    const url = new URL(req.url);
    for (const [key, value] of Object.entries(req.params || {})) url.searchParams.set(key, value);
    return { data: await respond({ ...req, url: url.href }) };
  };
  request.get = (url, options) => request({ ...options, url });
  request.default = request;
  const context = { module: { exports: {} }, exports: {}, UPDATE_URL: "https://fixture/plugin.js", Buffer, URL, console: { error() {}, warn() {}, log() {} },
    require: name => name === 'axios' ? request : name === 'he' ? { decode } : name === 'buffer' ? { Buffer } : name === 'crypto-js' ? { MD5: value => ({ toString: () => crypto.createHash('md5').update(value).digest('hex') }) } : {},
  };
  vm.runInNewContext(source, context);
  const sdk = { settings: {}, text: { decodeHtml: decode },
    bytes: { encode: (value, encoding = 'utf8') => Buffer.from(value, encoding).toString('hex'), decode: (hex, encoding = 'utf8') => Buffer.from(hex, 'hex').toString(encoding) },
    crypto: { hash: (a, v) => crypto.createHash(a).update(Buffer.from(v, 'hex')).digest('hex') },
    log: { error() {}, warn() {}, debug() {}, info() {} },
    http: { request: async req => {
      const body = await respond(req);
      return { status: 200, headers: {}, body: typeof body === 'string' ? body : JSON.stringify(body) };
    } },
  };
  return { plugin: context.module.exports, sdk };
}
test('public V2 QQ singer search opens its artist identity instead of a song with the same numeric ID', async () => {
  const calls = [];
  const singer = { singerID: 42, singerMID: '001OriginalSinger', singerName: 'Original singer', singerPic: 'https://example.test/original-singer.jpg', songNum: 3 };
  const { plugin, sdk } = load('qq', 'v2', request => {
    const url = new URL(request.url);
    const body = request.body ? JSON.parse(request.body) : JSON.parse(url.searchParams.get('data'));
    calls.push(body);
    if (body.req_1) {
      assert.equal(body.req_1.param.search_type, 1);
      return { req_1: { data: { meta: { sum: 1 }, body: { singer: { list: [singer] } } } } };
    }
    if (body.req) return { req: { data: { tracks: [{ id: 42, mid: 'unrelated-song', title: 'Wrong song',
      singer: [{ id: 99, mid: 'other-singer', name: 'Other singer' }], album: { id: 99, mid: 'other-album', name: 'Wrong album' }, file: { size_128mp3: 1234 } }] } } };
    if (body.singerSongList) {
      assert.equal(body.singerSongList.param.singerMid, singer.singerMID);
      return { singerSongList: { data: { totalNum: 0, songList: [] } } };
    }
    assert.equal(body.singerAlbum.param.singermid, singer.singerMID);
    return { singerAlbum: { data: { total: 0, list: [] } } };
  });
  const search = await plugin.handlers.search({ query: singer.singerName, kind: 'artist', limit: 20 }, sdk);
  const entity = { ...search.items[0], kind: 'artist', providerId: 'cc.baka.qq', opaque: 'retained' };
  const resolved = await plugin.handlers.entities.get({ entity }, sdk);
  assert.deepEqual(plain(resolved), plain(entity));
  assert.equal(calls.length, 1, 'Opening an artist must never request track information using its numeric ID');
  assert.deepEqual(plain(await plugin.handlers.collections.get({ entity: resolved }, sdk)), plain(entity));
  for (const kind of ['music', 'album']) {
    const members = await plugin.handlers.collections.members({ entity: resolved, kind, limit: 20 }, sdk);
    assert.equal(members.entity.name, singer.singerName);
    assert.equal(members.entity.avatar, singer.singerPic);
    assert.equal(members.entity.singerMID, singer.singerMID);
  }
  assert.equal(calls.length, 3);
  const song = await plugin.handlers.entities.get({ entity: { id: 42, kind: 'music' } }, sdk);
  assert.equal(song.title, 'Wrong song', 'Music entities still use the real song detail handler');
  assert.equal(calls.length, 4);
});

for (const format of ['v1', 'v2']) {
  test(`public ${format} Kuwo artist references hydrate original JSON metadata safely`, async () => {
    let calls = 0;
    const { plugin, sdk } = load('kw', format, req => {
      const url = new URL(req.url); calls++;
      assert.equal(url.hostname, 'search.kuwo.cn'); assert.equal(url.searchParams.get('stype'), 'artistinfo');
      assert.equal(url.searchParams.get('artistid'), '336'); assert.equal(url.searchParams.get('pcjson'), '1'); return kwBody;
    });
    const entity = { id: '336', name: 'Singer', type: 'artist', opaque: 'keep' };
    const result = format === 'v1' ? await plugin.getArtistInfo(entity) : await plugin.handlers.entities.get({ entity }, sdk);
    assert.equal(result.name, "Guns N' Roses & friends"); assert.equal(result.opaque, 'keep');
    assert.equal(result.avatar, 'https://img1.kuwo.cn/star/starheads/500/s4s56/58/291211030.jpg');
    assert.equal(result.songCount, 1706); assert.equal(result.albumCount, 45);
    if (format === 'v2') assert.equal((await plugin.handlers.collections.get({ entity }, sdk)).avatar, result.avatar);
    assert.equal(calls, format === 'v1' ? 1 : 2);
  });
  test(`public ${format} Bilibili search uploader references hydrate official card face`, async () => {
    const { plugin, sdk } = load('bilibili', format, req => {
      const url = new URL(req.url); assert.equal(url.pathname, '/x/web-interface/card');
      assert.equal(url.searchParams.get('mid'), '546195');
      return { code: 0, data: { card: { mid: '546195', name: 'Uploader', face: 'http://i0.hdslb.com/bfs/face/face.jpg', sign: 'Bio' } } };
    });
    const entity = { id: '546195', name: 'Uploader', type: 'artist', opaque: 'keep' };
    const result = format === 'v1' ? await plugin.getArtistInfo(entity) : await plugin.handlers.entities.get({ entity }, sdk);
    assert.equal(result.avatar, 'https://i0.hdslb.com/bfs/face/face.jpg'); assert.equal(result.id, entity.id);
    assert.equal(result.opaque, 'keep');
    if (format === 'v2') assert.equal((await plugin.handlers.collections.get({ entity }, sdk)).avatar, result.avatar);
  });
  test(`public ${format} Kugou metadata failure still reaches real signed image lookup`, async () => {
    const { plugin, sdk } = load('kg', format, req => {
      const url = new URL(req.url);
      if (url.hostname === 'mobilecdn.kugou.com') throw new Error('Original metadata unavailable');
      assert.equal(url.hostname, 'expendablekmrcdn.kugou.com');
      assert.equal(url.pathname, '/container/v2/image');
      assert.deepEqual(JSON.parse(url.searchParams.get('data')), [{ author_id: 3520 }]);
      assert.match(url.searchParams.get('signature'), /^[a-f0-9]{32}$/);
      return { status: 1, data: [{ author: [{ author_id: 999, sizable_avatar: 'wrong' }, { author_id: 3520, sizable_avatar: kgAvatar }] }] };
    });
    const entity = { id: '3520', name: 'Singer', type: 'artist' };
    const result = format === 'v1' ? await plugin.getArtistInfo(entity) : await plugin.handlers.entities.get({ entity }, sdk);
    assert.equal(result.id, entity.id); assert.equal(result.avatar, kgAvatar.replace('{size}', '400'));
  });
  test(`public ${format} Migu artist songs repair original template text outside Axios transforms`, async () => {
    const { plugin, sdk } = load('mg', format, req => {
      const url = new URL(req.url); assert.equal(url.pathname, '/MIGUM3.0/v1.0/template/song-list/release/');
      assert.equal(url.searchParams.get('singerId'), '112'); assert.equal(url.searchParams.get('pageNumber'), '1');
      return malformed;
    });
    const entity = { id: '112', name: 'Singer', type: 'artist' };
    const result = format === 'v1' ? await plugin.getArtistWorks(entity, 1, 'music') : await plugin.handlers.collections.members({ entity, kind: 'music', limit: 100 }, sdk);
    const rows = result.items || result.data;
    assert.equal(rows.length, 1); assert.equal(rows[0].id, '1125329711'); assert.equal(rows[0].copyrightId, '60054704101');
    if (format === 'v2') assert.equal(result.nextCursor, null);
  });
}
for (const format of ['v1', 'v2']) {
  test(`public ${format} NetEase artist thumbnails bound unparameterized and existing-query images`, async () => {
    for (const [input, expected] of [
      ['https://p1.music.126.net/artist.png', 'https://p1.music.126.net/artist.png?param=500y500'],
      ['https://p2.music.126.net/artist.png?param=120y120', 'https://p2.music.126.net/artist.png?param=500y500'],
      ['https://p1.music.126.net/artist.png?foo=a%2Bb&param=999y999&bar=2#image', 'https://p1.music.126.net/artist.png?foo=a%2Bb&bar=2&param=500y500#image'],
      ['https://p1.music.126.net/artist.png?param=500y500', 'https://p1.music.126.net/artist.png?param=500y500'],
      ['https://other.test/artist.png?param=120y120', 'https://other.test/artist.png?param=120y120'],
    ]) {
      const { plugin, sdk } = load('wy', format, req => {
        assert.equal(new URL(req.url).pathname, '/api/artist/3684');
        return { artist: { id: 3684, name: 'Singer', img1v1Url: input } };
      });
      const entity = { id: '3684', type: 'artist', name: 'Singer' };
      const result = format === 'v1' ? await plugin.getArtistInfo(entity) : await plugin.handlers.entities.get({ entity }, sdk);
      assert.equal(result.avatar, expected);
    }
    const source = fs.readFileSync(path.join(__dirname, format === 'v2' ? '../plugins' : '../plugins/v1', 'wy.js'), 'utf8');
    // All exposed artist-image paths use the same bounded normalization.
    assert.equal((source.match(/avatar: pickWyArtistAvatar\(ar\)/g) || []).length, 2);
    assert.match(source, /avatar: pickWyArtistAvatar\(_\)/);
  });
}

test('Migu V2 preserves artist metadata instead of requesting song details', async () => {
  const { plugin, sdk } = load('mg', 'v2', () => { throw new Error('Artist is not a song'); });
  const entity = { id: '112', type: 'artist', name: 'Singer', avatar: 'https://fixture/artist.jpg', opaque: 'keep' };
  assert.deepEqual(plain(await plugin.handlers.entities.get({ entity }, sdk)), entity);
});

test('Migu V2 refuses malformed template crossing into another song record', async () => {
  const invalid = malformed.replace('"actionUrl":"mgmusic://song-player?id=product",', '') + malformed;
  const { plugin, sdk } = load('mg', 'v2', () => invalid);
  await assert.rejects(plugin.handlers.collections.members({ entity: { id: '112', type: 'artist' }, kind: 'music', limit: 100 }, sdk));
});

test('artist metadata and malformed Migu template execute through native QuickJS HTTP', { skip: !process.env.BAKA_V2_PROBE }, async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'baka-artist-'));
  const calls = [];
  const server = http.createServer((req, res) => {
    const url = new URL(req.url, 'http://fixture'); calls.push(url.pathname);
    res.setHeader('Content-Type', 'application/json');
    if (url.pathname === '/kw') return res.end(JSON.stringify(kwBody));
    if (url.pathname.startsWith('/wy/')) return res.end(JSON.stringify({ artist: { id: 3684, name: 'Singer', img1v1Url: 'https://p1.music.126.net/artist.png' } }));
    if (url.pathname === '/bili') return res.end(JSON.stringify({ code: 0, data: { card: { name: 'Uploader', face: 'http://i0.hdslb.com/face.jpg' } } }));
    if (url.pathname === '/kg-old') { res.statusCode = 503; return res.end('Unavailable'); }
    if (url.pathname === '/kg') return res.end(JSON.stringify({ status: 1, data: [{ author: [{ author_id: 3520, sizable_avatar: kgAvatar }] }] }));
    res.end(malformed);
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    for (const [platform, id] of [['kw', '336'], ['bilibili', '546195'], ['kg', '3520'], ['mg', '112'], ['wy', '3684']]) {
      const source = fs.readFileSync(path.join(__dirname, '../plugins', platform + '.js'), 'utf8')
        .replace('https://music.163.com/api/artist/', base + '/wy/')
        .replace('https://search.kuwo.cn/r.s', base + '/kw')
        .replace('https://api.bilibili.com', base)
        .replace('/x/web-interface/card', '/bili')
        .replace('http://mobilecdn.kugou.com/api/v3/singer/info', base + '/kg-old')
        .replace('https://expendablekmrcdn.kugou.com/container/v2/image', base + '/kg')
        .replace('https://app.c.nf.migu.cn/MIGUM3.0/v1.0/template/song-list/release/', base + '/mg');
      const pluginFile = path.join(dir, platform + '.js'), requestFile = path.join(dir, 'request.json'), resultFile = path.join(dir, 'result.json');
      fs.writeFileSync(pluginFile, source);
      fs.writeFileSync(requestFile, JSON.stringify({ entity: { id, name: 'Singer', type: 'artist' }, kind: 'music', limit: 100 }));
      await run(process.env.BAKA_V2_PROBE, [pluginFile, platform === 'mg' ? 'collections.members' : 'entities.get', requestFile], { env: { ...process.env, BAKA_PROVIDER_RESULT_FILE: resultFile } });
      const result = JSON.parse(fs.readFileSync(resultFile, 'utf8'));
      if (platform === 'mg') { assert.equal(result.items.length, 1); assert.equal(result.items[0].id, '1125329711'); assert.equal(result.nextCursor, null); }
      else { assert.ok(result.avatar.startsWith('https://')); assert.equal(result.id, id); }
    }
    assert.ok(calls.includes('/kg-old') && calls.includes('/kg'));
  } finally {
    await new Promise(resolve => server.close(resolve));
    assert.equal(path.dirname(path.resolve(dir)), path.resolve(os.tmpdir()));
    fs.rmSync(dir, { recursive: true, force: true });
  }
});
