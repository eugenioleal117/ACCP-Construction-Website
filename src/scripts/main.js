import { initHomeMedia } from './home-media.js';

// ACCP design demonstration: client-side behavior.
// No network requests, analytics or personal-data persistence. Only cookie
// preferences are stored, under a single localStorage key.

const body = document.body;
const lang = body && body.dataset.lang === 'es' ? 'es' : 'en';
const t = (en, es) => (lang === 'es' ? es : en);
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
const PROJECT_TYPES = ['commercial', 'residential'];
const reducedMotionQuery = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
const prefersReducedMotion = () => Boolean(reducedMotionQuery && reducedMotionQuery.matches);
const onMediaChange = (query, fn) => {
  if (!query) return;
  if (typeof query.addEventListener === 'function') query.addEventListener('change', fn);
  else if (typeof query.addListener === 'function') query.addListener(fn);
};
const isHidden = (el) => !el || !el.isConnected || Boolean(el.closest('[hidden]'));

/* Dialogs */
const dialogOpeners = new WeakMap();
const dialogFallbacks = new WeakMap();
const nonModal = new WeakSet();

function openDialog(dialog, opener) {
  if (!dialog || dialog.hasAttribute('open')) return false;
  dialogOpeners.set(dialog, opener || document.activeElement);
  if (typeof dialog.showModal === 'function') {
    try { dialog.showModal(); return true; } catch { /* fall back to a non-modal dialog */ }
  }
  nonModal.add(dialog);
  dialog.setAttribute('open', '');
  const first = $('button, a[href], input, select, textarea', dialog);
  if (first) first.focus();
  return true;
}

function closeDialog(dialog) {
  if (!dialog || !dialog.hasAttribute('open')) return;
  if (typeof dialog.close === 'function') { dialog.close(); return; }
  dialog.removeAttribute('open');
  dialog.dispatchEvent(new Event('close'));
}

function restoreFocus(dialog) {
  const opener = dialogOpeners.get(dialog);
  dialogOpeners.delete(dialog);
  nonModal.delete(dialog);
  if (opener && !isHidden(opener) && typeof opener.focus === 'function') { opener.focus(); return; }
  const fallback = dialogFallbacks.get(dialog);
  const target = fallback ? fallback() : null;
  if (target && !isHidden(target)) target.focus({ preventScroll: true });
}

