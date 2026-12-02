const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const test = require('node:test');
const source = fs.readFileSync(path.join(__dirname, '../plugins/soda.js'), 'utf8');
// Derive the explicitly requested shipped defaults; never repeat credentials in fixtures/output.
const builtin = name => source.match(new RegExp('const ' + name + ' = "([^"\\n]+)";'))[1];
const defaults = { key: builtin('BUILTIN_XHEADERS_KEY'), session: builtin('BUILTIN_PC_SESSIONID') };
const fakeKey = 'xh_fixture_override';
const fakeSession = 'a'.repeat(32);
const plain = value => JSON.parse(JSON.stringify(value));
const reply = body => ({ status: 200, headers: {}, body: JSON.stringify(body) });
function load(constants = {}) {
  const context = vm.createContext({ module: { exports: {} }, URL, ...constants });
  vm.runInContext(source, context, { filename: 'soda.js' });
  return context.module.exports;
}
function sdk(settings = {}, responder) {
  const calls = [];
  const values = new Map();
  const logs = [];
  const host = {
    settings,
    bytes: {
      encode: (value, encoding = 'utf8') => Buffer.from(value, encoding).toString('hex'),
      decode: (value, encoding = 'utf8') => Buffer.from(value, 'hex').toString(encoding),
    },
    crypto: {
      hash: (algorithm, hex) => crypto.createHash(algorithm).update(Buffer.from(hex, 'hex')).digest('hex'),
      randomBytes: size => crypto.randomBytes(size).toString('hex'),
    },
    storage: {
      get: async key => values.get(key) ?? null,
      set: async (key, value) => { values.set(key, value); },
      remove: async key => values.delete(key),
    },
    log: Object.fromEntries(['debug', 'info', 'warn', 'error'].map(level => [level, message => logs.push(message)])),
    http: { request: async request => {
      calls.push(request);
      if (new URL(request.url).pathname === '/api/xheaders/sign') {
        const signed = JSON.parse(request.body);
        const params = signed.options?.common_params ? new URLSearchParams(signed.options.common_params) : new URL(signed.url).searchParams;
        return reply({
          headers: { 'x-ss-stub': 'fixture-stub', 'x-helios': 'fixture-helios', 'x-medusa': 'fixture-medusa',
            ...(signed.instance === 'soda-8478-android' ? {
              'x-argus': 'fixture-argus', 'x-gorgon': 'fixture-gorgon', 'x-ladon': 'fixture-ladon',
              'x-khronos': String(Math.floor(Number(params.get('_rticket')) / 1000)),
            } : {}),
          },
          device: { device_id: params.get('device_id') || '1234567890123456', iid: params.get('iid') || '2345678901234567' },
        });
      }
      return responder(request);
    } },
  };
  return { host, calls, logs };
}
const entity = { id: '123456789', type: 'music' };
function pcResponse({ duration = 180, quality = 'highest', wrapper = true } = {}) {
  const track = {
    id: entity.id, name: 'Fixture song', duration: 180000,
    artists: [{ id: '987', name: 'Fixture artist' }],
    album: { id: '654', name: 'Fixture album' },
    lyric: { content: '[00:01.000]Fixture lyric' },
    player_info: { video_model: JSON.stringify({ video_list: [{
      video_duration: duration, main_url: 'https://media.example/fixture.m4a',
      video_meta: { bitrate: 320000, quality, vtype: 'm4a', codec_type: 'aac' },
    }] }) },
  };
  return wrapper ? { status_info: { status_code: 0 }, media: [{ id: entity.id, entity: { track_wrapper: { track } } }] }
    : { status_code: 0, track, track_player: track.player_info };
}
function mediaFixture(settings = {}, response = pcResponse()) {
  return sdk(settings, request => {
    assert.equal(new URL(request.url).pathname, '/luna/pc/track_v2', 'audio must only request PC track_v2');
    return reply(response);
  });
}
async function resolve(plugin, fixture, quality = '320k') {
  return plugin.handlers.media.resolve({ entity, quality }, fixture.host);
}
function checkCredentials(fixture, key, session) {
  const signs = fixture.calls.filter(call => new URL(call.url).pathname === '/api/xheaders/sign');
  const tracks = fixture.calls.filter(call => new URL(call.url).pathname === '/luna/pc/track_v2');
  assert.ok(signs.length > 0 && tracks.length > 0);
  assert.ok(signs.every(call => call.headers.Authorization === 'Bearer ' + key), 'signer must receive selected credential');
  assert.ok(signs.every(call => !call.headers.Cookie), 'session must not be sent to signer');
  assert.ok(tracks.every(call => call.headers.Cookie === 'sessionid=' + session), 'PC request must receive selected session');
  assert.ok(tracks.every(call => !call.headers.Authorization), 'signer key must not be sent to PC API');
  for (const value of [defaults.key, defaults.session, key, session]) {
    assert.ok(fixture.logs.every(log => !String(log).includes(value)), 'logs must not contain credentials');
  }
}

