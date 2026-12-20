const test = require('node:test');
const assert = require('node:assert/strict');
const crypto = require('node:crypto');
const vm = require('node:vm');
const v2 = require('../functions/v2-plugin');

for (const source of ['ikun', 'linglan']) {
  test(source + ' AM resolves public playlists and preserves the link region across pages', async () => {
    const result = await v2.handler({ httpMethod: 'GET', queryStringParameters: { plugin: 'am', source, key: 'fixture' } });
    const context = { module: {}, URL, URLSearchParams };
    vm.runInNewContext(result.body, context);
    const { manifest, handlers } = context.module.exports;
    assert.ok(manifest.capabilities.includes('links.resolve'));
    const id = 'pl.u-BNA6Yl3Fe4dq1jo';
    const base = '/v1/catalog/cn/playlists/' + id;
    const paths = [];
    const sdk = {
      settings: { storefront: 'hk' },
      bytes: { encode: s => Buffer.from(s) },
      crypto: { hash: (alg, b) => crypto.createHash(alg).update(b).digest('hex') },
      http: { async request({ url }) {
        const { pathname, searchParams } = new URL(url);
        paths.push(pathname);
        if (pathname === '/cn/browse') return { status: 200, body: '<script src="/assets/index-test.js">' };
        if (pathname === '/assets/index-test.js') return { status: 200, body: 'eyJa.eyJb.xxx' };
        if (pathname === base) return { status: 200, body: { data: [{ id, attributes: { name: '歌单', trackCount: 2 } }] } };
        assert.equal(pathname, base + '/tracks');
        const offset = Number(searchParams.get('offset'));
        return { status: 200, body: {
          data: [{ id: String(offset + 1), attributes: { name: 'Song', audioTraits: ['lossless'] } }],
          next: offset ? null : base + '/tracks?offset=1',
        } };
      } },
    };
    const resolve = url => handlers.links.resolve({ url }, sdk);
    for (const url of ['https://music.apple.com/library/playlist/p.xx', 'https://music.apple.com/cn/album/name/123',
      'https://music.apple.com.evil.test/cn/playlist/pl.test', 'https://evil.test/?https://music.apple.com/cn/playlist/pl.test',
      'https://music.apple.com/cn/playlist/pl.test%2Ftracks']) {
      await assert.rejects(resolve(url), /公开歌单/);
    }
    assert.equal(paths.length, 0);
    const entity = await resolve('https://music.apple.com/cn/playlist/%E6%88%91%E7%9A%84%E6%AD%8C%E5%8D%95/' + id + '?ls');
    assert.equal(entity.id, id);
    const members = (entity, cursor) => handlers.collections.members({ entity, kind: 'music', limit: 100, cursor }, sdk);
    const first = await members(entity);
    assert.equal(first.entity.title, '歌单');
    assert.equal(first.items[0].id, '1');
    assert.ok(first.nextCursor);
    await assert.rejects(members(await resolve('https://music.apple.com/us/playlist/' + id), first.nextCursor), /cursor/);
    const last = await members(entity, first.nextCursor);
    assert.equal(last.items[0].id, '2');
    assert.equal(last.nextCursor, null);
    assert.equal((await resolve('https://music.apple.com/playlist/name/pl.ab123/?l=en#x')).id, 'pl.ab123');
    assert.equal((await resolve('pl.ab123')).id, 'pl.ab123');
  });
}
