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
  const sources = video ? $$('source[data-src]', video) : [];
  const urls = sources.map((source) => localUrl(source.dataset.src));
  if (!video || !sources.length || urls.some((url) => !url)) return; // poster stays as the static image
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
        sources.forEach((source, i) => { source.src = urls[i]; });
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
  video.addEventListener('error', fail);
  sources[sources.length - 1].addEventListener('error', fail); // fires once every source has failed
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
const CAROUSEL_LABELS = {
  commercial: { pause: ['Pause commercial images', 'Pausar imágenes comerciales'], play: ['Play commercial images', 'Reproducir imágenes comerciales'] },
  residential: { pause: ['Pause residential images', 'Pausar imágenes residenciales'], play: ['Play residential images', 'Reproducir imágenes residenciales'] },
};

function initCarousel(article) {
  const labels = CAROUSEL_LABELS[article.dataset.kind];
  const slides = $$('.pathway-slides img[data-slide]', article);
  if (!labels || slides.length < 2) return;
  const link = $('a.pathway-link', article);
  const toggle = $('button[data-rotation-toggle]', article);
  const next = $('button[data-next-slide]', article);
  const playIcon = toggle && $('[data-play-icon]', toggle);
  const pauseIcon = toggle && $('[data-pause-icon]', toggle);
  const parsed = Number(article.dataset.interval);
  const interval = Number.isFinite(parsed) && parsed > 0 ? Math.min(Math.max(parsed, 2000), 60000) : 6500;
  const ready = new WeakSet();
  const broken = new WeakSet();
  const pending = new Map();
  let index = Math.max(0, slides.findIndex((img) => img.classList.contains('is-active')));
  let intent = hasObserver ? 'auto' : 'pause'; // 'auto' | 'play' | 'pause'
  let inView = !hasObserver;
  let hovered = false;
  let focused = false;
  let override = false; // explicit Play outranks hover/focus until both have left
  let timer = 0; // the single timeout: rotation delay or load watchdog
  let request = 0;
  let busy = false;
  let retired = false;

  slides.forEach((img, i) => img.classList.toggle('is-active', i === index));

  const running = () => intent === 'play' || (intent === 'auto' && motionAllowed());
  const canAuto = () => !retired && running() && inView && pageVisible() && (override || (!hovered && !focused));
  const clearTimer = () => { if (timer) clearTimeout(timer); timer = 0; };
  const candidate = () => {
    for (let step = 1; step < slides.length; step += 1) {
      const i = (index + step) % slides.length;
      if (!broken.has(slides[i])) return i;
    }
    return -1;
  };
  const prepare = (img) => {
    if (ready.has(img)) return Promise.resolve(true);
    if (broken.has(img)) return Promise.resolve(false);
    if (!pending.has(img)) {
      pending.set(img, new Promise((resolve) => {
        const settle = () => resolve(img.naturalWidth > 0);
        const wait = () => {
          if (img.complete) { settle(); return; }
          img.addEventListener('load', settle, { once: true });
          img.addEventListener('error', settle, { once: true });
        };
        if (!img.getAttribute('src')) {
          const url = localUrl(img.dataset.src);
          if (!url) { resolve(false); return; }
          img.loading = 'eager';
          img.src = url;
        }
        if (typeof img.decode === 'function') img.decode().then(() => resolve(true), wait);
        else wait();
      }).then((ok) => {
        pending.delete(img);
        (ok ? ready : broken).add(img);
        return ok;
      }));
    }
    return pending.get(img);
  };
  const show = (i) => {
    slides[index].classList.remove('is-active');
    slides[i].classList.add('is-active');
    index = i;
  };
  const syncToggle = () => {
    if (!toggle) return;
    const on = running();
    const text = t(...(on ? labels.pause : labels.play));
    toggle.setAttribute('aria-label', text);
    toggle.title = text;
    if (playIcon) playIcon.hidden = on;
    if (pauseIcon) pauseIcon.hidden = !on;
  };
  const retire = () => {
    // No other slide can load: keep the current photo and remove controls that would do nothing.
    const hadFocus = [toggle, next].includes(document.activeElement);
    retired = true;
    busy = false;
    request += 1;
    clearTimer();
    [toggle, next].forEach((button) => { if (button) button.hidden = true; });
    if (hadFocus && link) link.focus({ preventScroll: true });
  };
  const schedule = () => {
    if (busy) return;
    clearTimer();
    if (!canAuto()) return;
    const upcoming = candidate();
    if (upcoming < 0) { retire(); return; }
    prepare(slides[upcoming]); // warm the next image during the interval
    timer = setTimeout(() => { timer = 0; advance(false); }, interval);
  };
  const advance = (byUser) => {
    if (retired) return;
    const target = candidate();
    if (target < 0) { retire(); return; }
    const id = ++request; // supersedes any pending transition
    clearTimer();
    busy = true;
    timer = setTimeout(() => {
      timer = 0;
      request += 1;
      busy = false;
      broken.add(slides[target]);
      pending.delete(slides[target]);
      schedule();
    }, LOAD_TIMEOUT);
    prepare(slides[target]).then((ok) => {
      if (id !== request) return;
      clearTimer();
      busy = false;
      const allowed = byUser || canAuto();
      if (!ok && allowed) { advance(byUser); return; } // bounded: each failure is marked broken
      if (ok && allowed) show(target);
      schedule();
    });
  };

  if (toggle) toggle.addEventListener('click', () => {
    intent = running() ? 'pause' : 'play';
    override = intent === 'play';
    syncToggle();
    schedule();
  });
  if (next) next.addEventListener('click', () => advance(true));
  article.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'touch') return;
    hovered = true;
    schedule();
  });
  article.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'touch') return;
    hovered = false;
    if (!focused) override = false;
    schedule();
  });
  article.addEventListener('focusin', () => {
    if (!focused) override = false; // a new entry from elsewhere pauses again
    focused = true;
    schedule();
  });
  article.addEventListener('focusout', (event) => {
    if (article.contains(event.relatedTarget)) return;
    if (!event.relatedTarget && article.contains(document.activeElement)) return; // window blur, focus stays here
    focused = false;
    if (!hovered) override = false;
    schedule();
  });
  observe(article, (intersecting, visible) => { inView = visible; schedule(); });
  onEnvironment(() => { syncToggle(); schedule(); }, () => { if (!motionAllowed() && intent === 'play') intent = 'auto'; });
  syncToggle();
  [toggle, next].forEach((button) => { if (button) { button.type = 'button'; button.hidden = false; } });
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
