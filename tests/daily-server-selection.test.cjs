const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

const v1Default = 'https://ms.xianyumusic.cn';
const v2Default = 'https://mc.vsaa.cn';
const origins = [v1Default, v2Default, 'https://qm.xww.ccwu.cc'];
const extraOrigin = 'https://qz.xisb.cn';

// Execute the distributed files with offline transports, including the public
// V2 handler adapter. No copied URL resolver or live service is used here.
function load(format, id, variables) {
  const calls = [];
  const request = async value => {
    calls.push(value);
    throw new Error('offline daily request');
  };
  const axios = request;
  axios.default = axios;
  axios.get = (url, options = {}) => request({ ...options, url });
  const sandbox = {
    module: { exports: {} }, exports: {}, Buffer, URL,
    console: { log() {}, error() {}, warn() {} },
    // Subscription delivery hosts must never override the chosen daily server.
    UPDATE_URL: 'https://delivery.example.test/api/plugins/source/' + id + '.js',
    env: { getUserVariables: () => variables },
    require: name => name === 'axios' ? axios
      : name === 'buffer' ? { Buffer }
      : name === 'he' ? { decode: value => value } : {},
  };
  const file = path.join(__dirname, '..', format === 'v2' ? 'plugins' : 'plugins/v1', id + '.js');
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
  const plugin = sandbox.module.exports;
  const sdk = {
    settings: variables,
    bytes: { encode: value => Buffer.from(value).toString('hex') },
    crypto: {
      hash: (algorithm, hex) => crypto.createHash(algorithm)
        .update(Buffer.from(hex, 'hex')).digest('hex'),
    },
    log: { debug() {}, info() {}, warn() {}, error() {} },
    http: { request },
  };
  return {
    calls,
    manifest: format ? plugin.manifest : plugin,
    daily: () => format ? plugin.handlers.discovery.daily({}, sdk)
      : plugin.getDailyRecommendations(),
    playlists: () => plugin.handlers.library.playlists({ cursor: null, limit: 30 }, sdk),
  };
}

for (const format of ['', 'v2']) {
  const defaultOrigin = format ? v2Default : v1Default;
  const allowed = format ? [...origins, extraOrigin] : origins;
  const providers = ['qq', 'wy', 'kg', 'kw'];
  if (format) providers.push('qq-k');
  for (const provider of providers) {
    const id = provider === 'qq-k' ? 'qq' : provider;
    const label = `${format || 'v1'}/${provider}`;
    const token = id === 'qq' ? 'daily_test_user' : id + '_' + 'a'.repeat(48);
    const configurations = [
      [undefined, defaultOrigin],
      ...allowed.flatMap(origin => {
        const host = new URL(origin).hostname;
        return [[host, origin], [host + '/', origin], ['  ' + host.toUpperCase() + '  ', origin],
          [origin, origin], [origin + '/', origin]];
      }),
      ...[
        '', 'https://attacker.example', 'http://ms.xianyumusic.cn',
        'attacker.example', 'ms.xianyumusic.cn.attacker.example',
        'ms.xianyumusic.cn@attacker.example', 'ms.xianyumusic.cn:8443',
        'ms.xianyumusic.cn/private', 'ms.xianyumusic.cn?next=evil',
        'https://ms.xianyumusic.cn.attacker.example',
        'https://ms.xianyumusic.cn@attacker.example',
        'https://ms.xianyumusic.cn/private', 'https://ms.xianyumusic.cn?next=evil',
        'https://ms.xianyumusic.cn#evil', 'https://ms.xianyumusic.cn:8443',
        'https://qz.xisb.cn/other', 'https://qz.xisb.cn.attacker.example',
        42, {},
      ].map(value => [value, defaultOrigin]),
    ];

    test(`${label}: exposes the daily server setting`, () => {
      const { manifest } = load(format, provider, {});
      assert.equal(manifest.userVariables.filter(value => value.key === 'daily_server').length, 1);
    });

    test(`${label}: unconfigured daily connection follows the selected server`, async () => {
      for (const [daily_server, expected] of configurations) {
        const { daily, calls } = load(format, provider, { daily_server });
        const result = await daily();
        assert.equal(result.state, 'unconfigured');
        const connect = new URL(result.connectUrl);
        assert.equal(connect.origin, expected, JSON.stringify(daily_server));
        assert.equal(connect.pathname, '/connect');
        if (id !== 'qq') assert.equal(connect.searchParams.get('platform'), id);
        assert.equal(calls.length, 0);
      }
    });

    if (format) {
      test(`${label}: account playlists and connection links use the selected daily server`, async () => {
        for (const [daily_server, expected] of configurations) {
          const empty = load(format, provider, { daily_server });
          const page = await empty.playlists();
          assert.equal(page.state, 'unconfigured');
          assert.equal(page.connectUrl, expected + '/connect');
          assert.equal(empty.calls.length, 0);

          const connected = load(format, provider, { daily_server, [id + '_user_id']: token });
          await assert.rejects(connected.playlists(), /offline daily request/);
          assert.equal(connected.calls.length, 1);
          assert.equal(new URL(connected.calls[0].url).origin, expected);
          assert.equal(connected.calls[0].headers['X-User-Id'], token);
        }
      });
    }

    test(`${label}: configured daily requests only send credentials to an allowed server`, async () => {
      for (const [daily_server, expected] of configurations) {
        const { daily, calls } = load(format, provider, { daily_server, [id + '_user_id']: token });
        const result = await daily();
        assert.notEqual(result.state, 'ready');
        assert.equal(calls.length, 1, JSON.stringify(daily_server));
        assert.equal(calls[0].url, expected + `/api/${id}/recommendations/daily`);
        assert.equal(calls[0].headers['X-User-Id'], token);
        assert.equal(new URL(result.connectUrl).origin, expected);
      }
    });
  }
}
