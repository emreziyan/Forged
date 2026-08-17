// FORGED ATHLETES — site interactivity
// Fill in real behavior below; each section is stubbed with a sensible default.

document.addEventListener('DOMContentLoaded', () => {

  // ---- Nav CTA / hero buttons: open the contact modal ----
  const ctaButtons = document.querySelectorAll('.btn, #abJoinBtn');
  const modal = document.getElementById('contactModal');
  const modalCard = modal ? modal.querySelector('.cm-card') : null;
  const form = document.getElementById('cmForm');

  if (modal && modalCard && form) {
    function openModal() {
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
      const firstField = form.querySelector('input, select, textarea');
      if (firstField) firstField.focus();
    }
    function closeModal() {
      modal.classList.remove('open');
      modal.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
      // Wait for the close transition to finish before resetting state, so
      // the form doesn't visibly flash back to its empty state mid-fade.
      window.setTimeout(() => {
        modalCard.classList.remove('submitted');
        form.reset();
      }, 300);
    }

    ctaButtons.forEach((btn) => btn.addEventListener('click', openModal));

    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.getElementById('cmClose').addEventListener('click', closeModal);
    document.getElementById('cmClose2').addEventListener('click', closeModal);
    document.getElementById('cmNext').addEventListener('click', closeModal);
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      // TODO: wire up to a real submission endpoint.
      modalCard.classList.add('submitted');
    });
  }

});

// ---- Topbar search: click the icon to slide a field out sideways ----
(() => {
  const wrap = document.getElementById('searchWrap');
  const btn = document.getElementById('searchBtn');
  const field = document.getElementById('searchField');
  if (!wrap || !btn || !field) return;

  function setOpen(open) {
    wrap.classList.toggle('open', open);
    btn.setAttribute('aria-expanded', String(open));
    field.tabIndex = open ? 0 : -1;
    if (open) {
      // Wait for the width transition so focus doesn't yank the page
      // sideways to reveal a field that's still animating into view.
      window.setTimeout(() => field.focus(), 350);
    } else {
      field.blur();
    }
  }

  btn.addEventListener('click', () => {
    setOpen(btn.getAttribute('aria-expanded') !== 'true');
  });

  document.addEventListener('click', (e) => {
    if (wrap.classList.contains('open') && !wrap.contains(e.target)) setOpen(false);
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && wrap.classList.contains('open')) setOpen(false);
  });
})();

// ---- Fullscreen nav overlay: burger toggle ----
(() => {
  const burger = document.getElementById('burgerBtn');
  const overlay = document.getElementById('navOverlay');
  const topbar = document.querySelector('.topbar');
  if (!burger || !overlay) return;

  function setOpen(open) {
    burger.setAttribute('aria-expanded', String(open));
    overlay.classList.toggle('open', open);
    overlay.setAttribute('aria-hidden', String(!open));
    if (topbar) topbar.classList.toggle('nav-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }

  burger.addEventListener('click', () => {
    setOpen(burger.getAttribute('aria-expanded') !== 'true');
  });

  // Plain links (top-level + submenu items) close the whole overlay; the
  // parent toggle button expands/collapses its submenu in place instead.
  overlay.querySelectorAll('.nav-overlay__link:not(.nav-overlay__parent), .nav-overlay__sublink').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  overlay.querySelectorAll('.nav-overlay__parent').forEach((parent) => {
    const item = parent.closest('.nav-overlay__item');
    parent.addEventListener('click', () => {
      const expand = parent.getAttribute('aria-expanded') !== 'true';
      parent.setAttribute('aria-expanded', String(expand));
      if (item) item.classList.toggle('expanded', expand);
    });
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setOpen(false);
  });
})();

// ---- Fullscreen nav overlay: hover-linked portrait ----
// Two stacked layers crossfade on hover instead of swapping background-image
// directly, since browsers can't transition between two image URLs.
(() => {
  const imageBox = document.getElementById('navImage');
  if (!imageBox) return;

  const layers = Array.from(imageBox.querySelectorAll('.nav-overlay__image-layer'));
  if (layers.length < 2) return;

  let activeIndex = 0; 
  let currentSrc = null;

  function showImage(src) {
    if (!src || src === currentSrc) return;
    currentSrc = src;
    const nextIndex = 1 - activeIndex;
    const nextLayer = layers[nextIndex];
    nextLayer.style.backgroundImage = `url('${src}')`;
    void nextLayer.offsetWidth; // flush so the opacity transition actually runs
    layers[activeIndex].classList.remove('visible');
    nextLayer.classList.add('visible');
    activeIndex = nextIndex;
  }

  const hoverTargets = document.querySelectorAll('#navOverlay [data-image]');
  hoverTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => showImage(el.dataset.image));
  });

  if (hoverTargets[0]) showImage(hoverTargets[0].dataset.image);
})();