function setupDialog(dialog, fallback) {
  if (!dialog) return;
  if (fallback) dialogFallbacks.set(dialog, fallback);
  dialog.addEventListener('close', () => restoreFocus(dialog));
  dialog.addEventListener('click', (event) => {
    if (event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    const outside = event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom;
    if (outside) closeDialog(dialog);
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || event.defaultPrevented) return;
  $$('dialog[open]').filter((dialog) => nonModal.has(dialog)).forEach(closeDialog);
});

/* Mobile navigation */
function initMobileNav() {
  const nav = document.getElementById('mobile-nav');
  if (!nav) return;
  const openers = $$('[data-open-menu]');
  const setExpanded = (value) => openers.forEach((button) => button.setAttribute('aria-expanded', String(value)));
  setExpanded(false);
  setupDialog(nav);
  nav.addEventListener('close', () => setExpanded(false));
  openers.forEach((button) => button.addEventListener('click', () => { if (openDialog(nav, button)) setExpanded(true); }));
  $$('[data-close-menu]', nav).forEach((button) => button.addEventListener('click', () => closeDialog(nav)));
}

/* Cookie preferences */
const CONSENT_KEY = 'accp-demo-consent-v1';
let sessionConsent = null; // used only when storage is unavailable

function validConsent(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return null;
  const { version, analytics, marketing, updatedAt } = value;
  if (version !== 1 || typeof analytics !== 'boolean' || typeof marketing !== 'boolean') return null;
  if (typeof updatedAt !== 'string' || updatedAt.length > 40 || Number.isNaN(Date.parse(updatedAt))) return null;
  return { version: 1, analytics, marketing, updatedAt };
}

function readConsent() {
  try {
    const raw = window.localStorage.getItem(CONSENT_KEY);
    if (raw === null || raw.length > 500) return sessionConsent;
    return validConsent(JSON.parse(raw)) || sessionConsent;
  } catch {
    return sessionConsent;
  }
}

function saveConsent(analytics, marketing) {
  const record = { version: 1, analytics: analytics === true, marketing: marketing === true, updatedAt: new Date().toISOString() };
  sessionConsent = record;
  try { window.localStorage.setItem(CONSENT_KEY, JSON.stringify(record)); } catch { /* keep for this page only */ }
  return record;
}

function initCookies() {
  const banner = document.getElementById('cookie-banner');
  const dialog = document.getElementById('cookie-dialog');
  const analytics = document.getElementById('consent-analytics');
  const marketing = document.getElementById('consent-marketing');
  const footerSettings = () => $('.site-footer [data-cookie-settings]');
  // Necessary preferences are always active; optional categories never load anything in this preview.
  const hideBanner = () => {
    if (!banner) return;
    const hadFocus = banner.contains(document.activeElement);
    banner.hidden = true;
    const target = footerSettings();
    if (hadFocus && target) target.focus({ preventScroll: true });
  };
  const choose = (a, m) => { saveConsent(a, m); hideBanner(); };

  if (banner) banner.hidden = Boolean(readConsent());
  $$('[data-consent]').forEach((button) => button.addEventListener('click', () => {
    if (button.dataset.consent === 'accept') choose(true, true);
    else if (button.dataset.consent === 'reject') choose(false, false);
  }));

  if (!dialog) return;
  setupDialog(dialog, footerSettings);
  $$('[data-cookie-settings]').forEach((button) => button.addEventListener('click', () => {
    const current = readConsent();
    if (analytics) analytics.checked = Boolean(current && current.analytics);
    if (marketing) marketing.checked = Boolean(current && current.marketing);
    openDialog(dialog, button);
  }));
  $$('[data-close-cookies]', dialog).forEach((button) => button.addEventListener('click', () => closeDialog(dialog)));
  $$('[data-save-cookies]', dialog).forEach((button) => button.addEventListener('click', () => {
    choose(Boolean(analytics && analytics.checked), Boolean(marketing && marketing.checked));
    closeDialog(dialog);
  }));
}

/* Inquiry demonstration (not a form: nothing is submitted, sent or stored) */
function initInquiry() {
  const root = $('[data-inquiry-form]');
  if (!root) return;
  const steps = $$('[data-step]', root).sort((a, b) => Number(a.dataset.step) - Number(b.dataset.step));
  if (!steps.length) return;
  const indicators = $$('[data-step-indicator]', root);
  const errorBox = $('[data-form-error]', root);
  const success = $('[data-inquiry-success]', root);
  const serviceSelect = $('select[name="service"]', root);
  const serviceOptions = serviceSelect ? Array.from(serviceSelect.options).filter((option) => option.value) : [];
  const MAX_FILES = 3;
  const MAX_BYTES = 10 * 1024 * 1024;
  const FILE_TYPES = ['image/jpeg', 'image/png', 'application/pdf'];
  let current = 0;

  $$('button', root).forEach((button) => { button.type = 'button'; });
  if (errorBox && !errorBox.id) errorBox.id = 'inquiry-error';

  const selectedType = () => {
    const checked = $('input[name="projectType"]:checked', root);
    return checked && PROJECT_TYPES.includes(checked.value) ? checked.value : '';
  };
  const filterServices = () => {
    if (!serviceSelect) return;
    const type = selectedType();
    serviceOptions.forEach((option) => {
      const group = option.dataset.group;
      const allowed = group === 'shared' || (type ? group === type : PROJECT_TYPES.includes(group));
      option.disabled = !allowed;
      option.hidden = !allowed;
    });
    const chosen = serviceSelect.options[serviceSelect.selectedIndex];
    if (chosen && chosen.disabled) serviceSelect.value = '';
  };

  const showError = (message) => { if (errorBox) { errorBox.textContent = message; errorBox.hidden = false; } };
  const hideError = () => { if (errorBox) { errorBox.hidden = true; errorBox.textContent = ''; } };
  const clearFieldError = (el) => {
    const group = el.type === 'radio' && el.name ? $$('input[type="radio"]', root).filter((r) => r.name === el.name) : [el];
    group.forEach((field) => {
      field.setCustomValidity('');
      field.removeAttribute('aria-invalid');
      if (errorBox && field.getAttribute('aria-describedby') === errorBox.id) field.removeAttribute('aria-describedby');
    });
  };
  const labelText = (el) => {
    const label = el.closest('label');
    if (!label) return '';
    return Array.from(label.childNodes).filter((node) => node.nodeType === Node.TEXT_NODE)
      .map((node) => node.textContent).join(' ').replace(/\s+/g, ' ').trim();
  };
  const fileProblem = (input) => {
    const files = Array.from(input.files || []); // metadata only; contents are never read
    if (files.length > MAX_FILES) return t('Choose up to 3 files.', 'Elija hasta 3 archivos.');
    if (files.some((file) => file.size > MAX_BYTES)) return t('Each file must be 10 MB or smaller.', 'Cada archivo debe pesar 10 MB o menos.');
    if (files.some((file) => file.type && !FILE_TYPES.includes(file.type))) return t('Use JPEG, PNG or PDF files.', 'Use archivos JPEG, PNG o PDF.');
    return '';
  };
  const applyCustomChecks = (el) => {
    if (el.type === 'file') el.setCustomValidity(fileProblem(el));
    else if (el.required && el.type !== 'radio' && el.type !== 'checkbox' && el.value !== '' && el.value.trim() === '') {
      const label = labelText(el);
      el.setCustomValidity(t(`Complete “${label}”.`, `Complete el campo «${label}».`));
    }
  };
  const messageFor = (el) => {
    const v = el.validity;
    const label = labelText(el) || t('this field', 'este campo');
    if (el.name === 'projectType') return t('Choose whether the project is commercial or residential.', 'Indique si el proyecto es comercial o residencial.');
    if (el.name === 'privacyConsent') return t('To finish the demo, confirm that you have read the privacy notice.', 'Para completar la demo, confirme que ha leído el aviso de privacidad.');
    if (v.customError) return el.validationMessage;
    if (v.valueMissing) {
      return el.tagName === 'SELECT'
        ? t(`Choose an option for “${label}”.`, `Seleccione una opción en «${label}».`)
        : t(`Complete “${label}”.`, `Complete el campo «${label}».`);
    }
    if (el.type === 'email') return t('Enter an email address such as name@example.com.', 'Escriba un correo como nombre@ejemplo.com.');
    if (el.type === 'number') {
      const step = Number(el.step) > 1 ? Number(el.step).toLocaleString(lang) : '';
      return step
        ? t(`Enter an amount in multiples of ${step} USD, or leave it empty.`, `Indique un monto en múltiplos de ${step} USD o déjelo vacío.`)
        : t('Enter a positive amount in USD, or leave it empty.', 'Indique un monto positivo en USD o déjelo vacío.');
    }
    if (v.tooLong || v.tooShort) return t(`Adjust the length of “${label}”.`, `Ajuste la longitud del campo «${label}».`);
    return t(`Check “${label}”.`, `Revise el campo «${label}».`);
  };

  const validateStep = (step) => {
    const controls = $$('input, select, textarea', step).filter((el) => !el.disabled);
    controls.forEach((el) => { clearFieldError(el); applyCustomChecks(el); });
    const invalid = controls.filter((el) => !el.checkValidity());
    if (!invalid.length) { hideError(); return true; }
    invalid.forEach((el) => {
      el.setAttribute('aria-invalid', 'true');
      if (errorBox && !el.hasAttribute('aria-describedby')) el.setAttribute('aria-describedby', errorBox.id);
    });
    const first = invalid[0];
    const message = messageFor(first);
    const remaining = new Set(invalid.map((el) => (el.type === 'radio' ? `radio:${el.name}` : el))).size - 1;
    const extra = remaining > 0
      ? ' ' + t(`${remaining} more ${remaining === 1 ? 'field needs' : 'fields need'} attention.`,
        remaining === 1 ? 'Otro campo requiere atención.' : `Otros ${remaining} campos requieren atención.`)
      : '';
    showError(message + extra);
    first.setCustomValidity(message); // keeps the native bubble in the page language
    if (typeof first.reportValidity === 'function') first.reportValidity(); else first.focus();
    return false;
  };

  const showStep = (index, moveFocus) => {
    current = Math.max(0, Math.min(steps.length - 1, index));
    steps.forEach((step, i) => { step.hidden = i !== current; });
    if (success) success.hidden = true;
    indicators.forEach((item) => {
      if (Number(item.dataset.stepIndicator) === current) item.setAttribute('aria-current', 'step');
      else item.removeAttribute('aria-current');
    });
    const heading = $('[tabindex="-1"], h2', steps[current]);
    if (moveFocus && heading) heading.focus();
  };

  const clearInputs = () => {
    $$('input, select, textarea', root).forEach((el) => {
      clearFieldError(el);
      if (el.type === 'radio' || el.type === 'checkbox') el.checked = false;
      else if (el.tagName === 'SELECT') {
        const initial = Array.from(el.options).findIndex((option) => option.defaultSelected);
        el.selectedIndex = initial >= 0 ? initial : 0;
      } else el.value = ''; // also clears selected files
    });
    filterServices();
    hideError();
  };

  const complete = () => {
    if (!validateStep(steps[current])) return;
    clearInputs();
    if (!success) { showStep(0, true); return; }
    steps.forEach((step) => { step.hidden = true; });
    indicators.forEach((item) => item.removeAttribute('aria-current'));
    success.hidden = false;
    success.focus();
  };

  const onEdit = (event) => {
    const el = event.target;
    if (!(el instanceof Element) || !el.matches('input, select, textarea')) return;
    clearFieldError(el);
    if (el.name === 'projectType') filterServices();
    if (el.type === 'file') {
      const problem = fileProblem(el);
      el.setCustomValidity(problem);
      if (problem) { el.setAttribute('aria-invalid', 'true'); showError(problem); return; }
    }
    if (!$('[aria-invalid="true"]', root)) hideError();
  };
  root.addEventListener('input', onEdit);
  root.addEventListener('change', onEdit);

  root.addEventListener('click', (event) => {
    const target = event.target instanceof Element ? event.target : null;
    if (!target) return;
    if (target.closest('[data-next]')) {
      if (validateStep(steps[current])) showStep(current + 1, true);
    } else if (target.closest('[data-back]')) {
      $$('[aria-invalid="true"]', steps[current]).forEach(clearFieldError);
      hideError();
      showStep(current - 1, true);
    } else if (target.closest('[data-complete]')) complete();
    else if (target.closest('[data-reset-inquiry]')) { clearInputs(); showStep(0, true); }
  });

  // Discard any values the browser restored, then apply only allow-listed query preselections.
  clearInputs();
  const params = new URLSearchParams(window.location.search);
  const typeParam = params.get('type');
  const serviceOption = serviceOptions.find((option) => option.value === params.get('service'));
  let type = PROJECT_TYPES.includes(typeParam) ? typeParam : '';
  if (!type && serviceOption && PROJECT_TYPES.includes(serviceOption.dataset.group)) type = serviceOption.dataset.group;
  const radio = $$('input[name="projectType"]', root).find((r) => r.value === type);
  if (radio) radio.checked = true;
  filterServices();
  if (serviceSelect && serviceOption && !serviceOption.disabled) serviceSelect.value = serviceOption.value;
  showStep(0, false);
  window.addEventListener('pageshow', (event) => { if (event.persisted) { clearInputs(); showStep(0, false); } });
}

/* Service catalog filter */
function initCatalog() {
  const buttons = $$('[data-filter]');
  const rows = $$('[data-service-group]');
  if (!buttons.length || !rows.length) return;
  const counters = $$('[data-service-count]');
  const FILTERS = ['all', 'commercial', 'residential', 'shared'];
  const apply = (value) => {
    const filter = FILTERS.includes(value) ? value : 'all';
    let visible = 0;
    rows.forEach((row) => {
      const group = row.dataset.serviceGroup;
      const show = filter === 'all' || group === filter || (group === 'shared' && PROJECT_TYPES.includes(filter));
      row.hidden = !show;
      if (show) visible += 1;
    });
    buttons.forEach((button) => button.setAttribute('aria-pressed', String(button.dataset.filter === filter)));
    const text = visible === 1 ? t('1 service', '1 servicio') : t(`${visible} services`, `${visible} servicios`);
    counters.forEach((counter) => { counter.textContent = text; });
  };
  buttons.forEach((button) => button.addEventListener('click', () => apply(button.dataset.filter)));
  const pressed = buttons.find((button) => button.getAttribute('aria-pressed') === 'true');
  apply(pressed ? pressed.dataset.filter : 'all');
}

/* Construction films */
function initFilms() {
  const films = $$('[data-film]');
  if (!films.length) return;
  const connection = navigator.connection;
  const autoplayAllowed = () => !prefersReducedMotion() && !(connection && connection.saveData === true);
  const controllers = [];

  films.forEach((film) => {
    const video = film.matches('video') ? film : $('video', film);
    if (!video) return;
    const button = $('[data-video-toggle]', film);
    const label = button ? $('[data-video-label]', button) : null;
    const playIcon = button ? $('[data-play-icon]', button) : null;
    const pauseIcon = button ? $('[data-pause-icon]', button) : null;
    const c = { video, visible: false, manualPause: false, userPlay: false, systemPause: false };

    video.autoplay = false;
    video.muted = true;
    video.playsInline = true;
    video.setAttribute('playsinline', '');

    const sync = () => {
      if (!button) return;
      const playing = !video.paused && !video.ended;
      const text = playing ? t('Pause film', 'Pausar película') : t('Play film', 'Reproducir película');
      if (label) label.textContent = text;
      if (!label || button.hasAttribute('aria-label')) button.setAttribute('aria-label', text);
      if (playIcon) playIcon.hidden = playing;
      if (pauseIcon) pauseIcon.hidden = !playing;
    };
    c.play = () => {
      try {
        const attempt = video.play();
        if (attempt && typeof attempt.catch === 'function') attempt.catch(sync);
      } catch { sync(); }
    };
    c.pause = () => { if (video.paused) return; c.systemPause = true; video.pause(); };
    c.resume = () => {
      if (c.visible && !c.manualPause && document.visibilityState === 'visible' && (c.userPlay || autoplayAllowed())) c.play();
    };

    video.addEventListener('play', () => { c.manualPause = false; sync(); });
    video.addEventListener('pause', () => {
      if (c.systemPause) c.systemPause = false;
      else if (!video.ended) { c.manualPause = true; c.userPlay = false; }
      sync();
    });
    video.addEventListener('ended', sync);
    if (button) button.addEventListener('click', () => {
      if (video.paused || video.ended) { c.manualPause = false; c.userPlay = true; c.play(); }
      else { c.systemPause = false; c.manualPause = true; c.userPlay = false; video.pause(); }
    });

    if (!autoplayAllowed()) c.pause();
    sync();
    controllers.push(c);
  });

  if ('IntersectionObserver' in window) {
    const byVideo = new Map(controllers.map((c) => [c.video, c]));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const c = byVideo.get(entry.target);
        if (!c) return;
        c.visible = entry.isIntersecting && entry.intersectionRatio >= 0.25;
        if (c.visible) c.resume();
        else if (!entry.isIntersecting) c.pause();
      });
    }, { threshold: [0, 0.25] });
    controllers.forEach((c) => observer.observe(c.video));
  }
  document.addEventListener('visibilitychange', () => {
    controllers.forEach((c) => (document.visibilityState === 'hidden' ? c.pause() : c.resume()));
  });
  onMediaChange(reducedMotionQuery, () => controllers.forEach((c) => {
    if (!c.userPlay && !autoplayAllowed()) c.pause(); else c.resume();
  }));
}

