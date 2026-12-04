const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function load(version, payload) {
  let source = fs.readFileSync(path.join(__dirname, version === 2 ? '../plugins' : '../plugins/v1', 'wy.js'), 'utf8');
  const exports = 'globalThis.qualityVectors = { formatMusicItem, extractWyQualityInfo, getMusicQualityInfo };';
  if (version === 2) source = source.replace(/return \{\s*search,/, exports + '\nreturn { search,');
  else source += '\n' + exports;
  const calls = [];
  const respond = async request => {
    calls.push(request);
    assert.equal(new URL(request.url).pathname, '/api/song/music/detail/get');
    return { code: 200, data: payload };
  };
  const sdk = { log: { error() {} }, http: { request: async request => ({ status: 200, body: await respond(request) }) } };
  const scope = { module: { exports: {} }, exports: {}, UPDATE_URL: '', console: { error() {} },
    require(name) {
      return name === 'axios' ? { default: { get: async url => ({ status: 200, data: await respond({ url }) }) } } : {};
    } };
  vm.createContext(scope);
  vm.runInContext(source, scope);
  if (version === 2) {
    scope.sdk = sdk;
    vm.runInContext('operations(sdk);', scope);
  }
  return { ...scope.qualityVectors, calls };
}

for (const [name, metadata, expected] of [
  ['dolby', { db: { size: 4096, br: 768000 } }, ['dolby']],
  ['vivid', { vi: { size: 8192, br: 2304000 } }, ['atmos_pro']],
  ['both extended tiers', { db: { size: 4096 }, vi: { size: '8192' } }, ['atmos_pro', 'dolby']],
  ['missing extended tiers', {}, []],
  ['missing sizes', { db: {}, vi: { br: 2304000 } }, []],
  ['null metadata', { db: null, vi: null }, []],
  ...[0, '0', -1, '-1', null, undefined, '', ' ', 'invalid', NaN, Infinity, 'Infinity', true, [4096], {}]
    .map((size, index) => [`invalid size ${index}`, { db: { size }, vi: { size } }, []]),
]) {
  test(`WY V2: ${name} requires authoritative positive finite sizes in list, batch and detail`, async () => {
    const f = load(2, metadata);
    const list = f.formatMusicItem({ id: 123, name: 'Fixture', ar: [], al: {}, ...metadata }).qualities;
    const batch = f.extractWyQualityInfo(metadata);
    const detail = await f.getMusicQualityInfo(123);
    for (const [name, qualities] of [['list', list], ['batch', batch], ['detail', detail]]) {
      assert.deepEqual(Object.keys(qualities).filter(key => ['atmos_pro', 'dolby'].includes(key)).sort(), expected, name);
      for (const key of expected) {
        const audio = metadata[key === 'dolby' ? 'db' : 'vi'];
        assert.equal(qualities[key].bitrate, audio.br || 1411000, `${name} ${key} bitrate`);
        assert.equal(qualities[key].size, name === 'list' ? audio.size : `${(Number(audio.size) / 1024).toFixed(2)}KB`, `${name} ${key} size`);
      }
    }
    assert.equal(f.calls.length, 1);
  });
}

test('WY V2: extended metadata remains distinct from both atmospheric tiers', async () => {
  const metadata = { db: { size: 4096 }, vi: { size: 8192 }, je: { size: 16384 }, sk: { size: 32768 } };
  const f = load(2, metadata);
  for (const qualities of [f.formatMusicItem({ id: 123, ...metadata }).qualities, f.extractWyQualityInfo(metadata), await f.getMusicQualityInfo(123)]) {
    assert.deepEqual(Object.keys(qualities).sort(), ['atmos', 'atmos_plus', 'atmos_pro', 'dolby']);
    assert.equal(new Set(Object.values(qualities).map(value => value.size)).size, 4);
  }
});

test('WY V2: privilege hints alone do not invent dolby or vivid availability', () => {
  const f = load(2, {});
  for (const maxBrLevel of ['dolby', 'vivid', 'dolby vivid', 'jymaster']) {
    const result = f.formatMusicItem({ id: 123, privilege: { maxBrLevel } }).qualities;
    assert.equal(Object.hasOwn(result, 'dolby'), false);
    assert.equal(Object.hasOwn(result, 'atmos_pro'), false);
  }
});

for (const version of [1, 2]) {
  for (const [name, metadata, expected] of [
    ['jyeffect', { je: { size: 4000 } }, ['atmos']],
    ['sky', { sk: { size: 5000 } }, ['atmos_plus']],
    ['c51', { sks: [{ it: 'c51', size: 6000 }] }, ['atmos_plus']],
    ['both', { je: { size: 4000 }, sks: [{ it: 'c51', size: 6000 }, { it: 'c91', size: 7000 }] }, ['atmos', 'atmos_plus']],
    ['another sky layout', { sks: [{ it: 'c91', size: 7000 }] }, []],
    ['missing quality', {}, []],
  ]) test(`WY V${version}: ${name} metadata preserves client atmospheric tiers without inventing availability`, async () => {
    const f = load(version, metadata);
    const fromList = f.formatMusicItem({ id: 123, name: 'Fixture', ar: [], al: {}, ...metadata }).qualities;
    const fromBatch = f.extractWyQualityInfo(metadata);
    const fromDetail = await f.getMusicQualityInfo(123);
    const special = value => Object.keys(value).filter(key => key === 'atmos' || key === 'atmos_plus').sort();
    assert.deepEqual(special(fromList), expected);
    assert.deepEqual(special(fromBatch), expected);
    assert.deepEqual(special(fromDetail), expected);
    assert.equal(f.calls.length, 1);
    if (expected.length === 2) {
      assert.notEqual(fromList.atmos.size, fromList.atmos_plus.size);
      assert.notEqual(fromBatch.atmos.size, fromBatch.atmos_plus.size);
    }
  });
  test(`WY V${version}: privilege jyeffect and sky do not alias client atmospheric tiers`, () => {
    const f = load(version, {});
    for (const [maxBrLevel, expected] of [['jyeffect', 'atmos'], ['sky', 'atmos_plus']]) {
      const result = f.formatMusicItem({ id: 123, name: 'Fixture', ar: [], al: {}, privilege: { maxBrLevel } }).qualities;
      assert.deepEqual(Object.keys(result), [expected]);
    }
  });
}