// ---- Slight scroll parallax on photo/video backdrops ----
// Cosmetic only: on scroll (passive listener, rAF-throttled) each layer's
// distance from viewport-center is written into a CSS custom property that
// `transform: translateY(...)` reads in style.css. It only ever touches
// `transform`, so it can't force layout/reflow or block/hijack native scroll.
(() => {
  const layers = [];
  const addLayer = (el, amount, prop) => { if (el) layers.push({ el, amount, prop }); };

  addLayer(document.querySelector('.hero-left .bg-video'), 36, '--px-y');
  addLayer(document.querySelector('.rm-photo'), 26, '--px-y');
  addLayer(document.querySelector('.rm-glow'), 26, '--px-y');
  addLayer(document.querySelector('.rm-lights'), 26, '--px-y');
  document.querySelectorAll('.gpanel__media').forEach((el) => addLayer(el, 20, '--gp-py'));
  // Same treatment on the other pages' hero/feature photos (about.html,
  // detail.html, case-study.html) — each is a no-op here on pages where the
  // element doesn't exist.
  addLayer(document.querySelector('.ab-showcase__main img'), 12, '--ab-hero-py');
  addLayer(document.querySelector('.dp-media'), 14, '--dp-media-py');
  addLayer(document.querySelector('.cs-meta-photo'), 10, '--cs-photo-py');

  if (!layers.length) return;

  let ticking = false;
  function update() {
    const vh = window.innerHeight;
    layers.forEach(({ el, amount, prop }) => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const progress = Math.max(-1, Math.min(1, (center - vh / 2) / vh));
      el.style.setProperty(prop, `${(progress * amount).toFixed(1)}px`);
    });
    ticking = false;
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  update();
})();

// ---- Delayed parallax on the biggest headline text ----
// Same idea as the photo/video parallax above, but each frame eases toward
// the scroll-computed target instead of snapping to it, reading as a slight
// trailing delay. Amplitude is kept small relative to each element's own
// spacing (well under its margin/padding) so it can never overlap
// neighboring text or push past its section — transform-only, so it still
// can't affect layout or scroll.
(() => {
  const items = [];
  // `prop`, if given, writes a CSS custom property instead of the transform
  // directly — for elements (like the tooltip) whose own stylesheet rules
  // already animate `transform` (e.g. its click-swap slide) and need to
  // compose with this rather than have it overwritten.
  const addItem = (el, amount, prop) => { if (el) items.push({ el, amount, prop, current: 0, target: 0 }); };

  addItem(document.querySelector('.hero-left h1'), 26);
  addItem(document.querySelector('.quote p'), 22);
  addItem(document.querySelector('.contact h2'), 18);
  addItem(document.getElementById('rmTooltipPhase'), 16, '--tt-py');
  // Same delayed-follow treatment on each other page's primary hero heading.
  addItem(document.querySelector('.ab-hero__title'), 14);
  addItem(document.getElementById('fdHeroTitle'), 14);
  addItem(document.querySelector('.cs-headline'), 14);
  // ...and on detail.html's secondary section headlines, at a smaller
  // amplitude so the effect graduates down the page rather than every
  // heading moving as much as the hero.
  addItem(document.getElementById('fdStatementTitle'), 9);
  addItem(document.getElementById('fdActionsTitle'), 9);
  addItem(document.getElementById('fdFilmTitle'), 9);
  addItem(document.getElementById('fdSessionsTitle'), 9);

  if (!items.length) return;

  const LERP = 0.07;
  let rafId = null;

  function tick() {
    let stillMoving = false;
    items.forEach((item) => {
      const delta = item.target - item.current;
      if (Math.abs(delta) > 0.05) {
        item.current += delta * LERP;
        stillMoving = true;
      } else {
        item.current = item.target;
      }
      const px = `${item.current.toFixed(2)}px`;
      if (item.prop) item.el.style.setProperty(item.prop, px);
      else item.el.style.transform = `translateY(${px})`;
    });
    rafId = stillMoving ? requestAnimationFrame(tick) : null;
  }

  function computeTargets() {
    const vh = window.innerHeight;
    items.forEach((item) => {
      const rect = item.el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const progress = Math.max(-1, Math.min(1, (center - vh / 2) / vh));
      item.target = progress * item.amount;
    });
    if (!rafId) rafId = requestAnimationFrame(tick);
  }

  window.addEventListener('scroll', computeTargets, { passive: true });
  window.addEventListener('resize', computeTargets, { passive: true });
  computeTargets();
})();