/* Progressive motion: content stays visible without JS; animations never persist styles */
function initMotion() {
  const headings = $$('[data-heading-reveal]');
  const blocks = $$('[data-reveal]').filter((el) => !el.hasAttribute('data-heading-reveal'));
  if (!headings.length && !blocks.length) return;
  if (prefersReducedMotion() || typeof Element.prototype.animate !== 'function' || !('IntersectionObserver' in window)) return;
  const enter = (el, distance, delay) => {
    try {
      el.animate(
        [{ opacity: 0, transform: `translate3d(0, ${distance}px, 0)` }, { opacity: 1, transform: 'none' }],
        { duration: 720, delay, easing: 'cubic-bezier(0.2, 0.7, 0.2, 1)', fill: 'backwards' },
      );
    } catch { /* decorative only */ }
  };
  const seen = new WeakSet();
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const el = entry.target;
      const firstReport = !seen.has(el);
      seen.add(el);
      if (!entry.isIntersecting) return;
      observer.unobserve(el);
      if (prefersReducedMotion()) return;
      if (el.hasAttribute('data-heading-reveal')) {
        const lines = $$('[data-line]', el);
        (lines.length ? lines : [el]).forEach((line, i) => enter(line, line.closest('.line-mask') ? 100 : 28, i * 90));
      } else if (!firstReport) {
        enter(el, 24, 0); // blocks already on screen at load are left untouched
      }
    });
  }, { threshold: 0 });
  headings.forEach((el) => observer.observe(el));
  blocks.forEach((el) => observer.observe(el));
}

