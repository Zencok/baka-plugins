const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const crypto = require('node:crypto');
const source = fs.readFileSync(require('node:path').join(__dirname, '../plugins/v2/kg.js'), 'utf8');
const hash = '1a'.repeat(16), high = '2b'.repeat(16), lossless = '3c'.repeat(16);
const payload = { audioBase64: Buffer.from([0, 255, 128, 0, 17, 32]).toString('base64'), format: 's16le', sampleRate: 8000, channels: 1 };
function fixture(body = {status: 1, error_code: 0, data: []}, status = 200) {
  const scope = { module: {exports: {}}, Date: class extends Date { static now() { return 1806500000123; } } };
  vm.runInNewContext(source, scope);
  const calls = [];
  const sdk = {
    bytes: {encode: (value, encoding = 'utf8') => Buffer.from(value, encoding).toString('hex')},
    crypto: {hash: (algorithm, value) => crypto.createHash(algorithm).update(Buffer.from(value, 'hex')).digest('hex')},
    http: {request: async request => { calls.push(request); return {status, body: typeof body === 'string' ? body : JSON.stringify(body)}; }},
    settings: {}, log: {debug() {}, info() {}, warn() {}, error() {}},
  };
  return { ...scope.module.exports, sdk, calls, identify: value => scope.module.exports.handlers.recognition.identify({payload: value}, sdk) };
}
test('KG recognition signs the exact binary PCM with the original device/query protocol', async () => {
  const f = fixture();
  assert.ok(f.manifest.capabilities.includes('recognition.identify'));
  assert.deepEqual(JSON.parse(JSON.stringify(await f.identify(payload))), {candidates: []});
  const request = f.calls[0], url = new URL(request.url);
  assert.equal(url.origin + url.pathname, 'https://gateway.kugou.com/fingerprint.service/v1/music_trackid_mulit');
  assert.equal(request.method, 'POST');
  assert.equal(request.bodyHex, Buffer.from(payload.audioBase64, 'base64').toString('hex'));
  assert.equal(request.body, undefined);
  assert.equal(request.maxRedirects, 0);
  assert.equal(request.timeoutMs, 25000);
  assert.equal(request.headers['Content-Type'], 'application/octet-stream');
  assert.equal(request.headers.clienttime, '1806500000');
  const signature = url.searchParams.get('signature'); url.searchParams.delete('signature');
  const params = Object.fromEntries(url.searchParams);
  assert.deepEqual(Object.keys(params).sort(), ['appid','area_code','clienttime','clientver','dfid','fpid','include_unpublish','mid','multi_result','useid','uuid']);
  assert.equal(params.mid, crypto.createHash('md5').update('bakamusic-recognize-device-v1').digest('hex'));
  const salt = 'OIlwieks28dk2k092lksi2UIkp';
  const expected = crypto.createHash('md5').update(salt + Object.keys(params).sort().map(key => key + '=' + params[key]).join('')).update(Buffer.from(payload.audioBase64, 'base64')).update(salt).digest('hex');
  assert.equal(signature, expected);
  for (const value of Object.values(request.headers)) assert.equal(typeof value, 'string');
});
test('KG recognition preserves real hashes and IDs, precise duration, distances and candidate order', async () => {
  const f = fixture({data: [
    {hash, hash_320: high, hash_flac: lossless, songname: 'Song', authors: [{author_id: 7, author_name: 'Artist'}], album: [{album_id: 17, albumname: 'Album', sizable_cover: 'http://c1.kgimg.com/{size}/a.jpg'}], album_audio_id: 29, timelength: 900, dist: .25},
    {hash: high, duration: 1234, songname: 'Long', dist: -1},
    {hash: lossless, songname: 'Unknown distance'},
    {hash: '0'.repeat(32)}, {hash: 'invalid'}, null, [],
  ]});
  const result = await f.identify(payload);
  assert.equal(result.candidates.length, 3);
  assert.equal(result.candidates[0].confidence, 1);
  assert.equal(result.candidates[0].duration, 1234);
  const row = result.candidates[1];
  assert.equal(row.duration, .9);
  assert.equal(row.confidence, .75);
  assert.equal(row.id, hash); assert.equal(row['320hash'], high); assert.equal(row.sqhash, lossless);
  assert.equal(row.album_id, 17); assert.equal(row.album_audio_id, 29);
  assert.equal(row.singerList[0].id, 7);
  assert.equal(row.artwork, 'https://imge.kugou.com/400/a.jpg');
  assert.deepEqual(Object.keys(row.qualities), ['128k','320k','flac']);
  assert.equal(row.qualities.flac.hash, lossless);
  assert.equal(row.qualities.flac.size, undefined);
  assert.equal(result.candidates[2].confidence, undefined);
});
test('KG rejects invalid audio before any network request', async () => {
  const f = fixture();
  for (const value of [null, {}, {...payload, format:'wav'}, {...payload, sampleRate:44100}, {...payload, channels:2}, {...payload, audioBase64:''}, {...payload, audioBase64:'A==='}, {...payload, audioBase64:'AA=A'}, {...payload, audioBase64:'AAAA'}, {...payload, audioBase64:'AAAA\nAAA'}, {...payload, audioBase64:'='.repeat(22369628)}])
    await assert.rejects(f.identify(value), /requires|Invalid recognition audio/);
  assert.equal(f.calls.length, 0);
});
test('KG distinguishes service errors and malformed responses from a valid no-match', async () => {
  for (const body of ['Access Deny !!!', {}, {status:0,data:[]}, {error_code:20001,data:[]}])
    await assert.rejects(fixture(body).identify(payload), /recognition response|service rejected/);
  await assert.rejects(fixture({}, 429).identify(payload), error => error.code === 'rate_limited');
  await assert.rejects(fixture({}, 503).identify(payload), /503/);
});

test('KG recognized hash-only quality entries hydrate real sizes through entities.get', async () => {
  const f = fixture();
  const calls = [];
  f.sdk.http.request = async request => {
    const url = new URL(request.url); calls.push(url.pathname);
    assert.equal(request.method, 'POST');
    let body;
    if (url.pathname === '/v3/album_audio/audio') {
      assert.equal(JSON.parse(request.body).data[0].hash, hash);
      body = {status:1, data:[[{songname:'Hydrated',author_name:'Artist',album_info:{album_name:'Album',album_id:17,sizable_cover:'https://cover.test/{size}/a.jpg'},audio_info:{timelength:180000}}]]};
    } else {
      assert.equal(url.pathname, '/goodsmstore/v1/get_res_privilege');
      assert.equal(JSON.parse(request.body).resource[0].hash, hash);
      body = {error_code:0, data:[{hash, relate_goods:[{quality:'128',hash,info:{filesize:4000000}},{quality:'flac',hash:lossless,info:{filesize:30000000}}]}]};
    }
    return {status:200, body:JSON.stringify(body)};
  };
  const details = await f.handlers.entities.get({entity:{id:hash,hash,artwork:'https://cover.test/a.jpg',qualities:{'128k':{hash},flac:{hash:lossless}}}},f.sdk);
  assert.deepEqual(calls.sort(), ['/goodsmstore/v1/get_res_privilege','/v3/album_audio/audio']);
  assert.equal(details.title, 'Hydrated');
  assert.equal(details.qualities.flac.hash, lossless);
  assert.match(details.qualities.flac.size, /MB/);
  assert.equal(details.duration, 180);
});