test('public manifest loads raw and retains independent video/catalog capabilities', () => {
  const plugin = load();
  assert.equal(plugin.manifest.id, 'cc.baka.soda');
  assert.equal(plugin.manifest.sourceId, 'soda.v1');
  assert.equal(plugin.manifest.version, '1.1.1');
  assert.equal(plugin.manifest.author, 'BakaMusic');
  assert.equal(plugin.manifest.srcUrl, '');
  assert.equal(load({ UPDATE_URL: 'https://plugins.example/soda.js' }).manifest.srcUrl, 'https://plugins.example/soda.js');
  for (const capability of ['search', 'collections.members', 'comments.list', 'lyrics.get', 'media.video']) {
    assert.ok(plugin.manifest.capabilities.includes(capability));
  }
  assert.deepEqual(plain(plugin.manifest.userVariables.map(x => x.key)), ['key', 'sessionid', 'xheadersDomain']);
  assert.ok(!source.includes('lyra.mesh'));
  assert.ok(!source.includes('fetchAndroidMediaV2'));
  assert.ok(!source.includes('getQishuiSource'));
  assert.ok(!source.includes('fetchSeoTrackDataByVid'));
});

test('builtins produce exact signed PC request and return actual quality', async () => {
  const fixture = mediaFixture();
  const result = await resolve(load(), fixture, 'hires');
  assert.equal(result.url, 'https://media.example/fixture.m4a');
  assert.equal(result.quality, '320k');
  checkCredentials(fixture, defaults.key, defaults.session);
  assert.equal(fixture.calls.length, 2);
  const [sign, track] = fixture.calls;
  assert.equal(sign.url, 'https://mc.vsaa.cn/api/xheaders/sign');
  assert.equal(sign.method, 'POST');
  const payload = JSON.parse(sign.body);
  assert.equal(payload.instance, 'soda-386088-pc');
  assert.equal(payload.url, track.url);
  assert.ok(Number.isInteger(payload.options.khronos));
  const signedBody = Buffer.from(payload.body_b64, 'base64');
  assert.equal(signedBody.toString('hex'), track.bodyHex);
  assert.equal(signedBody.toString(), JSON.stringify({ track_id: entity.id, media_type: 'track', queue_type: 'daily_mix', scene_name: 'track_reco' }));
  assert.equal(track.method, 'POST');
  const url = new URL(track.url);
  assert.equal(url.origin, 'https://api.qishui.com');
  assert.equal(url.searchParams.get('aid'), '386088');
  assert.equal(url.searchParams.get('app_name'), 'luna_pc');
  assert.equal(url.searchParams.get('device_platform'), 'windows');
  assert.equal(url.searchParams.get('device_id'), '2081836196178571');
  assert.equal(url.searchParams.get('iid'), '2081836196182667');
  assert.equal(track.headers['User-Agent'], 'LunaPC/3.8.0(467160162)');
  assert.equal(track.headers['Content-Type'], 'application/json; charset=utf-8');
  assert.equal(track.headers['x-khronos'], String(payload.options.khronos));
  assert.equal(track.headers['X-Helios'], 'fixture-helios');
  assert.equal(track.headers['X-Medusa'], 'fixture-medusa');
  assert.equal(track.headers['X-SS-STUB'], 'fixture-stub');
});