// ---- Scroll reveal: fade + rise elements in the first time they enter view ----
// Deliberately a different mechanism than the two parallax effects above,
// chosen for cost: those run a scroll/resize listener for as long as the
// page is open, which makes sense for a handful of always-drifting hero
// elements but wouldn't scale to every secondary text block on the page.
// IntersectionObserver instead only fires on real visibility changes (no
// per-frame math), and each element unobserves itself the moment it
// reveals — so this stays cheap regardless of how many `.reveal` elements
// exist, and adds nothing to initial load (elements already in the DOM,
// this only toggles a class post-paint). Opt in per-element via the
// `.reveal` class rather than a hardcoded selector list, so any page can
// use it.
(() => {
  const els = document.querySelectorAll('.reveal');
  if (!els.length) return;

  // No support, or the visitor asked for less motion: show everything as-is
  // rather than leaving it stuck invisible.
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduceMotion) {
    els.forEach((el) => el.classList.add('in-view'));
    return;
  }

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    });
  }, { threshold: 0.2, rootMargin: '0px 0px -8% 0px' });

  els.forEach((el) => io.observe(el));
})();

// ---- Official race route: checkpoint markers + scrubber ----
(() => {
  const map = document.getElementById('routeMap');
  if (!map) return;

  const markers = Array.from(map.querySelectorAll('.rm-marker'));
  const tooltip = {
    idx: document.getElementById('rmTooltipIdx'),
    phase: document.getElementById('rmTooltipPhase'),
    week: document.getElementById('rmTooltipWeek'),
    desc: document.getElementById('rmTooltipDesc'),
  };
  const scrubberFill = document.getElementById('rmScrubberFill');
  const ticksWrap = document.getElementById('rmTicks');
  const totalCheckpoints = markers.length;

  // Build one tick for each checkpoint, following the route's visible
  // numbering from pin 01 at the start to pin 05 at the finish.
  const tickEls = [];
  for (let checkpoint = 1; checkpoint <= totalCheckpoints; checkpoint++) {
    const tick = document.createElement('span');
    tick.dataset.checkpoint = checkpoint;
    tick.addEventListener('click', () => {
      const target = markers[markers.length - checkpoint];
      if (target) activateMarker(target);
    });
    ticksWrap.appendChild(tick);
    tickEls.push(tick);
  }

  const tooltipEls = [tooltip.idx, tooltip.phase, tooltip.week, tooltip.desc];

  // Two stacked layers crossfade instead of swapping background-image
  // directly on one element, since browsers can't transition between two
  // image URLs — same technique as the nav overlay's hover-linked portrait.
  const photoLayers = Array.from(map.querySelectorAll('.rm-photo-layer'));
  let activePhotoIndex = 0;
  function setPhoto(src) {
    if (photoLayers.length < 2) return;
    const nextIndex = 1 - activePhotoIndex;
    const nextLayer = photoLayers[nextIndex];
    nextLayer.style.backgroundImage = `url('${src}')`;
    void nextLayer.offsetWidth; // flush so the opacity transition actually runs
    photoLayers[activePhotoIndex].classList.remove('visible');
    nextLayer.classList.add('visible');
    activePhotoIndex = nextIndex;
  }

  // Seven route photos (map-1.jpg..map-7.jpg) show progressively more of the
  // red route line drawn in. map-1 is the page's default/at-rest state (set
  // in CSS, before any marker is clicked). The line itself is drawn
  // geographically starting at the Start Line marker (idx 4, bottom-right
  // at the stadium, pin "01") and finishing at the Finish Trail marker (idx 0,
  // by the tower, pin "05") — the reverse of marker DOM order — so clicking
  // pin "01" shows map-2.jpg, pin "02/06" shows map-3.jpg, and so on up to
  // pin "05" showing map-6.jpg. Reuses the same seq (5 - idx) as the
  // tooltip counter and scrubber fill below, just offset by one.
  function activateMarker(marker, { updatePhoto = true } = {}) {
    markers.forEach((m) => m.classList.remove('active'));
    marker.classList.add('active');

    const { idx, phase, week, desc } = marker.dataset;

    if (updatePhoto) {
      setPhoto(`assets/images/map-${6 - Number(idx)}.jpg`);
    }

    // Fade/slide the tooltip text out, swap it, then fade it back in —
    // same swap transition used by the explore-band carousel.
    tooltipEls.forEach((el) => el.classList.add('rm-swapping'));

    window.setTimeout(() => {
      // Matches the reversed pin numbering (rm-idx spans: 05,04,03,02/06,01
      // for markers 0-4) rather than DOM order, so the tooltip's counter
      // always agrees with whichever pin number is showing on the map.
      tooltip.idx.textContent = `/ ${String(5 - Number(idx)).padStart(2, '0')}`;
      tooltip.phase.textContent = phase;
      tooltip.week.textContent = week;
      tooltip.desc.textContent = desc;

      void tooltip.desc.offsetWidth;
      tooltipEls.forEach((el) => el.classList.remove('rm-swapping'));
    }, 360);

    // Move the scrubber fill and highlight every checkpoint reached so far.
    const seq = 5 - Number(idx);
    const pct = (seq / totalCheckpoints) * 100;
    scrubberFill.style.width = `${pct}%`;

    tickEls.forEach((t) => {
      const checkpoint = Number(t.dataset.checkpoint);
      t.classList.toggle('active', checkpoint <= seq);
    });
  }

  markers.forEach((marker) => {
    marker.addEventListener('click', () => activateMarker(marker));
  });

  // Initialize on whichever marker is marked active in the HTML (pin "01",
  // the start line) rather than assuming DOM order — leaves the photo at its
  // map-1.jpg default rather than immediately jumping to map-2.jpg.
  const initialMarker = markers.find((m) => m.classList.contains('active')) || markers[0];
  if (initialMarker) activateMarker(initialMarker, { updatePhoto: false });
})();

