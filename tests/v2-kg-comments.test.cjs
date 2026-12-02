const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const vm = require('node:vm');
const crypto = require('node:crypto');
const http = require('node:http');
const { execFile } = require('node:child_process');
const { promisify } = require('node:util');
const run = promisify(execFile);
const probe = process.env.BAKA_V2_PROBE;
const entity = { id: 'A'.repeat(32) };
const sources = [1, 2].map(version => fs.readFileSync(path.join(__dirname,
  version === 2 ? '../plugins' : '../v1/plugins', 'kg.js'), 'utf8'));
const quiet = { log() {}, error() {}, warn() {}, info() {}, debug() {} };
const row = id => ({ id, content: 'first\\nsecond/nthird', user_name: 'Fixture',
  user_pic: '//fixture.test/avatar.jpg', reply_num: 39, replys: [], like: { likenum: 2 } });

function fixture({ deny = false } = {}) {
  const calls = [];
  function respond(request) {
    const url = new URL(request.url);
    const headers = Object.fromEntries(Object.entries(request.headers || {})
      .map(([key, value]) => [key.toLowerCase(), value]));
    calls.push({ url, headers });
    for (const value of Object.values(headers)) assert.equal(typeof value, 'string');
    if (url.pathname === '/v3/album_audio/audio') {
      assert.equal(request.method, 'POST');
      assert.equal(headers['x-router'], 'kmr.service.kugou.com');
      assert.equal(JSON.parse(request.body).data[0].hash, entity.id);
      return { status: 1, data: [[{ classification: [{ res_id: '456' }] }]] };
    }
    if (url.pathname.startsWith('/mcomment/r/v1/rank/')) {
      assert.equal(headers['x-router'], undefined, 'the gateway path already routes rank requests');
      assert.equal(url.searchParams.get('extdata'), entity.id);
      assert.equal(url.searchParams.get('mixsongid'), '456');
      assert.equal(url.searchParams.get('pagesize'), '20');
      for (const [key, value] of Object.entries({ appid: '1005', clientver: '11409',
        clienttoken: '0', code: 'fc4be23b4e972707f36b8a828a93ba8a', kugouid: '0' })) {
        assert.equal(url.searchParams.get(key), value);
      }
      const query = url.search.slice(1).split('&').filter(value => !value.startsWith('signature='));
      const key = 'OIlwieks28dk2k092lksi2UIkp';
      const expected = crypto.createHash('md5').update(key + query.sort().join('') + key).digest('hex');
      assert.equal(url.searchParams.get('signature'), expected, 'use the real signed query');
      return deny ? 'Access Deny !!!' : { err_code: 0, childrenid: '789', count: 1, list: [row(100)] };
    }
    assert.equal(url.pathname, '/index.php');
    assert.equal(url.searchParams.get('r'), 'commentsv2/getReplyWithLike');
    assert.equal(headers['x-router'], 'comment.service.kugou.com');
    assert.equal(url.searchParams.get('childrenid'), '789');
    assert.equal(url.searchParams.get('mixsongid'), '456');
    assert.equal(url.searchParams.get('tid'), '100');
    const page = Number(url.searchParams.get('p'));
    // The live service can filter one item from the first page without ending the thread.
    return { err_code: 0, comments_num: 39,
      list: Array.from({ length: page === 1 ? 19 : 20 }, (_, index) => row(page * 1000 + index)) };
  }
  return { calls, respond, denyRequests: () => { deny = true; } };
}

function load(version, respond) {
  const module = { exports: {} };
  const axios = async options => ({ status: 200,
    data: respond({ ...options, method: options.method || 'GET', body: JSON.stringify(options.data) }) });
  axios.get = (url, options = {}) => axios({ ...options, url, method: 'GET' });
  axios.post = (url, data, options = {}) => axios({ ...options, url, data, method: 'POST' });
  axios.default = axios;
  const scope = { module, exports: module.exports, UPDATE_URL: '', console: quiet,
    require: name => name === 'axios' ? axios : name === 'buffer' ? { Buffer }
      : name === 'crypto-js' ? { MD5: value => ({ toString: () =>
        crypto.createHash('md5').update(value).digest('hex') }) } : {} };
  vm.runInNewContext(sources[version - 1], scope);
  const sdk = { settings: {}, log: quiet,
    bytes: { encode: value => Buffer.from(value).toString('hex') },
    crypto: { hash: (algorithm, value) => crypto.createHash(algorithm)
      .update(Buffer.from(value, 'hex')).digest('hex') },
    http: { request: async request => {
      const body = respond(request);
      return { status: 200, headers: {}, body: typeof body === 'string' ? body : JSON.stringify(body) };
    } } };
  return request => version === 2
    ? module.exports.handlers.comments.list({ entity, ...request }, sdk)
    : module.exports.getMusicComments(entity, request.page || 1, request);
}

