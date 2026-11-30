(function () {
  var root = document.documentElement, mode = 'system', theme;
  try {
    var raw = window.localStorage.getItem('accp-demo-preferences-v2');
    var r = raw && raw.length <= 500 ? JSON.parse(raw) : null;
    if (r && typeof r === 'object' && !Array.isArray(r) && r.version === 2 && r.necessary === true &&
        typeof r.analytics === 'boolean' && typeof r.marketing === 'boolean' &&
        (r.theme === 'system' || r.theme === 'light' || r.theme === 'dark') &&
        typeof r.updatedAt === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/.test(r.updatedAt) &&
        !isNaN(Date.parse(r.updatedAt))) mode = r.theme;
  } catch (e) { mode = 'system'; }
  theme = mode === 'system' ? 'dark' : mode;
  if (mode === 'system') {
    try { if (window.matchMedia('(prefers-color-scheme: light)').matches) theme = 'light'; } catch (e) { /* fallback dark */ }
  }
  root.setAttribute('data-theme', theme);
  root.setAttribute('data-theme-mode', mode);
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#F4F1EA' : '#0E2233');
})();