// ---- Race route map: ambient glow + twinkling city-light dots ----
(() => {
  const map = document.getElementById('routeMap');
  if (!map) return;

  // City block is roughly 47–96% / 10–85% of the photo — steers clear of
  // the water and the masked fade on the left edge.
  const CITY_LEFT = 47;
  const CITY_WIDTH = 49;
  const CITY_TOP = 10;
  const CITY_HEIGHT = 75;

  // A handful of large, heavily blurred warm patches over the densest
  // parts of the skyline, so the city reads as glowing overall rather
  // than only where individual light dots sit.
  const GLOW_SPOTS = [
    { left: 58, top: 30, w: 26, h: 20, color: '255,190,120', a: 0.26 },
    { left: 75, top: 55, w: 22, h: 18, color: '255,205,140', a: 0.2 },
    { left: 60, top: 68, w: 20, h: 16, color: '255,200,130', a: 0.18 },
    { left: 88, top: 40, w: 18, h: 16, color: '255,180,110', a: 0.19 },
  ];
  const glow = document.createElement('div');
  glow.className = 'rm-glow';
  glow.style.background = GLOW_SPOTS
    .map((s) => `radial-gradient(${s.w}rem ${s.h}rem at ${s.left}% ${s.top}%, rgba(${s.color},${s.a}), transparent 70%)`)
    .join(', ');
  map.appendChild(glow);

  // Individual twinkling points — mostly warm window/streetlight tones,
  // with a few cooler and brand-red accents mixed in for variety.
  const COLORS = [
    'rgba(255,227,163,VAR)', 'rgba(255,227,163,VAR)', 'rgba(255,227,163,VAR)',
    'rgba(255,244,218,VAR)', 'rgba(255,210,140,VAR)',
    'rgba(207,232,255,VAR)',
    'rgba(232,80,50,VAR)',
  ];

  const LIGHT_COUNT = 38;
  const lights = document.createElement('div');
  lights.className = 'rm-lights';

  for (let i = 0; i < LIGHT_COUNT; i++) {
    const light = document.createElement('span');
    light.className = 'rm-light';
    const top = CITY_TOP + Math.random() * CITY_HEIGHT;
    // The coastline runs diagonally (city upper-right, water lower-left),
    // so a straight rectangular bound still lets points land in the water
    // toward the bottom. Push the left edge of the usable range further
    // right the further down the photo a light falls.
    const leftMin = CITY_LEFT + ((top - CITY_TOP) / CITY_HEIGHT) * 14;
    const left = leftMin + Math.random() * (CITY_LEFT + CITY_WIDTH - leftMin);
    const size = 0.07 + Math.random() * 0.15;
    const glowSize = size * (2 + Math.random() * 2);
    const duration = 1.6 + Math.random() * 3.4;
    const delay = -Math.random() * duration; // desyncs each light's phase
    const color = COLORS[Math.floor(Math.random() * COLORS.length)];

    light.style.left = `${left}%`;
    light.style.top = `${top}%`;
    light.style.width = `${size}rem`;
    light.style.height = `${size}rem`;
    light.style.background = color.replace('VAR', '1');
    light.style.boxShadow = `0 0 ${glowSize}rem ${color.replace('VAR', '0.95')}, 0 0 ${glowSize * 2}rem ${color.replace('VAR', '0.5')}`;
    light.style.animationDuration = `${duration}s`;
    light.style.animationDelay = `${delay}s`;
    lights.appendChild(light);
  }

  map.appendChild(lights);
})();

