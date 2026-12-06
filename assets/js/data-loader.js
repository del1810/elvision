/**
 * ELVISION 2027 – JSON Data Loader
 * Fetches modular JSON files from assets/data/*.json over HTTP/HTTPS,
 * with automatic fallback to window.ELVISION_DATA_FALLBACK for offline file:// viewing.
 */
(function () {
  const cache = {};

  async function loadJson(name) {
    if (cache[name]) return cache[name];

    const fallback = window.ELVISION_DATA_FALLBACK && window.ELVISION_DATA_FALLBACK[name];

    if (window.location.protocol === 'file:' && fallback) {
      cache[name] = fallback;
      return fallback;
    }

    try {
      const response = await fetch(`assets/data/${name}.json`, { cache: 'no-cache' });
      if (!response.ok) throw new Error(`HTTP ${response.status} loading ${name}.json`);
      const json = await response.json();
      cache[name] = json;
      return json;
    } catch (err) {
      if (fallback) {
        cache[name] = fallback;
        return fallback;
      }
      console.error(`[ELVISION] Failed to load dataset "${name}":`, err);
      return null;
    }
  }

  async function loadMany(names) {
    const entries = await Promise.all(names.map(async (n) => [n, await loadJson(n)]));
    return Object.fromEntries(entries);
  }

  window.ELVISION_LOADER = {
    loadJson,
    loadMany
  };
})();
