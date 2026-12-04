const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const http = require('node:http');
const { promisify } = require('node:util');
const run = promisify(require('node:child_process').execFile);

test('QQ-K cloud result hydration and QQ media run through actual lean QuickJS HTTP', { skip: !process.env.BAKA_V2_PROBE }, async () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'baka-qq-k-native-'));
  const requests = [];
  const server = http.createServer(async (req, res) => {
    let raw = '';
    for await (const chunk of req) raw += chunk;
    const body = JSON.parse(raw);
    const url = new URL(req.url, 'http://fixture');
    requests.push({ path: url.pathname, body, sign: url.searchParams.get('sign') });
    res.setHeader('Content-Type', 'application/json');
    if (url.pathname === '/search') return res.end(JSON.stringify({ code: 200, total: 3,
      data: [2, 1, 3].map(id => ({ id, mid: 'cloud' + id, name: 'Cloud ' + id, artist: 'Singer', album: 'Album' })) }));
    if (url.pathname === '/details') return res.end(JSON.stringify({ req: { data: {
      tracks: [1, 2, 999].map(id => ({ id, mid: 'official' + id, title: 'Official ' + id,
        singer: [{ id: 42, mid: 'artist42', name: 'Singer' }], album: { id: 4, mid: 'album4', title: 'Album' }, file: { size_128mp3: 123, size_flac: 456 } })),
    } } }));
    return res.end(JSON.stringify({ url: 'https://audio.example.test/native-song', quality: body.quality, ekey: 'fixture-ekey' }));
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const base = `http://127.0.0.1:${server.address().port}`;
    const source = fs.readFileSync(path.join(__dirname, '../plugins/qq-k.js'), 'utf8')
      .replace('// {{REQUEST_HANDLER}}', `const UPDATE_URL = '';
async function requestQqCloudSearch(body, sdk) {
  return (await sdk.http.request({url:${JSON.stringify(base + '/search')},method:'POST',body:JSON.stringify(body),responseType:'json'})).body;
}
async function requestMusicUrl(item,quality,sdk) {
  return (await sdk.http.request({url:${JSON.stringify(base + '/media')},method:'POST',body:JSON.stringify({platform:'qq',musicId:item.songmid,quality}),responseType:'json'})).body;
}`)
      .replaceAll('https://u.y.qq.com/cgi-bin/musics.fcg?sign=', base + '/details?sign=');
    const pluginFile = path.join(directory, 'provider.js');
    const requestFile = path.join(directory, 'request.json');
    const resultFile = path.join(directory, 'result.json');
    fs.writeFileSync(pluginFile, source);
    async function call(capability, request) {
      fs.writeFileSync(requestFile, JSON.stringify(request));
      await run(process.env.BAKA_V2_PROBE, [pluginFile, capability, requestFile], {
        env: { ...process.env, BAKA_PROVIDER_RESULT_FILE: resultFile },
      });
      return JSON.parse(fs.readFileSync(resultFile, 'utf8'));
    }
    const page = await call('search', { query: 'fixture', kind: 'music', limit: 20 });
    assert.deepEqual(page.items.map(item => item.id), [2, 1, 3]);
    assert.deepEqual(page.items.map(item => item.title), ['Official 2', 'Official 1', 'Cloud 3']);
    assert.equal(page.nextCursor, null);
    assert.deepEqual(requests[0].body, { keyword: 'fixture', page: 1, limit: 20 });
    assert.deepEqual(requests[1].body.req.param.ids, [2, 1, 3]);
    assert.match(requests[1].sign, /^zzc/);
    const media = await call('media.resolve', { entity: page.items[0], quality: 'flac' });
    assert.equal(media.url, 'https://audio.example.test/native-song');
    assert.equal(media.ekey, 'fixture-ekey');
    assert.deepEqual(requests[2].body, { platform: 'qq', musicId: 'official2', quality: 'flac' });
  } finally {
    await new Promise(resolve => server.close(resolve));
    assert.equal(path.dirname(path.resolve(directory)), path.resolve(os.tmpdir()));
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
