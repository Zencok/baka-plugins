/** Public downloads use HTTPS even when a deployment proxy forwards HTTP. */
function distributionBaseUrl(event = {}) {
  const url = new URL(event.baseUrl || process.env.BASE_URL || process.env.URL || 'https://music.cwo.cc.cd');
  const local = ['localhost', '127.0.0.1', '[::1]'].includes(url.hostname);
  if (url.protocol === 'http:' && !local) url.protocol = 'https:';
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('Invalid distribution protocol');
  url.search = '';
  url.hash = '';
  return url.toString().replace(/\/+$/, '');
}
exports.distributionBaseUrl = distributionBaseUrl;
