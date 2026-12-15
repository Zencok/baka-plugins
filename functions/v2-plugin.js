/** Primary public native V2 provider endpoint. */
const fs = require('node:fs');
const path = require('node:path');
const { SOURCE_CONFIG, FREE_PLUGINS, DEFAULT_SOURCE } = require('./source-config');
const { generateSourceHandler } = require('./v2-source-handler');
const { appleStorefront } = require('./apple-storefront');
const { distributionBaseUrl } = require('./distribution-url');
const PLATFORMS = ['am', 'wy', 'qq', 'qq-k', 'kg', 'kw', 'mg', 'bilibili', 'soda'];
// Independent V2 providers must not leak into the shared V1 free-plugin list.
const V2_FREE_PLUGINS = [...FREE_PLUGINS, 'soda.js'];
const headers = { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Headers': 'Content-Type', 'Access-Control-Allow-Methods': 'GET, OPTIONS', 'Cache-Control': 'private, no-store, no-transform', 'X-Content-Type-Options': 'nosniff' };
function selectedSource(query = {}) {
  const source = query.source === undefined ? DEFAULT_SOURCE : query.source;
  if (typeof source !== 'string' || !Object.hasOwn(SOURCE_CONFIG, source)) throw new Error('Invalid source');
  const baseConfig = SOURCE_CONFIG[source];
  const config = baseConfig.v2Plugins
    ? { ...baseConfig, plugins: { ...baseConfig.plugins, ...baseConfig.v2Plugins } }
    : baseConfig;
  const supplied = query.key === undefined ? '' : query.key;
  if (typeof supplied !== 'string') throw new Error('Invalid key');
  const key = config.requiresKey ? supplied : config.builtinKey || '';
  if (config.requiresKey && !key.trim()) throw new Error('Source key required');
  if (source === 'oi' && !/^[0-9a-f]{32}$/.test(key)) throw new Error('OI key must be 32 lowercase hexadecimal characters');
  return { source, config, key };
}
function pluginUrl(event, platform, selected) {
  const base = distributionBaseUrl(event);
  let url = base + '/v2/plugins/' + platform + '.js';
  if (!V2_FREE_PLUGINS.includes(platform + '.js')) {
    url += '?source=' + encodeURIComponent(selected.source);
    if (selected.config.requiresKey) url += '&key=' + encodeURIComponent(selected.key);
  }
  return url;
}
function readTemplate(platform) {
  const filePath = process.env.IN_EDGE_ONE ? path.join('included_files', 'plugins', platform + '.js') : path.join(__dirname, '../plugins', platform + '.js')
  return fs.readFileSync(filePath, 'utf8')
}
exports.handler = async event => {
  const reply = (statusCode, body, extra = {}) => ({ statusCode, headers: { ...headers, ...extra }, body });
  if (event.httpMethod === 'OPTIONS') return reply(200, '');
  if (event.httpMethod !== 'GET') return reply(405, JSON.stringify({ error: 'Method Not Allowed' }));
  const query = event.queryStringParameters || {};
  const raw = query.plugin || (event.path || '').match(/^\/v2\/plugins\/([^/?]+)$/)?.[1];
  const platform = typeof raw === 'string' ? raw.replace(/\.js$/, '') : '';
  if (!PLATFORMS.includes(platform)) return reply(400, JSON.stringify({ error: 'Invalid V2 plugin' }));
  const free = V2_FREE_PLUGINS.includes(platform + '.js');
  let selected;
  try { if (!free) selected = selectedSource(query); }
  catch (error) { return reply(400, JSON.stringify({ error: error.message })); }
  if (!free && !Object.hasOwn(selected.config.plugins, platform + '.js')) return reply(404, JSON.stringify({ error: 'Source does not support this provider' }));
  let template;
  try { template = readTemplate(platform); }
  catch { return reply(404, JSON.stringify({ error: 'V2 provider unavailable' })); }
  const url = pluginUrl(event, platform, selected);
  let injection = free ? 'const UPDATE_URL = ' + JSON.stringify(url) + ';' : generateSourceHandler(selected.config, platform, selected.key, url);
  if (platform === 'am') {
    injection += '\nconst AM_STOREFRONT = ' + JSON.stringify(appleStorefront()) + ';';
  }
  if (platform === 'soda') {
    for (const [name, value] of [['SODA_DEFAULT_KEY', process.env.SODA_KEY], ['SODA_DEFAULT_SESSIONID', process.env.SODA_SESSIONID]]) {
      if (value?.trim()) injection += '\nconst ' + name + ' = ' + JSON.stringify(value.trim()) + ';';
    }
  }
  if (template.split(/\r?\n/, 1)[0] !== '// @baka-provider 2' || !template.includes('// {{REQUEST_HANDLER}}')) return reply(500, JSON.stringify({ error: 'Invalid V2 template' }));
  let body = template.replace('// {{REQUEST_HANDLER}}', () => injection);
  const qualities = selected?.config.plugins[platform + '.js'];
  if (qualities) body = body.replace(/("?supportedQualities"?\s*:\s*)\[[^\]]*\]/, (_, prefix) => prefix + JSON.stringify(qualities));
  return reply(200, body, { 'Content-Type': 'application/javascript; charset=utf-8', 'Content-Disposition': 'inline; filename=' + platform + '.js' });
};
exports.PLATFORMS = PLATFORMS;
exports.V2_FREE_PLUGINS = V2_FREE_PLUGINS;
exports.selectedSource = selectedSource;
exports.pluginUrl = pluginUrl;
exports.readTemplate = readTemplate;
