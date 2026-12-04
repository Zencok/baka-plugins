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
