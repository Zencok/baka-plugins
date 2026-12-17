const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

for (const provider of ['qq', 'wy', 'kg', 'kw']) {
  test(`${provider} protected recognition preserves the portable artifact boundary`, () => {
    const source = fs.readFileSync(path.join(__dirname, '../plugins', provider + '.js'), 'utf8').replace(/\r\n/g, '\n');
    assert.equal(source.split(/\r?\n/)[0], '// @baka-provider 2');
    const start = source.indexOf('const _recognitionPrepare=');
    const end = source.indexOf('\n\n"use strict";', start);
    assert.ok(start > 0 && end > start);
    const core = source.slice(start, end);
    assert.doesNotMatch(core, /https?:\/\//i);
    assert.doesNotMatch(source, /sourceMappingURL=|sourceURL=|\beval\s*\(/);
    assert.ok(Buffer.byteLength(source) < 10 * 1024 * 1024);
    const plugin = require('../plugins/' + provider + '.js');
    assert.equal(typeof plugin.handlers.recognition.identify, 'function');
  });
}