test('client canonical credentials override deployment and compatibility aliases', async () => {
  const plugin = load({ SODA_DEFAULT_KEY: 'xh_deployment', SODA_DEFAULT_SESSIONID: 'b'.repeat(32) });
  const fixture = mediaFixture({ userVariables: {
    key: fakeKey, sessionid: 'other=ignored; sessionid=' + fakeSession + '; path=/',
    xheadersKey: 'xh_alias', pcSessionid: 'c'.repeat(32), source: 'android',
  } });
  await resolve(plugin, fixture);
  checkCredentials(fixture, fakeKey, fakeSession);
});

test('compatibility aliases and deployment defaults remain supported', async () => {
  const aliases = mediaFixture({ xheadersKey: fakeKey, pcSessionid: fakeSession });
  await resolve(load(), aliases);
  checkCredentials(aliases, fakeKey, fakeSession);
  const deployed = mediaFixture();
  await resolve(load({ SODA_DEFAULT_KEY: fakeKey, SODA_DEFAULT_SESSIONID: fakeSession }), deployed);
  checkCredentials(deployed, fakeKey, fakeSession);
});

for (const userVariables of [{ key: 'invalid' }, { key: 42 }, { key: '   ' }, { sessionid: 'invalid' }, { sessionid: 'sessionid=bad;' }, { sessionid: 42 }, { pcSessionid: 'bad' }]) {
  test('explicit invalid credential is rejected before transport: ' + Object.keys(userVariables)[0] + ' ' + typeof Object.values(userVariables)[0], async () => {
    const fixture = mediaFixture({ userVariables });
    await assert.rejects(resolve(load(), fixture), /Audio source unavailable/);
    assert.equal(fixture.calls.length, 0);
  });
}
for (const [name, response] of [
  ['30 second preview', pcResponse({ duration: 30 })],
  ['60 second preview', pcResponse({ duration: 60 })],
  ['business error', { ...pcResponse(), status_info: { status_code: 403 } }],
  ['missing player', { status_code: 0, track: { id: entity.id } }],
  ['malformed response', 'not JSON'],
]) {
  test(name + ' fails without Android, SEO, vid, or video audio fallback', async () => {
    const fixture = mediaFixture({}, response);
    await assert.rejects(resolve(load(), fixture), /Audio source unavailable/);
    assert.equal(fixture.calls.length, 2, 'one signer and one PC track request only');
  });
}

test('PC HTTP failure never falls back to a non-PC audio path', async () => {
  const fixture = sdk({}, request => {
    assert.equal(new URL(request.url).pathname, '/luna/pc/track_v2');
    return { status: 403, headers: {}, body: '' };
  });
  await assert.rejects(resolve(load(), fixture), /Audio source unavailable/);
  assert.equal(fixture.calls.length, 2);
});

test('metadata and lyrics still hydrate through exported handlers', async () => {
  const fixture = mediaFixture({}, pcResponse({ wrapper: false }));
  const plugin = load();
  const result = await plugin.handlers.entities.get({ entity }, fixture.host);
  assert.equal(result.id, entity.id);
  assert.equal(result.title, 'Fixture song');
  assert.equal(result.artist, 'Fixture artist');
  assert.equal(result.platform, 'cc.baka.soda');
  assert.equal(result.duration, 180);
  const lyric = await plugin.handlers.lyrics.get({ entity }, fixture.host);
  assert.equal(lyric.rawLrc, '[00:01.000]Fixture lyric');
});

test('exported search preserves native signing, mapping and terminal cursor', async () => {
  const fixture = sdk({}, request => {
    const url = new URL(request.url);
    assert.equal(url.pathname, '/luna/pc/search/track');
    assert.equal(url.searchParams.get('q'), 'fixture search');
    assert.equal(url.searchParams.get('count'), '20');
    assert.equal(request.headers['X-Helios'], 'fixture-helios');
    return reply({ result_groups: [{ data: [{ entity: { track: {
      id: entity.id, name: 'Fixture search', duration: 180000, artists: [],
    } } }], has_more: false }] });
  });
  const result = await load().handlers.search({ query: 'fixture search', kind: 'music', limit: 20 }, fixture.host);
  assert.equal(result.items.length, 1);
  assert.equal(result.items[0].id, entity.id);
  assert.equal(result.items[0].title, 'Fixture search');
  assert.equal(result.nextCursor, null);
  assert.equal(JSON.parse(fixture.calls[0].body).body_b64, '');
});