// ---- Explore band: card carousel (3 slides, dot nav + autoplay) ----
(() => {
  const ebBand = document.querySelector('.explore-band');
  const ebMain = document.querySelector('.eb-main');
  if (!ebBand || !ebMain) return;

  const numEl = ebBand.querySelector('.eb-num');
  const titleEl = ebMain.querySelector('.eb-head h2');
  const colsEl = ebMain.querySelector('.eb-cols');
  const dots = Array.from(ebMain.querySelectorAll('.eb-dots .dot'));

  const slides = [
    {
      title: 'Discover the race',
      cols: [
        { label: 'Format', val: '2 days<br>1 combined time' },
        { label: 'Day one', val: 'Toronto city stage<br>Road, crowds & climbs' },
        { label: 'Day two', val: 'Country stage<br>Trail, distance & terrain' },
      ],
    },
    {
      title: 'Born in Toronto',
      cols: [
        { label: 'Founded', val: 'Student-led in 1968<br>Returned every decade' },
        { label: 'Editions', val: '6 races completed<br>6 champions crowned' },
        { label: 'Next race', val: 'The seventh edition<br>Toronto · 2028' },
      ],
    },
    {
      title: 'Prepare for both',
      cols: [
        { label: 'City speed', val: 'Road pace & efficiency<br>Climbing under control' },
        { label: 'Country strength', val: 'Distance & terrain<br>Fuel tested in training' },
        { label: 'Repeatability', val: 'Back-to-back sessions<br>Ready for morning two' },
      ],
    },
  ];

  const AUTOPLAY_MS = 5000;
  let current = 0;
  let timer = null;

  function renderSlide(i, dir) {
    const slide = slides[i];
    ebMain.style.setProperty('--eb-dir', dir);

    titleEl.classList.add('eb-swapping');
    if (numEl) numEl.classList.add('eb-swapping');
    Array.from(colsEl.children).forEach((el) => el.classList.add('eb-swapping'));

    window.setTimeout(() => {
      titleEl.textContent = slide.title;
      colsEl.innerHTML = slide.cols.map((c) => `
        <div class="eb-col eb-swapping">
          <div class="eb-col-label">${c.label}</div>
          <div class="eb-col-val">${c.val}</div>
        </div>
      `).join('');
      if (numEl) numEl.textContent = String(i + 1).padStart(2, '0');

      // Force a layout flush so the freshly-inserted .eb-col elements start
      // from their .eb-swapping (hidden/offset) state before it's removed —
      // otherwise the browser coalesces both class changes and skips the transition.
      void colsEl.offsetWidth;

      titleEl.classList.remove('eb-swapping');
      if (numEl) numEl.classList.remove('eb-swapping');
      Array.from(colsEl.children).forEach((el) => el.classList.remove('eb-swapping'));
    }, 360);

    dots.forEach((dot, di) => dot.classList.toggle('active', di === i));
    current = i;
  }

  function goTo(i, restartTimer = true) {
    const target = (i + slides.length) % slides.length;
    const forwardDist = (target - current + slides.length) % slides.length;
    const dir = forwardDist !== 0 && forwardDist <= slides.length / 2 ? 1 : -1;
    renderSlide(target, dir);
    if (restartTimer) startAutoplay();
  }

  function startAutoplay() {
    if (timer) clearInterval(timer);
    timer = setInterval(() => goTo(current + 1, false), AUTOPLAY_MS);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => goTo(i));
  });

  ebMain.addEventListener('mouseenter', () => timer && clearInterval(timer));
  ebMain.addEventListener('mouseleave', startAutoplay);

  startAutoplay();
})();

