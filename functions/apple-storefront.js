function appleStorefront() {
  const value = process.env.AM_STOREFRONT?.trim() || '';
  return /^[A-Za-z]{2}$/.test(value) ? value.toLowerCase() : 'hk';
}

module.exports = { appleStorefront };