for (const version of [1, 2]) {
  test(`KG V${version}: real metadata and signing route hot/latest roots and multi-page replies`, async () => {
    const { calls, respond } = fixture();
    const list = load(version, respond);
    let root;
    for (const sort of ['hot', 'latest']) {
      const result = await list({ sort, limit: 20 });
      root = (result.items || result.data)[0];
      assert.equal(root.avatar, 'https://fixture.test/avatar.jpg');
      assert.equal(root.comment, 'first\nsecond\nthird');
      assert.equal(calls.at(-2).url.protocol, 'https:', 'song identity lookup must use HTTPS');
      assert.equal(calls.at(-1).url.pathname,
        '/mcomment/r/v1/rank/' + (sort === 'hot' ? 'topliked' : 'newest'));
    }
    const request = { limit: 20, replyContext: root.replyContext };
    const first = await list(request);
    assert.equal((first.items || first.data).length, 19);
    assert.equal(version === 2 ? Boolean(first.nextCursor) : !first.isEnd, true);
    const last = await list({ ...request, page: 2, cursor: first.nextCursor });
    assert.equal((last.items || last.data).length, 20);
    assert.equal(version === 2 ? last.nextCursor === null : last.isEnd, true);
    assert.ok((last.items || last.data).every(item => item.avatar === 'https://fixture.test/avatar.jpg'));
    assert.equal(calls.filter(call => call.url.pathname === '/v3/album_audio/audio').length, 2);
  });

  test(`KG V${version}: HTTP 200 access denial is an error rather than an empty comment page`, async () => {
    const { respond } = fixture({ deny: true });
    await assert.rejects(load(version, respond)({}), /comments request failed/);
  });

  test(`KG V${version}: contradictory empty pages fail while genuine empty comments finish`, async () => {
    for (const thread of [false, true]) for (const total of [0, 39]) {
      const { respond } = fixture();
      const list = load(version, request => {
        const body = respond(request);
        const url = new URL(request.url);
        if (thread ? url.pathname === '/index.php' : url.pathname.startsWith('/mcomment/')) {
          body.list = [];
          body[thread ? 'comments_num' : 'count'] = total;
        }
        return body;
      });
      const root = thread ? await list({}) : null;
      const request = thread ? { replyContext: (root.items || root.data)[0].replyContext } : {};
      if (total) await assert.rejects(list(request), /评论暂时加载失败/);
      else {
        const result = await list(request);
        assert.equal((result.items || result.data).length, 0);
        assert.equal(version === 2 ? result.nextCursor === null : result.isEnd, true);
      }
    }
  });
}

test('KG comments use the actual lean native HTTP SDK for signed roots and reply continuation', {
  skip: !probe,
}, async () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'baka-kg-comments-'));
  const { calls, respond, denyRequests } = fixture();
  const errors = [];
  const server = http.createServer(async (request, response) => {
    try {
      let body = '';
      for await (const chunk of request) body += chunk;
      const result = respond({ url: 'http://localhost' + request.url,
        method: request.method, headers: request.headers, body });
      response.setHeader('Content-Type', typeof result === 'string' ? 'text/plain' : 'application/json');
      response.end(typeof result === 'string' ? result : JSON.stringify(result));
    } catch (error) {
      errors.push(error.message);
      response.statusCode = 500;
      response.end('{}');
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try {
    const file = path.join(directory, 'kg.js');
    const input = path.join(directory, 'request.json');
    const output = path.join(directory, 'result.json');
    fs.writeFileSync(file, sources[1].replace(/https?:\/\/gateway\.kugou\.com/g,
      `http://127.0.0.1:${server.address().port}`));
    async function list(request) {
      fs.writeFileSync(input, JSON.stringify({ entity, limit: 20, ...request }));
      const result = await run(probe, [file, 'comments.list', input], {
        env: { ...process.env, BAKA_PROVIDER_RESULT_FILE: output }, timeout: 20000,
      });
      assert.equal(JSON.parse(result.stdout.trim()).lean, true);
      return JSON.parse(fs.readFileSync(output, 'utf8'));
    }
    for (const sort of ['hot', 'latest']) {
      const root = await list({ sort });
      assert.equal(root.items.length, 1);
      const context = root.items[0].replyContext;
      assert.equal(context.childrenId, '789');
      assert.equal(context.mixsongId, '456');
      const first = await list({ sort, replyContext: context });
      assert.equal(first.items.length, 19);
      assert.ok(first.nextCursor);
      const last = await list({ sort, replyContext: context, cursor: first.nextCursor });
      assert.equal(last.items.length, 20);
      assert.equal(last.nextCursor, null);
      assert.ok(last.items.every(item => item.avatar === 'https://fixture.test/avatar.jpg'));
    }
    assert.deepEqual(errors, []);
    assert.equal(calls.length, 8);
    denyRequests();
    await assert.rejects(list({ sort: 'hot' }), /Command failed/);
    assert.deepEqual(errors, []);
    assert.equal(calls.length, 10);
  } finally {
    await new Promise(resolve => server.close(resolve));
    assert.equal(path.dirname(path.resolve(directory)), path.resolve(os.tmpdir()));
    fs.rmSync(directory, { recursive: true, force: true });
  }
});
