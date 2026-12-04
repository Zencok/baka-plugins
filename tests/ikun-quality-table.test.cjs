const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const v1 = require('../functions/plugin');
const v2 = require('../functions/v2-plugin');
const { SOURCE_CONFIG } = require('../functions/source-config');

const qualities = {
  wy: ['128k', '320k', 'flac', 'hires', 'atmos', 'atmos_plus', 'master'],
  qq: ['128k', '320k', 'flac', 'hires', 'atmos', 'master'],
  kg: ['128k', '320k', 'flac', 'hires', 'master'],
  kw: ['128k', '320k', 'flac', 'hires', 'atmos', 'master'],
  am: ['320k', 'flac', 'hires', 'dolby'],
};
const labels = {
  '128k': '128K', '320k': '320K', flac: 'FLAC', hires: 'Hi-Res',
  dolby: 'Dolby', atmos: 'Atmos', atmos_plus: 'Atmos 2.0', master: 'Master',
};
labels.atmos_pro = 'Audio Vivid';
const v2Qualities = {
  ...qualities,
  wy: [...qualities.wy, 'dolby', 'atmos_pro'],
  qq: [...qualities.qq, 'dolby'],
  'qq-k': [...qualities.qq, 'dolby'],
};

function element(tagName = 'div') {
  let html = '';
  const classes = new Set();
  return {
    tagName: tagName.toUpperCase(), className: '', textContent: '', children: [],
    classList: { add: value => classes.add(value), remove: value => classes.delete(value), contains: value => classes.has(value) },
    appendChild(child) { this.children.push(child); return child; },
    get innerHTML() { return html; },
    set innerHTML(value) { html = value; this.children = []; },
  };
}

function qualityPage(version = 2) {
  const html = fs.readFileSync(path.join(__dirname, '../index.html'), 'utf8');
  const script = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/g)]
    .map(match => match[1]).find(code => code.includes('function renderQualityGrid('));
  assert.ok(script, 'Actual webpage quality renderer must exist');
  const end = script.indexOf('const THEME_USER_KEY');
  assert.ok(end > script.indexOf('function renderQualityGrid('));
  const nodes = Object.fromEntries(['qualitySection', 'qualityGrid', 'qualityDesc'].map(id => [id, element()]));
  nodes.pluginApiVersion = { value: String(version) };
  const scope = { document: { createElement: element, getElementById: id => {
    assert.ok(nodes[id], 'Unexpected DOM target: ' + id);
    return nodes[id];
  } } };
  // Execute the real constants and renderer against a minimal DOM that records
  // created elements, text labels, appended rows, and innerHTML resets.
  vm.runInNewContext(script.slice(0, end) + '\nglobalThis.page = { renderQualityGrid, SOURCE_QUALITIES, SOURCE_PLUGINS, sourceQualities, sourcePlugins };', scope);
  return { ...scope.page, nodes, render(source) {
    scope.page.renderQualityGrid(source);
    return nodes.qualityGrid.children;
  } };
}

function renderedLabels(row) {
  assert.equal(row.className, 'quality-row');
  assert.equal(row.children[0].className, 'quality-platform');
  const tags = row.children[1];
  assert.equal(tags.className, 'quality-tags');
  return tags.children.map(tag => {
    assert.equal(tag.tagName, 'SPAN');
    assert.match(tag.className, /^quality-tag q-/);
    return tag.textContent;
  });
}

async function generatedQualities(version, platform, source = 'ikun') {
  const event = { httpMethod: 'GET', path: '/plugins/' + platform + '.js',
    queryStringParameters: { plugin: version === 1 ? platform + '.js' : platform, source, key: 'fixture-quality-table-only' } };
  const response = await (version === 1 ? v1 : v2).handler(event, {});
  assert.equal(response.statusCode, 200, response.body);
  const module = { exports: {} };
  const scope = { module, exports: module.exports, Buffer, require: name => name === 'buffer' ? { Buffer } : {},
    console: { log() {}, warn() {}, error() {} } };
  vm.runInNewContext(response.body, scope, { timeout: 1000 });
  if (version === 2) {
    assert.equal(typeof module.exports.handlers.media.resolve, 'function');
    return Array.from(module.exports.manifest.supportedQualities);
  }
  return Array.from(module.exports.supportedQualities);
}

for (const [platform, list] of Object.entries(qualities)) {
  test(`ikun ${platform}: rendered quality labels match config and generated V1/V2 declarations`, async () => {
    const page = qualityPage();
    // Switching from another seven-tier source must clear stale badges too.
    page.render('oi');
    const rows = page.render('ikun');
    const files = Object.keys(qualities).map(id => id + '.js');
    assert.deepEqual(Array.from(page.SOURCE_PLUGINS.ikun), files);
    assert.equal(rows.length, files.length + 1);
    assert.equal(page.nodes.qualitySection.classList.contains('visible'), true);
    const file = platform + '.js';
    assert.deepEqual(Array.from(page.SOURCE_QUALITIES.ikun[file]), list);
    assert.deepEqual(SOURCE_CONFIG.ikun.plugins[file], list);
    assert.deepEqual(await generatedQualities(1, platform), list);
    assert.deepEqual(await generatedQualities(2, platform), v2Qualities[platform]);
    const expected = v2Qualities[platform].map(quality => platform === 'am' && quality === 'flac' ? 'ALAC' : labels[quality]);
    assert.deepEqual(renderedLabels(rows[files.indexOf(file)]), expected);
  });
}

