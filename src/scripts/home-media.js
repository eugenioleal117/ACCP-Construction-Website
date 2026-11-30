// ACCP homepage media: silent hero timelapse and pathway image rotation.
// Same-origin media only; no tracking, storage or announcements of automatic changes.

const t = (en, es) => (document.body && document.body.dataset.lang === 'es' ? es : en);
const $ = (selector, root) => root.querySelector(selector);
const $$ = (selector, root) => Array.from(root.querySelectorAll(selector));
const reducedQuery = typeof window.matchMedia === 'function' ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
const connection = navigator.connection || null;
const motionAllowed = () => !(reducedQuery && reducedQuery.matches) && !(connection && connection.saveData === true);
const pageVisible = () => document.visibilityState !== 'hidden';
const hasObserver = 'IntersectionObserver' in window;
const VISIBLE_RATIO = 0.2;
const LOAD_TIMEOUT = 12000;
const wired = new WeakSet();

const onChange = (target, fn) => {
  if (!target) return;
  if (typeof target.addEventListener === 'function') target.addEventListener('change', fn);
  else if (typeof target.addListener === 'function') target.addListener(fn);
};
const onEnvironment = (fn, resetPreference = () => {}) => {
  const settingsChanged = () => { resetPreference(); fn(); };
  onChange(reducedQuery, settingsChanged);
  onChange(connection, settingsChanged);
  document.addEventListener('visibilitychange', fn);
};
const observe = (el, fn) => {
  if (!hasObserver) return;
  const observer = new IntersectionObserver((entries) => {
    const entry = entries[entries.length - 1];
    fn(entry.isIntersecting, entry.isIntersecting && entry.intersectionRatio >= VISIBLE_RATIO);
  }, { threshold: [0, VISIBLE_RATIO] });
  observer.observe(el);
};
const localUrl = (value) => {
  if (!value) return '';
  try {
    const url = new URL(value, document.baseURI);
    return url.origin === window.location.origin ? url.href : '';
  } catch {
    return '';
  }
};

/* Hero timelapse */
function initHero(section) {
  const video = $('video[data-hero-video]', section);
  const url = video && localUrl(video.dataset.src);
  if (!video || !url) return; // poster stays as the static image
  const button = $('button[data-hero-toggle]', section);
  const label = button && $('[data-video-label]', button);
  const playIcon = button && $('[data-play-icon]', button);
  const pauseIcon = button && $('[data-pause-icon]', button);
  let intent = 'auto'; // 'auto' | 'play' | 'pause'
  let inView = !hasObserver; // without an observer only explicit play is possible
  let autoView = false;
  let loaded = false;
  let failed = false;
  let attempt = 0;

  video.autoplay = false;
  video.muted = true;
  video.playsInline = true;

  const playing = () => !failed && !video.paused && !video.ended;
  const sync = () => {
    if (!button) return;
    const on = playing();
    const text = on ? t('Pause background video', 'Pausar video de fondo') : t('Play background video', 'Reproducir video de fondo');
    if (label) label.textContent = text;
    if (!label || button.hasAttribute('aria-label')) button.setAttribute('aria-label', text);
    if (playIcon) playIcon.hidden = on;
    if (pauseIcon) pauseIcon.hidden = !on;
  };
  const pause = () => {
    attempt += 1; // invalidates any pending play rejection
    if (!video.paused) video.pause();
  };
  const play = () => {
    if (!video.paused) return;
    const id = ++attempt;
    let result;
    try {
      if (!loaded) {
        loaded = true;
        video.src = url;
        video.load();
      }
      result = video.play();
    } catch {
      sync();
      return;
    }
    if (result && typeof result.catch === 'function') result.catch(() => {
      if (id !== attempt) return;
      if (!video.paused) video.pause(); // some failures reject without reverting `paused`
      sync();
    });
  };
  const fail = () => {
    failed = true;
    pause();
    sync();
    if (button) button.hidden = true; // poster is left untouched
  };
  const update = () => {
    if (failed) return;
    const wanted = pageVisible() && (intent === 'play' ? inView : intent === 'auto' && autoView && motionAllowed());
    if (wanted) play(); else pause();
  };

  ['play', 'pause', 'ended'].forEach((type) => video.addEventListener(type, sync));
  video.addEventListener('error', () => { if (loaded) fail(); });
  if (button) button.addEventListener('click', () => {
    if (failed) return;
    if (playing()) intent = 'pause';
    else { intent = 'play'; inView = true; } // the button is on screen when pressed; the observer corrects later
    update();
  });
  observe(section, (intersecting, visible) => { inView = intersecting; autoView = visible; update(); });
  onEnvironment(update, () => { if (!motionAllowed() && intent === 'play') intent = 'auto'; });
  sync();
  if (button) { button.type = 'button'; button.hidden = false; }
}

