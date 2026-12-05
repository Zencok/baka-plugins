const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const vm = require('node:vm');

// Extract unchanged declarations from both distributed formats; exercise search
// together with its actual mapper and count validator, without network fixtures.
function load(format, id, names, mocks = {}) {
  const file = path.join(__dirname, format === 'v2' ? '../plugins' : '../plugins/v1', id + '.js');
  const source = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n');
  new vm.Script(source, { filename: file });
  const context = vm.createContext({
    sdk: { text: { decodeHtml: x => x } },
    pageSize: 20, searchRows: 20, he: { decode: x => x },
    dayjs: { unix: n => ({ format: () => new Date(n * 1000).toISOString().slice(0, 10) }) },
    formatImgUrl: x => x, formatSingerName: () => '',
    ...mocks,
  });
  for (const name of ['playlistSheetItem', ...names]) {
    const match = new RegExp(`^( *)(?:async )?function ${name}\\(`, 'm').exec(source);
    assert.ok(match, `${file}: missing ${name}`);
    const end = source.indexOf('\n' + match[1] + '}', match.index);
    vm.runInContext(source.slice(match.index, end + match[1].length + 2), context);
  }
  return context;
}

for (const format of ['', 'v2']) {
  for (const [id, countKey, dateKey] of [['kw', 'musiccnt', 'pub'], ['qq', format === 'v2' ? 'songnum' : 'song_count', format === 'v2' ? 'publish_date' : 'publicTime'], ['wy', 'size', 'publishTime']]) {
    test(`${format || 'v1'}/${id}: album search keeps authoritative totals and dates`, async () => {
      for (const count of [12, '12', 0, '0', undefined, null, '', -1, 1.5, 'bad', false]) {
        const row = { id: 1, albumid: 1, albumID: 1, name: 'Album', albumName: 'Album', artist: { name: 'Singer' }, pic: '', img: 'cover', [countKey]: count, [dateKey]: id === 'wy' ? Date.UTC(2005, 10, 1) : '2005-11-01' };
        const response = { result: { albumCount: 100, albums: [row] } };
        const context = load(format, id, ['formatAlbumItem', 'searchAlbum'], {
          artworkShort2Long: x => x,
          legacySearchText: x => x || '',
          getQqCoverUrl: () => 'https://image.test/album',
          enrichSearchAlbumCounts: async albums => albums,
          searchLegacy: async () => ({ isEnd: false, data: [row] }),
          searchBase: async () => id === 'wy' ? response : { isEnd: false, data: [row] },
          axios_1: { default: async () => ({ data: { PN: 0, RN: 20, TOTAL: 100, albumlist: [row] } }) },
          http: async () => ({ data: { PN: 0, RN: 20, TOTAL: 100, albumlist: [row] } }),
        });
        const result = await context.searchAlbum('Album', 1);
        assert.equal(result.isEnd, false);
        const expected = [12, '12', 0, '0'].includes(count) ? Number(count) : undefined;
        assert.equal(result.data[0].worksNum, expected, `${id}: ${String(count)}`);
        assert.equal(result.data[0].date, '2005-11-01');
      }
    });
  }
  test(`${format || 'v1'}/wy: missing or invalid dates cannot abort an album page`, () => {
    const context = load(format, 'wy', ['formatAlbumItem']);
    for (const publishTime of [undefined, null, NaN, Infinity, 1e99, '', 'bad']) {
      const album = context.formatAlbumItem({ id: 1, artist: { name: 'Singer' }, size: 12, publishTime });
      assert.equal(album.date, undefined);
      assert.equal(album.worksNum, 12);
    }
  });
  test(`${format || 'v1'}/mg: missing counts remain unknown and explicit zero wins`, async () => {
    for (const [counts, expected] of [[{}, undefined], [{ songNum: 0, songCount: 10 }, 0], [{ songNum: '', songCount: '12' }, 12], [{ fullSongTotal: '13' }, 13]]) {
      const context = load(format, 'mg', ['searchAlbum'], {
        searchAlbumV3: async () => ({ code: '000000', albumResultData: { totalCount: 999, result: [{ id: 'a', name: 'Album', publishDate: '2022-07-15', ...counts }] } }),
      });
      const result = await context.searchAlbum('Album', 1);
      assert.equal(result.data[0].worksNum, expected);
      assert.equal(result.data[0].date, '2022-07-15');
    }
  });
}