/* Language link: carry only allow-listed inquiry preselections */
function initLanguageLinks() {
  const links = $$('[data-language-link]');
  if (!links.length) return;
  const root = $('[data-inquiry-form]');
  const select = root ? $('select[name="service"]', root) : null;
  const known = select ? Array.from(select.options).filter(option => option.value) : [];
  const update = () => {
    const params = new URLSearchParams(window.location.search);
    const checked = root ? $('input[name="projectType"]:checked', root) : null;
    const type = root ? (checked ? checked.value : '') : params.get('type');
    const service = root ? (select ? select.value : '') : params.get('service');
    const kept = new URLSearchParams();
    if (PROJECT_TYPES.includes(type)) kept.set('type', type);
    const allowedService = root
      ? known.some(option => option.value === service && !option.disabled)
      : service && /^[a-z0-9-]{1,60}$/.test(service);
    if (service && allowedService) kept.set('service', service);
    links.forEach((link) => {
      try {
        const url = new URL(link.getAttribute('href') || '', window.location.href);
        if (url.origin !== window.location.origin) return;
        url.search = kept.toString();
        link.setAttribute('href', `${url.pathname}${url.search}${url.hash}`);
      } catch { /* keep the server-rendered link */ }
    });
  };
  update();
  if (root) {
    // Inquiry handlers run first, including clearing the fields on completion/reset.
    root.addEventListener('change', update);
    root.addEventListener('click', update);
    window.addEventListener('pageshow', update);
  }
}

function start() {
  const components = { initMobileNav, initCookies, initInquiry, initCatalog, initFilms, initHomeMedia, initMotion, initLanguageLinks };
  Object.entries(components).forEach(([name, init]) => {
    try { init(); } catch (error) { console.error(`ACCP: ${name} failed to start`, error); } // runs before any user input
  });
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true });
else start();