// ---- Results carousel: fanned photo carousel with caption synced to the centered card ----
(() => {
  const viewport = document.getElementById('rcViewport');
  const track = document.getElementById('rcTrack');
  if (!viewport || !track) return;

  const cards = Array.from(track.querySelectorAll('.rc-card'));
  const yearEl = document.getElementById('rcYear');
  const nameEl = document.getElementById('rcName');
  const descEl = document.getElementById('rcDesc');

  // The year/name/copy live on each card in the markup. That makes the large
  // year a true property of the portrait that is currently centered, rather
  // than a separate list that can drift out of sync with the card order.
  const slides = cards.map((card) => ({
    year: card.dataset.year,
    name: card.dataset.name,
    desc: card.dataset.desc,
    detail: card.dataset.detail || null,
  }));

  const pin = document.getElementById('results');
  const sticky = pin ? pin.querySelector('.rc-wrap') : null;
  let current = 0;
  let visualPosition = 0;
  let cardSpacing = 0;
  let cardWidth = 0;
  const previousOffsets = new Array(cards.length).fill(null);

  function measureCards() {
    cardWidth = cards[0].offsetWidth;
    cardSpacing = Math.min(cardWidth * 1.28, viewport.clientWidth * 0.28);
  }

  // This is the carousel's single geometry renderer. Scroll supplies exact
  // integer positions so every active card lands precisely at viewport
  // center. A future drag gesture can temporarily supply fractional values
  // while `.is-dragging` disables transitions, then settle to an integer.
  function renderPosition(position = visualPosition) {
    const n = cards.length;
    if (!cardSpacing) measureCards();
    visualPosition = Math.max(0, Math.min(n - 1, position));
    const wrapJumpCards = [];

    cards.forEach((card, i) => {
      // Modular distance keeps a balanced fan at both ends. The farthest
      // card is nearly transparent, so its unavoidable ring seam remains
      // outside the visible composition and never needs a forced reflow.
      let offset = i - visualPosition;
      if (offset > n / 2) offset -= n;
      if (offset < -n / 2) offset += n;
      const dist = Math.abs(offset);
      const x = offset * cardSpacing;
      const rotate = offset * 7.5;
      // The ring seam sits at the farthest position. Hiding that one card
      // prevents its modular left/right reset from ever crossing the stage
      // visibly while the selected card snaps to center.
      const opacity = dist >= 2.5 ? 0 : Math.max(0.04, 1 - dist * 0.32);
      const previousOffset = previousOffsets[i];
      const crossesWrapSeam = previousOffset !== null && Math.abs(offset - previousOffset) > n / 2;

      card.classList.toggle('rc-wrap-jump', crossesWrapSeam);
      if (crossesWrapSeam) wrapJumpCards.push(card);

      // Every portrait keeps exactly the same dimensions. Scaling side cards
      // up as they approached center made their top and bottom edges expand
      // vertically, which read as a bounce even though their center was fixed.
      card.style.transform = `translate3d(-50%, -50%, 0) translate3d(${x}px, 0, 0) rotate(${rotate}deg)`;
      card.style.opacity = String(opacity);
      card.style.zIndex = String(Math.round(100 - dist * 10));
      card.classList.toggle('active', i === current);
      previousOffsets[i] = offset;
    });

    if (wrapJumpCards.length) {
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
        wrapJumpCards.forEach((card) => card.classList.remove('rc-wrap-jump'));
      }));
    }
  }

  let swapTimer = null;
  let swapVersion = 0;

  function renderCaption(animate, direction = 1) {
    const version = ++swapVersion;
    const slide = slides[current];
    window.clearTimeout(swapTimer);
    if (!animate) {
      yearEl.className = 'condensed rc-year';
      nameEl.classList.remove('rc-swapping');
      descEl.classList.remove('rc-swapping');
      yearEl.textContent = slide.year;
      nameEl.textContent = slide.name;
      descEl.textContent = slide.desc;
      return;
    }
    const exitClass = direction > 0 ? 'rc-year-exit-next' : 'rc-year-exit-prev';
    const enterClass = direction > 0 ? 'rc-year-enter-next' : 'rc-year-enter-prev';
    yearEl.className = `condensed rc-year ${exitClass}`;
    nameEl.classList.add('rc-swapping');
    descEl.classList.add('rc-swapping');
    swapTimer = window.setTimeout(() => {
      if (version !== swapVersion) return;
      yearEl.textContent = slide.year;
      nameEl.textContent = slide.name;
      descEl.textContent = slide.desc;
      yearEl.className = `condensed rc-year ${enterClass}`;
      // Two frames let the browser paint the enter state before transitioning
      // it to rest, without a synchronous offsetWidth layout flush.
      window.requestAnimationFrame(() => window.requestAnimationFrame(() => {
        if (version === swapVersion) yearEl.className = 'condensed rc-year';
      }));
      nameEl.classList.remove('rc-swapping');
      descEl.classList.remove('rc-swapping');
    }, 280);
  }

  function setActive(i, animate = true) {
    const next = Math.max(0, Math.min(cards.length - 1, i));
    if (next === current) return;
    const direction = Math.sign(next - current) || 1;
    current = next;
    renderCaption(animate, direction);
  }

  function getIndexScrollTop(index) {
    if (!pin || !sticky) return null;
    const pinRect = pin.getBoundingClientRect();
    const isPinned = pinRect.top <= 1 && pinRect.bottom >= sticky.offsetHeight - 1;
    if (!isPinned) return null;
    const runway = Math.max(pin.offsetHeight - sticky.offsetHeight, 1);
    const pinTop = window.scrollY + pinRect.top;
    return pinTop + (index / Math.max(cards.length - 1, 1)) * runway;
  }

  function setIndexScroll(index, smooth = true) {
    const top = getIndexScrollTop(index);
    if (top === null) return false;

    if (smooth && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo({ top, behavior: 'smooth' });
      return true;
    }

    // `html { scroll-behavior: smooth }` would otherwise make even an
    // `auto` scroll animate. Temporarily override it so a drag release can
    // synchronize the sticky runway without moving the visible section.
    const root = document.documentElement;
    const previousBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo({ top, behavior: 'auto' });
    root.style.scrollBehavior = previousBehavior;
    return true;
  }

  function scrollToIndex(index) {
    const target = Math.max(0, Math.min(cards.length - 1, index));
    if (!setIndexScroll(target, true)) {
      setActive(target);
      renderPosition(target);
    }
  }

  cards.forEach((card, i) => card.addEventListener('click', () => {
    if (i === current && slides[i].detail) {
      window.location.href = slides[i].detail;
      return;
    }
    scrollToIndex(i);
  }));

  // ---- Pointer drag: direct manipulation through renderPosition() ----
  const DRAG_ARM_PX = 6;
  const DRAG_COMMIT_RATIO = 0.16;
  const DRAG_FLICK_VELOCITY = 0.55; // px per ms
  let dragState = null;
  let suppressClickUntil = 0;

  track.addEventListener('click', (e) => {
    if (performance.now() < suppressClickUntil) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);

  function onDragMove(e) {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const dx = e.clientX - dragState.startX;
    const dy = e.clientY - dragState.startY;

    if (!dragState.axis && Math.max(Math.abs(dx), Math.abs(dy)) >= DRAG_ARM_PX) {
      dragState.axis = Math.abs(dx) > Math.abs(dy) * 1.1 ? 'x' : 'y';
      if (dragState.axis === 'x') {
        track.classList.add('is-dragging');
        track.setPointerCapture?.(e.pointerId);
      }
    }

    if (dragState.axis !== 'x') return;
    e.preventDefault();

    const now = performance.now();
    const elapsed = Math.max(now - dragState.lastTime, 1);
    dragState.velocity = (e.clientX - dragState.lastX) / elapsed;
    dragState.lastX = e.clientX;
    dragState.lastTime = now;

    const rawPosition = dragState.startPosition - dx / Math.max(cardSpacing, 1);
    const minPosition = Math.max(0, dragState.startPosition - 1);
    const maxPosition = Math.min(cards.length - 1, dragState.startPosition + 1);
    renderPosition(Math.max(minPosition, Math.min(maxPosition, rawPosition)));
  }

  function finishDrag(e, cancelled = false) {
    if (!dragState || e.pointerId !== dragState.pointerId) return;
    const state = dragState;
    dragState = null;
    window.removeEventListener('pointermove', onDragMove);
    window.removeEventListener('pointerup', onDragEnd);
    window.removeEventListener('pointercancel', onDragCancel);

    const dx = e.clientX - state.startX;
    const draggedRatio = Math.abs(dx) / Math.max(cardSpacing, 1);
    const isHorizontal = state.axis === 'x';
    const releaseVelocity = performance.now() - state.lastTime > 80 ? 0 : state.velocity;

    track.classList.remove('is-dragging');
    // A vertical gesture belongs entirely to normal page scrolling. Do not
    // snap or rewrite scroll position when the carousel never claimed it.
    if (!isHorizontal) return;

    let target = state.startPosition;

    if (!cancelled &&
        (draggedRatio >= DRAG_COMMIT_RATIO || Math.abs(releaseVelocity) >= DRAG_FLICK_VELOCITY)) {
      target += dx < 0 ? 1 : -1;
    }
    target = Math.max(0, Math.min(cards.length - 1, target));

    suppressClickUntil = performance.now() + 120;

    setActive(target);
    renderPosition(target);
    setIndexScroll(target, false);
  }

  function onDragEnd(e) { finishDrag(e, false); }
  function onDragCancel(e) { finishDrag(e, true); }

  track.addEventListener('pointerdown', (e) => {
    if (dragState || !e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return;
    measureCards();
    dragState = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocity: 0,
      axis: null,
      startPosition: current,
    };
    window.addEventListener('pointermove', onDragMove, { passive: false });
    window.addEventListener('pointerup', onDragEnd);
    window.addEventListener('pointercancel', onDragCancel);
  });

  // The pin's natural scroll runway now drives the active card. No wheel
  // event is cancelled, so the browser can keep the sticky layer on its
  // compositor instead of repeatedly handing scroll ownership between the
  // page and the carousel.
  let scrollRaf = 0;
  function updateFromScroll(forceRender = false) {
    scrollRaf = 0;
    if (!pin || !sticky) return;
    if (dragState?.axis === 'x') return;
    const rect = pin.getBoundingClientRect();
    const runway = Math.max(pin.offsetHeight - sticky.offsetHeight, 1);
    const progress = Math.max(0, Math.min(1, -rect.top / runway));
    const nearest = Math.round(progress * (cards.length - 1));
    const changed = nearest !== current;
    if (changed) setActive(nearest);
    if (forceRender || changed || visualPosition !== nearest) renderPosition(nearest);
  }

  window.addEventListener('scroll', () => {
    if (!scrollRaf) scrollRaf = window.requestAnimationFrame(() => updateFromScroll());
  }, { passive: true });

  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToIndex(current + 1);
    }
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToIndex(current - 1);
    }
  });

  let resizeRaf = 0;
  window.addEventListener('resize', () => {
    if (resizeRaf) return;
    resizeRaf = window.requestAnimationFrame(() => {
      resizeRaf = 0;
      cardSpacing = 0;
      updateFromScroll(true);
    });
  }, { passive: true });

  renderPosition();
  renderCaption(false);
  updateFromScroll();
})();