test('comments retain Android signing without using PC audio or sharing PC session', async () => {
  const fixture = sdk({}, request => {
    const url = new URL(request.url);
    assert.equal(url.pathname, '/luna/comments');
    assert.equal(url.searchParams.get('group_id'), entity.id);
    assert.equal(request.method, 'GET');
    assert.equal(request.headers.Cookie, undefined);
    assert.equal(request.headers['X-Argus'], 'fixture-argus');
    assert.ok(request.headers['x-common-params-v2']);
    return reply({ status_info: { status_code: 0 }, comments: [{
      id: 'root', content: 'Fixture comment', count_reply: 1,
      time_created: 1700000000, user: { nickname: 'Fixture user' },
    }], cursor: 'end', has_more: false, count: 1 });
  });
  const result = await load().handlers.comments.list({ entity, limit: 20 }, fixture.host);
  assert.equal(result.items.length, 1);
  assert.equal(result.items[0].id, 'root');
  assert.equal(result.items[0].replyContext.provider, 'cc.baka.soda');
  assert.equal(result.nextCursor, null);
  assert.ok(fixture.calls.filter(call => call.url.includes('/api/xheaders/sign')).every(call => JSON.parse(call.body).instance === 'soda-8478-android'));
});

test('playlist share text resolves its final redirect kind through native HTTP adapter', async () => {
  const input = '歌单｜术曲(老术曲新术曲都有) https://qishui.douyin.com/s/i4RteHL9/ @汽水音乐';
  const fixture = sdk({ key: fakeKey, sessionid: fakeSession }, request => {
    assert.equal(request.url, 'https://qishui.douyin.com/s/i4RteHL9/');
    assert.equal(request.maxRedirects, 0);
    assert.equal(request.responseType, 'text');
    assert.equal(request.method, 'GET');
    assert.deepEqual(Object.keys(request.headers).sort(), ['Accept', 'User-Agent']);
    return { status: 302, headers: { location: 'https://music.douyin.com/qishui/share/playlist?playlist_id=7651114759458471962&sec_sharer_id=fixture' }, body: '<a>Found</a>' };
  });
  const result = await load().handlers.links.resolve({ url: input }, fixture.host);
  assert.deepEqual(plain(result), { id: '7651114759458471962', type: 'sheet' });
  assert.equal(fixture.calls.length, 1);
});

test('share redirects handle relative locations and final track/video kinds', async () => {
  for (const [target, expected] of [
    ['/qishui/share/playlist?playlist_id=111', { id: '111', type: 'sheet' }],
    ['/qishui/share/track?track_id=222', { id: '222', type: 'music' }],
    ['//music.douyin.com/qishui/share/ugc_video?ugc_video_id=333', { id: '333', type: 'music', is_video: true }],
  ]) {
    const fixture = sdk({}, request => ({ status: 302, headers: { Location: fixture.calls.length === 1 ? '../next/' : target }, body: '' }));
    const result = await load().handlers.links.resolve({ url: 'https://qishui.douyin.com/s/start/' }, fixture.host);
    assert.deepEqual(plain(result), expected);
    assert.equal(fixture.calls[1].url, 'https://qishui.douyin.com/s/next/');
    assert.equal(fixture.calls.length, 2);
  }
});

