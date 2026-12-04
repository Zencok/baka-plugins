/** Explicit asset paths keep frozen V1 templates traceable in serverless builds. */
const fs = require('node:fs');
const path = require('node:path');

const templates = {
  'am.js': () => fs.readFileSync(path.join(__dirname, '../plugins/v1/am.js'), 'utf8'),
  'bilibili.js': () => fs.readFileSync(path.join(__dirname, '../plugins/v1/bilibili.js'), 'utf8'),
  'kg.js': () => fs.readFileSync(path.join(__dirname, '../plugins/v1/kg.js'), 'utf8'),
  'kw.js': () => fs.readFileSync(path.join(__dirname, '../plugins/v1/kw.js'), 'utf8'),
  'mg.js': () => fs.readFileSync(path.join(__dirname, '../plugins/v1/mg.js'), 'utf8'),
  'qq.js': () => fs.readFileSync(path.join(__dirname, '../plugins/v1/qq.js'), 'utf8'),
  'wy.js': () => fs.readFileSync(path.join(__dirname, '../plugins/v1/wy.js'), 'utf8'),
};

exports.pluginNames = Object.freeze(Object.keys(templates));
exports.readTemplate = name => {
  if (!Object.hasOwn(templates, name)) throw new Error('Unknown V1 template');
  if (process.env.IN_EDGE_ONE) {
    return fs.readFileSync(path.join('included_files', 'plugins', 'v1', name), 'utf8');
  }
  return templates[name]();
};