/* Pathway image rotation */
function initCarousel(article) {
  const slides = $$('.pathway-slides img[data-slide]', article);
  const link = $('a.pathway-link', article);
  const prev = $('button[data-prev-slide]', article);
  const next = $('button[data-next-slide]', article);
  if (slides.length < 2 || !prev || !next) return; // markup keeps the first photo and the link
  const buttons = [prev, next];
  const parsed = Number(article.dataset.interval);
  const interval = Number.isFinite(parsed) && parsed > 0 ? Math.min(Math.max(parsed, 2000), 60000) : 6000;
  const ready = new WeakSet();
  const broken = new WeakSet();
  const pending = new Map();
  let index = Math.max(0, slides.findIndex((img) => img.classList.contains('is-active')));
  let inView = false; // autoplay needs a confirmed 20% view; without an observer only the arrows work
  let pointerFocus = false; // fallback where :focus-visible is unsupported
  let timer = 0; // the single timeout: rotation delay or load watchdog
  let request = 0;
  let busy = false;
  let retired = false;

  const keyboardFocus = () => {
    if (pointerFocus) return false;
    const el = document.activeElement;
    if (!el || el === article || !article.contains(el)) return false;
    try { return el.matches(':focus-visible'); } catch { return !pointerFocus; }
  };
  const canAuto = () => !retired && article.isConnected !== false && inView && pageVisible() && motionAllowed() && !keyboardFocus();
  const clearTimer = () => { if (timer) clearTimeout(timer); timer = 0; };
  const candidate = (dir) => {
    for (let step = 1; step < slides.length; step += 1) {
      const i = (((index + dir * step) % slides.length) + slides.length) % slides.length;
      if (!broken.has(slides[i])) return i;
    }
    return -1;
  };
  const prepare = (img) => {
    if (ready.has(img)) return Promise.resolve(true);
    if (broken.has(img)) return Promise.resolve(false);
    if (pending.has(img)) return pending.get(img);
    const job = new Promise((resolve) => {
      const settle = () => resolve(img.naturalWidth > 0);
      const wait = () => {
        if (img.complete) { settle(); return; }
        img.addEventListener('load', settle, { once: true });
        img.addEventListener('error', settle, { once: true });
      };
      img.loading = 'eager';
      if (!img.getAttribute('src')) img.src = localUrl(img.dataset.src);
      if (typeof img.decode === 'function') img.decode().then(() => resolve(true), wait);
      else wait();
    }).catch(() => false).then((ok) => {
      if (pending.get(img) === job) pending.delete(img); // a watchdog may already have replaced it
      if (ok) { broken.delete(img); ready.add(img); } else { ready.delete(img); broken.add(img); }
      if (ok && retired) revive(); // a late success restores the arrows
      return ok;
    });
    pending.set(img, job);
    return job;
  };
  const show = (i) => {
    slides[index].classList.remove('is-active');
    slides[i].classList.add('is-active');
    index = i;
  };
  const setControls = (on) => buttons.forEach((button) => { button.hidden = !on; });
  const retire = () => {
    // No other slide can load: keep the current photo and remove arrows that would do nothing.
    const hadFocus = buttons.includes(document.activeElement);
    retired = true;
    busy = false;
    request += 1;
    clearTimer();
    setControls(false);
    if (hadFocus && link) link.focus({ preventScroll: true });
  };
  const revive = () => { retired = false; setControls(true); schedule(); };
  const schedule = () => { // starts a fresh interval
    if (busy) return;
    clearTimer();
    const upcoming = candidate(1);
    if (upcoming < 0) { retire(); return; }
    if (!canAuto()) return;
    prepare(slides[upcoming]); // warm the next image during the interval
    timer = setTimeout(() => { timer = 0; advance(1, false); }, interval);
  };
  const sync = () => { // re-checks conditions without restarting a running interval
    if (busy) return;
    if (!canAuto()) clearTimer();
    else if (!timer) schedule();
  };
  const advance = (dir, byUser) => {
    if (retired) return;
    const target = candidate(dir);
    if (target < 0) { retire(); return; }
    const id = ++request; // supersedes any pending transition, including the opposite direction
    const img = slides[target];
    clearTimer();
    busy = true;
    timer = setTimeout(() => { // stalled load or decode: give up on this slide, keep the current one
      timer = 0;
      request += 1;
      busy = false;
      pending.delete(img);
      broken.add(img);
      schedule();
    }, LOAD_TIMEOUT);
    prepare(img).then((ok) => {
      if (id !== request) return;
      clearTimer();
      busy = false;
      const allowed = byUser || canAuto();
      if (!ok && allowed) { advance(dir, byUser); return; } // bounded: each failure is marked broken
      if (ok && allowed) show(target);
      schedule();
    });
  };

  slides.forEach((img, i) => {
    img.classList.toggle('is-active', i === index);
    if (i !== index && !img.getAttribute('src') && !localUrl(img.dataset.src)) broken.add(img);
    img.addEventListener('error', () => { ready.delete(img); broken.add(img); });
    img.addEventListener('load', () => { ready.delete(img); if (broken.delete(img) && retired) revive(); });
  });
  if (candidate(1) < 0) return; // no usable alternative: static photo, arrows stay hidden

  prev.addEventListener('click', () => advance(-1, true));
  next.addEventListener('click', () => advance(1, true));
  article.addEventListener('pointerdown', () => { pointerFocus = true; sync(); });
  article.addEventListener('keydown', () => { pointerFocus = false; sync(); });
  article.addEventListener('keyup', sync); // a key press can turn pointer focus into :focus-visible
  article.addEventListener('focusin', sync);
  article.addEventListener('focusout', (event) => {
    if (!article.contains(event.relatedTarget) && !article.contains(document.activeElement)) pointerFocus = false;
    queueMicrotask(sync); // allow the destination to receive focus before checking it
  });
  observe(article, (intersecting, visible) => { inView = visible; sync(); });
  onEnvironment(sync);
  buttons.forEach((button) => { button.type = 'button'; button.hidden = false; });
  sync();
}

export function initHomeMedia() {
  const run = (name, el, init) => {
    if (wired.has(el)) return;
    wired.add(el);
    try { init(el); } catch (error) { console.error(`ACCP: ${name} failed to start`, error); }
  };
  $$('section[data-hero-film]', document).forEach((el) => run('hero film', el, initHero));
  $$('article[data-pathway-carousel]', document).forEach((el) => run('pathway carousel', el, initCarousel));
}