test('ikun keeps existing Atmos 2.0 naming for WY while QQ/Kuwo do not advertise that tier', () => {
  const page = qualityPage();
  const rows = page.render('ikun');
  const byPlatform = Object.fromEntries(Array.from(page.SOURCE_PLUGINS.ikun, (file, index) => [file, renderedLabels(rows[index])]));
  assert.equal(byPlatform['wy.js'].includes('Atmos 2.0'), true);
  for (const file of ['qq.js', 'kw.js']) {
    assert.equal(byPlatform[file].includes('Atmos'), true);
    assert.equal(byPlatform[file].includes('Atmos 2.0'), false);
    assert.equal(byPlatform[file].includes('Master'), true);
  }
});

test('ikun V2-only quality overlay follows version switching without changing V1 or other sources', () => {
  const page = qualityPage(1);
  const rows = page.render('ikun');
  assert.deepEqual(rows.map(renderedLabels), Object.entries(qualities).map(([platform, list]) =>
    list.map(key => platform === 'am' && key === 'flac' ? 'ALAC' : labels[key])));
  page.nodes.pluginApiVersion.value = '2';
  for (const [platform, list] of Object.entries(v2Qualities)) {
    assert.deepEqual(Array.from(page.sourceQualities('ikun')[platform + '.js']), list);
  }
  page.nodes.pluginApiVersion.value = '1';
  const restored = page.render('ikun');
  assert.equal(renderedLabels(restored[Array.from(page.sourcePlugins('ikun')).indexOf('wy.js')]).includes('Audio Vivid'), false);
});

const otherSourceLabels = {
  xinghai: [
    ['128K', '320K', 'FLAC', 'Hi-Res', 'Atmos', 'Master'],
    ['128K', '320K', 'FLAC', 'Atmos', 'Master'],
    ['128K', '320K', 'FLAC', 'Hi-Res', 'Atmos', 'Master'], ['FLAC'],
  ],
  oi: [
    ['128K', '320K', 'FLAC', 'Hi-Res', 'Atmos', 'Atmos 2.0', 'Master'],
    ['128K', '320K', 'FLAC', 'Hi-Res', 'Atmos', 'Atmos 2.0', 'Master'],
    ['128K', '320K', 'FLAC', 'Hi-Res', 'Atmos', 'Master'],
    ['128K', '320K', 'FLAC', 'Hi-Res', 'Atmos', 'Atmos 2.0', 'Master'],
  ],
  linglan: [
    ['128K', '320K', 'FLAC', 'Hi-Res', 'Atmos', 'Master'],
    ['128K', '320K', 'FLAC', 'FLAC 24bit', 'Hi-Res', 'Atmos', 'Atmos 2.0'],
    ['128K', '320K', 'FLAC', 'FLAC 24bit', 'Hi-Res', 'Atmos', 'Master'],
    ['128K', '320K', 'FLAC'],
  ],
  cihedai: [['128K', '320K', 'FLAC', 'Hi-Res'], ['96K', '192K', 'FLAC'], ['320K', 'FLAC', 'Hi-Res'], ['FLAC']],
  quandouyao: [['128K', '320K', 'FLAC', 'Hi-Res', 'Master'], ['96K', '192K', 'FLAC'], ['320K', 'FLAC', 'Hi-Res'], ['128K', '320K', 'FLAC']],
};

for (const [source, expected] of Object.entries(otherSourceLabels)) for (const version of [1, 2]) {
  test(`${source} V${version}: quality table keeps platform order and uses the V2-only Apple overlay`, () => {
    const page = qualityPage(version);
    page.render('ikun');
    const rows = page.render(source);
    assert.deepEqual(Array.from(page.SOURCE_PLUGINS[source]), ['wy.js', 'qq.js', 'kg.js', 'kw.js']);
    const apple = source === 'linglan' && version === 2;
    assert.deepEqual(Array.from(page.sourcePlugins(source)), apple
      ? ['wy.js', 'qq.js', 'kg.js', 'kw.js', 'am.js']
      : ['wy.js', 'qq.js', 'kg.js', 'kw.js']);
    assert.deepEqual(rows.map(renderedLabels), apple
      ? [...expected, ['128K', '320K', 'ALAC', 'FLAC 24bit', 'Hi-Res']]
      : expected);
  });
}

test('Linglan QQ generated V1/V2 declarations expose Atmos 2.0 instead of master', async () => {
  const list = ['128k', '320k', 'flac', 'flac24bit', 'hires', 'atmos', 'atmos_plus'];
  for (const version of [1, 2]) {
    assert.deepEqual(await generatedQualities(version, 'qq', 'linglan'), list);
  }
});

test('Linglan Apple quality badges and generated V2 manifest expose all five tiers without changing V1', async () => {
  const list = ['128k', '320k', 'flac', 'flac24bit', 'hires'];
  assert.deepEqual(await generatedQualities(2, 'am', 'linglan'), list);
  assert.equal(Object.hasOwn(SOURCE_CONFIG.linglan.plugins, 'am.js'), false);
  const page = qualityPage(1);
  assert.equal(page.render('linglan').length, 4);
  page.nodes.pluginApiVersion.value = '2';
  assert.equal(page.render('linglan').length, 5);
  assert.deepEqual(Array.from(page.sourceQualities('linglan')['am.js']), list);
  page.nodes.pluginApiVersion.value = '1';
  assert.equal(page.render('linglan').length, 4);
});