test('share redirect traversal stops on cycles, unsupported destinations, missing locations and hop limit', async () => {
  for (const location of [
    '/s/start/', 'https://evil.example/qishui/share/playlist?playlist_id=111',
    'https://qishui.douyin.com.evil.example/s/next/',
    'https://user:pass@music.douyin.com/qishui/share/playlist?playlist_id=111',
    'http://music.douyin.com/qishui/share/playlist?playlist_id=111',
    'https://music.douyin.com:444/qishui/share/playlist?playlist_id=111', undefined,
  ]) {
    const fixture = sdk({}, () => ({ status: 302, headers: { location }, body: '' }));
    assert.equal(await load().handlers.links.resolve({ url: 'https://qishui.douyin.com/s/start/' }, fixture.host), null);
    assert.equal(fixture.calls.length, 1);
  }
  const fixture = sdk({}, () => ({ status: 302, headers: { location: '/s/hop' + fixture.calls.length + '/' }, body: '' }));
  assert.equal(await load().handlers.links.resolve({ url: 'https://qishui.douyin.com/s/start/' }, fixture.host), null);
  assert.equal(fixture.calls.length, 5);
});

test('share link failures remain visible and numeric/direct links retain their type', async () => {
  for (const status of [403, 500]) {
    const fixture = sdk({}, () => ({ status, headers: {}, body: 'error' }));
    await assert.rejects(load().handlers.links.resolve({ url: 'https://qishui.douyin.com/s/start/' }, fixture.host), /Source HTTP request failed/);
  }
  const fixture = sdk({}, () => { throw new Error('must not fetch direct IDs'); });
  for (const [url, expected] of [
    ['123', { id: '123', type: 'sheet' }],
    ['https://music.douyin.com/qishui/share/playlist?playlist_id=111', { id: '111', type: 'sheet' }],
    ['https://music.douyin.com/qishui/share/track?track_id=222', { id: '222', type: 'music' }],
  ]) assert.deepEqual(plain(await load().handlers.links.resolve({ url }, fixture.host)), expected);
  assert.equal(await load().handlers.links.resolve({ url: 'https://evil.example/?playlist_id=111' }, fixture.host), null);
});

test('share resolver preserves transport errors and treats nonredirect pages as unresolved', async () => {
  const failed = sdk({}, () => { throw new Error('fixture offline'); });
  await assert.rejects(load().handlers.links.resolve({ url: 'https://qishui.douyin.com/s/start/' }, failed.host), /fixture offline/);
  for (const status of [200, 204, 304]) {
    const fixture = sdk({}, () => ({ status, headers: { location: '/qishui/share/playlist?playlist_id=111' }, body: '' }));
    assert.equal(await load().handlers.links.resolve({ url: 'https://qishui.douyin.com/s/start/' }, fixture.host), null);
    assert.equal(fixture.calls.length, 1);
  }
});


test('share URL extraction keeps userinfo intact for rejection and accepts caption punctuation', async () => {
  const fixture = sdk({}, () => { throw new Error('unsafe URL must not be fetched'); });
  assert.equal(await load().handlers.links.resolve({ url: 'https://qishui.douyin.com@evil.example/s/start/' }, fixture.host), null);
  assert.equal(fixture.calls.length, 0);
  const share = sdk({}, () => ({ status: 302, headers: { location: 'https://music.douyin.com/qishui/share/playlist?playlist_id=111' }, body: '' }));
  assert.deepEqual(plain(await load().handlers.links.resolve({ url: '分享：https://qishui.douyin.com/s/start/。 @汽水音乐' }, share.host)), { id: '111', type: 'sheet' });
  assert.equal(share.calls[0].url, 'https://qishui.douyin.com/s/start/');
});


test('share kind and video flags use route and parameter names, not query values', async () => {
  const fixture = sdk({}, () => { throw new Error('direct links must not fetch'); });
  for (const [url, expected] of [
    ['https://music.douyin.com/qishui/share/playlist?playlist_id=456&ref=ugc_video', { id: '456', type: 'sheet' }],
    ['https://music.douyin.com/qishui/share/track?track_id=123&ref=playlist', { id: '123', type: 'music' }],
    ['https://music.douyin.com/qishui/share/ugc_video?ugc_video_id=789', { id: '789', type: 'music', is_video: true }],
  ]) assert.deepEqual(plain(await load().handlers.links.resolve({ url }, fixture.host)), expected);
  assert.equal(fixture.calls.length, 0);
});

