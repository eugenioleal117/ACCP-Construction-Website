// Demo cookie preferences. Only 'accp-demo-preferences-v2' is
// ever written, and only when Necessary is granted. Analytics and marketing are
// demonstration choices: nothing is loaded, tracked or sent.
const KEY = 'accp-demo-preferences-v2';
const LEGACY_KEY = 'accp-demo-consent-v1';
// Legacy display field retained only for compatibility with already-open demo tabs.
const MODES = ['system', 'light', 'dark'];
const ISO = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:\.\d{3})?Z$/;
const CATEGORIES = ['necessary', 'analytics', 'marketing'];

function validRecord(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const { version, necessary, analytics, marketing, theme, updatedAt } = value;
  if (version !== 2 || necessary !== true || typeof analytics !== 'boolean' || typeof marketing !== 'boolean') return null;
  if (!MODES.includes(theme) || typeof updatedAt !== 'string' || !ISO.test(updatedAt) || Number.isNaN(Date.parse(updatedAt))) return null;
  // The legacy field never changes the page appearance.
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
  const byId = (id) => document.getElementById(id);
  const stored = readRecord();
  const state = stored ? { ...stored } : { necessary: false, analytics: false, marketing: false, theme: 'system' };
  // Storage may revoke permission; only a new explicit grant can undo a local denial.
  let localDenial = false;
  removeKey(LEGACY_KEY); // v1 consent is never migrated

  const commit = (next) => {
    localDenial = next.necessary !== true;
    Object.assign(state, next);
    if (!localDenial && state.necessary) writeRecord(state);
    else { removeKey(KEY); removeKey(LEGACY_KEY); }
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
    if (refresh) Object.assign(state, record);
    return true;
  };

  window.addEventListener('storage', (event) => {
    if (event.key !== KEY && event.key !== LEGACY_KEY && event.key !== null) return;
    if (event.key === null || (event.key === KEY && !parseRecord(event.newValue))) { revoke(); return; }
    if (event.key === LEGACY_KEY) removeKey(LEGACY_KEY);
    reconcileStored(true);
  });
  window.addEventListener('pageshow', () => reconcileStored(true));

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
