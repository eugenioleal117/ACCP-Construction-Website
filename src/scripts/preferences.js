// Display theme and demo cookie preferences. Only 'accp-demo-preferences-v2' is
// ever written, and only when Necessary is granted. Analytics and marketing are
// demonstration choices: nothing is loaded, tracked or sent.
const KEY = 'accp-demo-preferences-v2';
const LEGACY_KEY = 'accp-demo-consent-v1';
const MODES = ['system', 'light', 'dark'];
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/; // keep in sync with the head bootstrap
const THEME_COLORS = { light: '#F4F1EA', dark: '#0E2233' };
const CATEGORIES = ['necessary', 'analytics', 'marketing'];

function validRecord(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const { version, necessary, analytics, marketing, theme, updatedAt } = value;
  if (version !== 2 || necessary !== true || typeof analytics !== 'boolean' || typeof marketing !== 'boolean') return null;
  if (!MODES.includes(theme) || typeof updatedAt !== 'string' || !ISO.test(updatedAt) || Number.isNaN(Date.parse(updatedAt))) return null;
  return { necessary, analytics, marketing, theme };
}

function store() {
  try { return window.localStorage || null; } catch { return null; }
}

function parseRecord(raw) {
  try { return raw && raw.length <= 500 ? validRecord(JSON.parse(raw)) : null; } catch { return null; }
}

function readRecord() {
  const s = store();
  if (!s) return null;
  try { return parseRecord(s.getItem(KEY)); } catch { return null; }
}

function removeKey(key) {
  const s = store();
  try { if (s) s.removeItem(key); } catch { /* choices stay in memory for this document */ }
}

function writeRecord(state) {
  const s = store();
  const record = { version: 2, necessary: true, analytics: state.analytics, marketing: state.marketing, theme: state.theme, updatedAt: new Date().toISOString() };
  try { if (s) s.setItem(KEY, JSON.stringify(record)); } catch { /* choices stay in memory for this document */ }
}

export function initPreferences({ openDialog, closeDialog, setupDialog }) {
  const root = document.documentElement;
  const byId = (id) => document.getElementById(id);
  const stored = readRecord();
  const state = stored ? { ...stored } : { necessary: false, analytics: false, marketing: false, theme: 'system' };
  // Storage may revoke permission; only a new explicit grant can undo a local denial.
  let localDenial = false;
  removeKey(LEGACY_KEY); // v1 consent is never migrated

  let lightQuery = null;
  try { lightQuery = window.matchMedia('(prefers-color-scheme: light)'); } catch { /* fallback dark */ }
  const resolve = (mode) => (mode === 'light' || mode === 'dark' ? mode : lightQuery && lightQuery.matches ? 'light' : 'dark');

  const commit = (next) => {
    localDenial = next.necessary !== true;
    Object.assign(state, next);
    if (!localDenial && state.necessary) writeRecord(state);
    else { removeKey(KEY); removeKey(LEGACY_KEY); }
  };

  /* Theme */
  const applyTheme = () => {
    const theme = resolve(state.theme);
    root.dataset.theme = theme;
    root.dataset.themeMode = state.theme;
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', THEME_COLORS[theme]);
    const es = Boolean(document.body && document.body.dataset.lang === 'es');
    const label = theme === 'dark'
      ? (es ? 'Cambiar a modo claro' : 'Switch to light mode')
      : (es ? 'Cambiar a modo oscuro' : 'Switch to dark mode');
    document.querySelectorAll('[data-theme-toggle]').forEach((button) => {
      button.setAttribute('aria-label', label);
      const text = button.querySelector('[data-theme-label]');
      if (text) text.textContent = label;
    });
  };

  const revoke = () => {
    localDenial = true;
    state.necessary = false;
    removeKey(KEY);
    removeKey(LEGACY_KEY);
    const banner = byId('cookie-banner');
    if (banner) banner.hidden = false; // leave any open dialog and its edited boxes untouched
  };

  const reconcileStored = (refresh = false) => {
    if (localDenial || !state.necessary) return false;
    const record = readRecord();
    if (!record) { revoke(); return false; }
    if (refresh) {
      const changedTheme = state.theme !== record.theme;
      Object.assign(state, record);
      if (changedTheme) applyTheme();
    }
    return true;
  };

  document.querySelectorAll('[data-theme-toggle]').forEach((button) => button.addEventListener('click', () => {
    const mayPersist = reconcileStored(); // BFCache or another tab may have revoked the saved grant
    state.theme = resolve(state.theme) === 'dark' ? 'light' : 'dark';
    applyTheme();
    if (mayPersist) writeRecord(state);
  }));

  window.addEventListener('storage', (event) => {
    if (event.key !== KEY && event.key !== LEGACY_KEY && event.key !== null) return;
    if (event.key === null || (event.key === KEY && !parseRecord(event.newValue))) { revoke(); return; }
    if (event.key === LEGACY_KEY) removeKey(LEGACY_KEY);
    reconcileStored(true);
  });
  window.addEventListener('pageshow', () => reconcileStored(true));

  if (lightQuery) {
    const onSystemChange = () => { if (state.theme === 'system') applyTheme(); };
    if (typeof lightQuery.addEventListener === 'function') lightQuery.addEventListener('change', onSystemChange);
    else if (typeof lightQuery.addListener === 'function') lightQuery.addListener(onSystemChange);
  }
  applyTheme();

  /* Cookie preferences */
  const banner = byId('cookie-banner');
  const dialog = byId('cookie-dialog');
  const boxes = { necessary: byId('consent-necessary'), analytics: byId('consent-analytics'), marketing: byId('consent-marketing') };
  const footerSettings = () => document.querySelector('.site-footer [data-cookie-settings]');
  const dialogOpen = () => Boolean(dialog && dialog.hasAttribute('open'));

  const hideBanner = () => {
    if (!banner || banner.hidden) return;
    const hadFocus = banner.contains(document.activeElement);
    banner.hidden = true;
    const target = footerSettings();
    if (hadFocus && !dialogOpen() && target && !target.closest('[hidden]')) target.focus({ preventScroll: true });
  };

  if (banner) banner.hidden = Boolean(stored);

  document.querySelectorAll('[data-consent]').forEach((button) => button.addEventListener('click', () => {
    const choice = button.dataset.consent;
    if (choice !== 'accept' && choice !== 'reject') return;
    const all = choice === 'accept';
    commit({ necessary: all, analytics: all, marketing: all });
    hideBanner();
    if (dialog && dialog.contains(button)) closeDialog(dialog);
  }));

  if (!dialog) return;
  setupDialog(dialog, footerSettings);

  document.querySelectorAll('[data-cookie-settings]').forEach((button) => button.addEventListener('click', () => {
    if (dialogOpen()) return;
    CATEGORIES.forEach((key) => { if (boxes[key]) boxes[key].checked = state[key]; });
    openDialog(dialog, button);
  }));

  dialog.querySelectorAll('[data-close-cookies]').forEach((button) => button.addEventListener('click', () => closeDialog(dialog)));

  dialog.querySelectorAll('[data-save-cookies]').forEach((button) => button.addEventListener('click', () => {
    const next = {};
    CATEGORIES.forEach((key) => { next[key] = Boolean(boxes[key] && boxes[key].checked); });
    commit(next);
    hideBanner(); // before closing, so the hidden banner opener falls back to the footer button
    closeDialog(dialog);
  }));
}