for (const inputKind of ['numeric ID', 'song share caption']) {
  test(`through-ID ${inputKind} hydrates song metadata and prepares/resolves PC audio`, async () => {
    const songId = '7212881424938960908';
    const caption = '《すずめ feat.十明》@汽水音乐 https://qishui.douyin.com/s/i4Rt66s2/';
    const response = pcResponse({ wrapper: false });
    response.track.id = songId;
    response.track.name = 'すずめ feat.十明';
    const fixture = sdk({}, request => {
      if (request.url === 'https://qishui.douyin.com/s/i4Rt66s2/') {
        assert.deepEqual(Object.keys(request.headers).sort(), ['Accept', 'User-Agent']);
        assert.equal(request.maxRedirects, 0);
        return { status: 302, headers: { location: `https://music.douyin.com/qishui/share/track?track_id=${songId}` }, body: '' };
      }
      assert.equal(new URL(request.url).pathname, '/luna/pc/track_v2');
      assert.equal(JSON.parse(Buffer.from(request.bodyHex, 'hex').toString('utf8')).track_id, songId);
      return reply(response);
    });
    const plugin = load();
    // Match the client's through-ID path: entities.get receives a music entity directly.
    const music = await plugin.handlers.entities.get({ entity: { id: inputKind === 'numeric ID' ? songId : caption, type: 'music' } }, fixture.host);
    assert.equal(music.id, songId);
    assert.equal(music.type, 'music');
    assert.equal(music.title, 'すずめ feat.十明');
    assert.equal(music.artist, 'Fixture artist');
    assert.equal(music.platform, 'cc.baka.soda');
    // Metadata merging preserves the user's original identity in the real client.
    const playable = { ...music, id: inputKind === 'numeric ID' ? songId : caption };
    const prepared = await plugin.handlers.media.prepare({ entity: playable, quality: '320k' }, fixture.host);
    assert.equal(prepared.id, playable.id);
    assert.equal(prepared.raw.id, playable.id);
    assert.equal(prepared.quality, '320k');
    const media = await plugin.handlers.media.resolve({ entity: playable, quality: prepared.quality, prepared }, fixture.host);
    assert.equal(media.url, 'https://media.example/fixture.m4a');
    assert.equal(media.quality, '320k');
    const idOnlyMedia = await plugin.handlers.media.resolve({ entity: { id: songId, type: 'music' }, quality: '320k' }, fixture.host);
    assert.equal(idOnlyMedia.url, media.url);
    assert.equal(fixture.calls.filter(call => call.url === 'https://qishui.douyin.com/s/i4Rt66s2/').length, inputKind === 'numeric ID' ? 0 : 2);
  });
}

test('exact song share caption resolves as music and explicit numeric song kind keeps playlist default', async () => {
  const fixture = sdk({}, () => ({ status: 302, headers: { location: 'https://music.douyin.com/qishui/share/track?track_id=7212881424938960908' }, body: '' }));
  const plugin = load();
  assert.deepEqual(plain(await plugin.handlers.links.resolve({ url: '《すずめ feat.十明》@汽水音乐 https://qishui.douyin.com/s/i4Rt66s2/' }, fixture.host)), { id: '7212881424938960908', type: 'music' });
  assert.deepEqual(plain(await plugin.handlers.links.resolve({ url: '7212881424938960908', kind: 'music' }, fixture.host)), { id: '7212881424938960908', type: 'music' });
  assert.deepEqual(plain(await plugin.handlers.links.resolve({ url: '7212881424938960908' }, fixture.host)), { id: '7212881424938960908', type: 'sheet' });
});


test('through-ID audio rejects playlist/video share identities before sending a track request', async () => {
  for (const target of [
    'https://music.douyin.com/qishui/share/playlist?playlist_id=123',
    'https://music.douyin.com/qishui/share/ugc_video?ugc_video_id=123',
  ]) {
    const fixture = sdk({}, () => ({ status: 302, headers: { location: target }, body: '' }));
    await assert.rejects(load().handlers.media.resolve({ entity: { id: 'https://qishui.douyin.com/s/shared/', type: 'music' }, quality: '320k' }, fixture.host), /Audio source unavailable/);
    assert.equal(fixture.calls.length, 1);
    assert.equal(fixture.calls[0].url, 'https://qishui.douyin.com/s/shared/');
  }
});
