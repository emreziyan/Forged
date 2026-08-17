// FORGED ATHLETES — official runner-training service pages
// The same layout supports all five services through ?program=.
(() => {
  const PROGRAMS = {
    strength: {
      number: '01', name: 'City Speed', weeks: 'Weeks 1–3',
      headline: 'Move fast<br>without rushing',
      intro: 'Develop an efficient road pace for the opening stage without spending the legs you will need the next morning.',
      heroImage: 'assets/images/horizontal3.jpg', heroAlt: 'Two runners completing a city-speed session with Forged Athletes',
      heroCaption: 'Road phase · Week 01',
      statement: 'Build speed<br>you can control',
      statementIntro: 'The useful pace is the fastest one you can repeat while keeping Day Two intact.',
      stats: [
        ['Block length', '3', 'Three focused weeks establish threshold, road efficiency and reliable pacing.'],
        ['Frequency', '3x', 'Intervals, hill work and one controlled longer road effort each week.'],
        ['Session length', '60', 'Most coached sessions fit inside an hour, including warm-up and cooldown.'],
      ],
      actions: 'Speed with<br>a second day',
      principles: [
        ['Establish the pace', 'Testing identifies what is sustainable before harder work begins.'],
        ['Run efficiently', 'Cadence, posture and contact time are coached as the pace rises.'],
        ['Finish in control', 'Key sessions end with enough capacity to train well again.'],
      ],
      filmImage: 'assets/images/horizontal1.jpg', filmTitle: 'Road pace<br>made repeatable',
      sessions: [
        ['Threshold intervals', 'Session 01', 'Controlled road repetitions based on current fitness, not hoped-for race pace.', 'Road · 50 min', ['Individual pace bands from an opening assessment', 'Recoveries stay short enough to build control', 'Form is reviewed during the final repetitions']],
        ['City hills', 'Session 02', 'Climb with rhythm while keeping effort below the point that damages the next day.', 'Hills · 45 min', ['Shorter steps and stable posture', 'Even effort from bottom to top', 'Relaxed descents between repetitions']],
        ['Pace progression', 'Session 03', 'A continuous run that becomes gradually faster without crossing the limit.', 'Road · 60 min', ['Three planned pace changes', 'No sprint finish or unplanned surge', 'Final section matches likely Day One effort']],
        ['Corner practice', 'Skills session', 'Maintain momentum through turns, narrow streets and changes of surface.', 'Technique · 35 min', ['Approach lines rehearsed at moderate speed', 'Acceleration happens after the turn', 'Group awareness for crowded race sections']],
        ['Easy reset', 'Between sessions', 'Low-intensity running that supports adaptation without adding fatigue.', 'Recovery · 30 min', ['Fully conversational effort', 'Flat route and relaxed stride', 'Optional mobility after the run']],
      ],
    },
    conditioning: {
      number: '02', name: 'Country Endurance', weeks: 'Weeks 4–6',
      headline: 'Go further<br>when the road ends',
      intro: 'Build the patience, fueling habits and mixed-terrain durability required for the country stage.',
      heroImage: 'assets/images/horizontal2.jpg', heroAlt: 'Two runners training over a rain-soaked country route with Forged Athletes',
      heroCaption: 'Endurance phase · Week 04',
      statement: 'Hold your rhythm<br>as the surface<br>changes',
      statementIntro: 'Day Two rewards the runner who reads the ground, fuels early and refuses to chase every change of pace.',
      stats: [
        ['Block length', '3', 'Three progressive weeks increase time on feet across mixed terrain.'],
        ['Long runs', '3', 'One coached country run each week, extended according to experience.'],
        ['Surfaces', '4', 'Road, gravel, grass and trail appear across the preparation route.'],
      ],
      actions: 'Durability<br>over drama',
      principles: [
        ['Respect the distance', 'The early pace must always leave room for the final section.'],
        ['Read the ground', 'Stride length and foot placement adapt when the surface changes.'],
        ['Fuel before empty', 'Food and fluids are practiced until they become routine.'],
      ],
      filmImage: 'assets/images/g-6.jpg', filmTitle: 'Built beyond<br>the pavement',
      sessions: [
        ['Country long run', 'Session 01', 'A sustained effort across rolling roads and trails at an honest, controlled pace.', 'Mixed terrain · 90 min', ['Time on feet rises progressively', 'Effort stays steady across climbs', 'Fueling begins before hunger appears']],
        ['Trail technique', 'Session 02', 'Foot placement, cornering and descending practice on uneven ground.', 'Trail · 50 min', ['Short scan distance for safer steps', 'Relaxed arms improve balance', 'Speed added only after control is stable']],
        ['Steady climbing', 'Session 03', 'Longer ascents performed below threshold to build specific durability.', 'Hills · 60 min', ['Even effort rather than even pace', 'Walk-run strategy tested where useful', 'Descents remain controlled']],
        ['Fuel rehearsal', 'Route session', 'Test food, fluids and carrying systems during a realistic run.', 'Endurance · 75 min', ['Race products tested before event week', 'Intake timed at regular intervals', 'Comfort and access checked while moving']],
        ['Time on feet', 'Independent', 'A low-intensity outing focused on durability rather than distance or speed.', 'Easy · 60 min', ['Conversational effort throughout', 'Mixed ground without technical risk', 'Finish feeling able to continue']],
      ],
    },
    mobility: {
      number: '03', name: 'Hill Strength', weeks: 'Weeks 7–8',
      headline: 'Climb with more<br>than willpower',
      intro: 'Develop the running strength and movement quality required for Toronto’s roads and the rolling country stage.',
      heroImage: 'assets/images/horizontal2.jpg', heroAlt: 'Two runners completing a hill-strength session in difficult weather',
      heroCaption: 'Strength phase · Week 07',
      statement: 'Keep your form<br>when the route<br>rises',
      statementIntro: 'Strength protects economy on the way up and control on the way down.',
      stats: [
        ['Block length', '2', 'Two concentrated weeks connect running mechanics with practical strength work.'],
        ['Weekly sessions', '2', 'One hill-running session and one runner-specific strength session.'],
        ['Primary focus', '3', 'Calves, hips and trunk carry the main climbing load.'],
      ],
      actions: 'Strong uphill<br>steady down',
      principles: [
        ['Build the foundation', 'Single-leg strength and calf capacity make repeated climbing tolerable.'],
        ['Keep the rhythm', 'Short steps and stable posture prevent wasted effort.'],
        ['Own the descent', 'Eccentric strength keeps downhill running controlled late in the race.'],
      ],
      filmImage: 'assets/images/g-7.jpg', filmTitle: 'Power that<br>holds its shape',
      sessions: [
        ['Hill repeats', 'Session 01', 'Measured uphill efforts with consistent form from the first repetition to the last.', 'Hills · 45 min', ['Moderate gradient selected for rhythm', 'Recoveries completed on the descent', 'Session ends before form changes']],
        ['Runner strength', 'Session 02', 'Single-leg, calf and trunk work selected for the route rather than the weight room.', 'Strength · 50 min', ['Split-stance and step-up patterns', 'Calf work through full useful range', 'Trunk control under single-leg load']],
        ['Uphill tempo', 'Session 03', 'A sustained climb at a pace that remains below threshold.', 'Road · 40 min', ['Effort capped early', 'Cadence stays stable as gradient changes', 'Recovery continues beyond the summit']],
        ['Downhill control', 'Skills session', 'Practice braking less and placing the foot safely on descents.', 'Technique · 35 min', ['Eyes stay ahead of the feet', 'Stride opens gradually', 'Technical speed never exceeds control']],
        ['Mobility reset', 'Between sessions', 'Targeted ankle and hip work keeps the running stride available.', 'Mobility · 20 min', ['Ankle range checked before hills', 'Hips restored after longer climbs', 'Simple routine repeated at home']],
      ],
    },
    recovery: {
      number: '04', name: 'Recovery & Repeat', weeks: 'Weeks 9–10',
      headline: 'Wake up ready<br>to race again',
      intro: 'Train the part between stages: finish, refuel, reset and return to the line the next morning.',
      heroImage: 'assets/images/horizontal1.jpg', heroAlt: 'Two runners completing an easy urban recovery session',
      heroCaption: 'Repeatability phase · Week 09',
      statement: 'The second day<br>starts on<br>the first',
      statementIntro: 'Overnight recovery is a race skill. It improves when it is planned, practiced and adjusted.',
      stats: [
        ['Block length', '2', 'Two weeks introduce consecutive-day work without excessive total volume.'],
        ['Key weekends', '2', 'Each pairs a controlled city session with a country run the next morning.'],
        ['Recovery window', '16', 'A realistic overnight window is rehearsed between the paired sessions.'],
      ],
      actions: 'Finish recover<br>return',
      principles: [
        ['Recover immediately', 'The process starts in the first minutes after Day One training.'],
        ['Replace what was used', 'Food, fluid and sleep targets are set before the weekend begins.'],
        ['Adjust without panic', 'Tired legs are expected; poor decisions are avoidable.'],
      ],
      filmImage: 'assets/images/g-4.jpg', filmTitle: 'Prepared for<br>morning two',
      sessions: [
        ['Back-to-back weekend', 'Key session', 'Two controlled runs reproduce the rhythm and decision-making of race weekend.', 'Two days', ['Day One stays inside the planned effort', 'Recovery begins immediately after finishing', 'Day Two starts at the scheduled race time']],
        ['Post-run reset', 'Day 01', 'A guided sequence covering cooldown, food, fluids, equipment and sleep.', 'Recovery · 45 min', ['Cooling down before sitting for long', 'Carbohydrate and protein planned in advance', 'Second-day kit prepared before bed']],
        ['Second-morning run', 'Day 02', 'Learn how the body responds overnight and how much warm-up restores useful movement.', 'Country · 75 min', ['Readiness noted before warming up', 'First section begins conservatively', 'Pace grows only when movement improves']],
        ['Equipment reset', 'Workshop', 'Prepare shoes, clothing and supplies without relying on race-night improvisation.', 'Planning · 30 min', ['Separate kits for each stage', 'Wet-weather backup included', 'Fuel and fluids portioned in advance']],
        ['Readiness review', 'Coach check-in', 'Separate normal fatigue from signs that require a change of plan.', 'Assessment · 20 min', ['Simple movement and wellness check', 'Pace adjusted when indicators agree', 'Clear stop rules established beforehand']],
      ],
    },
    competition: {
      number: '05', name: 'Race Preparation', weeks: 'Weeks 11–12',
      headline: 'Arrive with<br>nothing to guess',
      intro: 'Bring route knowledge, pacing, equipment and recovery together before the two race days begin.',
      heroImage: 'assets/images/horizontal3.jpg', heroAlt: 'Two runners previewing the city section of the Toronto Decennial route',
      heroCaption: 'Specific phase · Week 11',
      statement: 'Turn training<br>into a complete<br>weekend plan',
      statementIntro: 'Every major decision is rehearsed before the start line: where to push, where to wait and how to return.',
      stats: [
        ['Block length', '2', 'Specific rehearsals are followed by a controlled reduction in training load.'],
        ['Route previews', '2', 'One supported session is held on selected parts of each race stage.'],
        ['Race plan', '1', 'Both days, the overnight reset and contingency decisions live in one plan.'],
      ],
      actions: 'Nothing left<br>to improvise',
      principles: [
        ['Know the route', 'Critical climbs, surfaces and transitions are reviewed in advance.'],
        ['Rehearse the weekend', 'Pacing, equipment, fuel and recovery are tested together.'],
        ['Trust the taper', 'Training decreases so the fitness already built can appear.'],
      ],
      filmImage: 'assets/images/runner.jpg', filmTitle: 'The route<br>made familiar',
      sessions: [
        ['City route preview', 'Session 01', 'A guided run through the decisive sections of the opening stage.', 'Road · 60 min', ['Start and early pacing reviewed', 'City climb run at planned effort', 'Crowded sections discussed before race day']],
        ['Country route preview', 'Session 02', 'A supported introduction to Day Two terrain, turns and exposed sections.', 'Mixed terrain · 90 min', ['Technical areas covered at easy pace', 'Fuel and carrying setup tested', 'Weather alternatives discussed']],
        ['Race simulation', 'Key weekend', 'A reduced-distance rehearsal across two consecutive days.', 'Two days', ['Both starts follow the race timetable', 'Complete overnight routine rehearsed', 'Combined effort reviewed with a coach']],
        ['Pacing workshop', 'Coach review', 'Individual targets and decision points for each stage are set from training evidence.', 'Planning · 40 min', ['Effort bands for city and country', 'Climbs assigned clear limits', 'Fallback plans agreed before pressure arrives']],
        ['Final preparation', 'Race week', 'Equipment, logistics and the taper are checked before training gives way to racing.', 'Review · 30 min', ['Nothing new introduced in race week', 'Travel and arrival times confirmed', 'Final questions resolved with the coach']],
      ],
    },
  };

  const params = new URLSearchParams(window.location.search);
  const requested = params.get('program');
  const slug = Object.prototype.hasOwnProperty.call(PROGRAMS, requested) ? requested : 'strength';
  const data = PROGRAMS[slug];

  const byId = (id) => document.getElementById(id);
  const setText = (id, value) => { const el = byId(id); if (el) el.textContent = value; };
  const setHTML = (id, value) => { const el = byId(id); if (el) el.innerHTML = value; };

  // Counts each stat number up from 0 to its target the first time it
  // scrolls into view, mirroring the fade/rise .reveal mechanism elsewhere
  // on the site: each element unobserves itself once it has counted up.
  const animateStatCounters = (root) => {
    const counters = Array.from(root.querySelectorAll('strong[data-target]'));
    if (!counters.length) return;

    const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const setFinal = (el) => { el.textContent = `${el.dataset.prefix}${el.dataset.target}${el.dataset.suffix}`; };

    if (reduceMotion || !('IntersectionObserver' in window)) {
      counters.forEach(setFinal);
      return;
    }

    const DURATION = 900;
    const run = (el) => {
      const prefix = el.dataset.prefix;
      const suffix = el.dataset.suffix;
      const target = parseFloat(el.dataset.target);
      const decimals = (el.dataset.target.split('.')[1] || '').length;
      const start = performance.now();
      const step = (now) => {
        const progress = Math.min(1, (now - start) / DURATION);
        const eased = 1 - (1 - progress) ** 3;
        const value = (target * eased).toFixed(decimals);
        el.textContent = `${prefix}${value}${suffix}`;
        if (progress < 1) requestAnimationFrame(step);
        else setFinal(el);
      };
      requestAnimationFrame(step);
    };

    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        run(entry.target);
      });
    }, { threshold: 0.4, rootMargin: '0px 0px -8% 0px' });

    counters.forEach((el) => io.observe(el));
  };

  document.title = `FORGED ATHLETES — ${data.name}`;
  const description = `Explore Forged Athletes ${data.name.toLowerCase()} training for the two-day Toronto Decennial city and country race.`;
  const descriptionEl = byId('fdDescription');
  if (descriptionEl) descriptionEl.setAttribute('content', description);

  setText('fdKicker', `${data.number} / 05 · ${data.name} · ${data.weeks}`);
  setHTML('fdHeroTitle', data.headline);
  setText('fdIntro', data.intro);
  setText('fdHeroCaption', data.heroCaption);
  setHTML('fdStatementTitle', data.statement);
  setText('fdStatementIntro', data.statementIntro);
  setHTML('fdActionsTitle', data.actions);
  setHTML('fdFilmTitle', data.filmTitle);

  const heroImage = byId('fdHeroImage');
  if (heroImage) {
    heroImage.src = data.heroImage;
    heroImage.alt = data.heroAlt;
  }
  const filmImage = byId('fdFilmImage');
  if (filmImage) filmImage.src = data.filmImage;
  const filmVideo = byId('fdFilmVideo');
  if (filmVideo) filmVideo.poster = data.filmImage;

  const statsGrid = byId('fdStatsGrid');
  if (statsGrid) {
    statsGrid.innerHTML = data.stats.map(([label, value, copy]) => {
      const match = /^([+\-−]?)(\d+(?:\.\d+)?)(.*)$/.exec(value);
      const strongAttrs = match
        ? ` data-prefix="${match[1]}" data-target="${match[2]}" data-suffix="${match[3]}"`
        : '';
      const strongText = match ? `${match[1]}0${match[3]}` : value;
      return `
      <article class="fd-stat">
        <p class="fd-stat-label"><span></span>${label}</p>
        <strong${strongAttrs}>${strongText}</strong>
        <p>${copy}</p>
      </article>`;
    }).join('');
    animateStatCounters(statsGrid);
  }

  const principles = byId('fdPrinciples');
  if (principles) {
    principles.innerHTML = data.principles.map(([title, copy], index) => `
      <article class="fd-principle">
        <h3><span>${String(index + 1).padStart(2, '0')}.</span> ${title}</h3>
        <p>${copy}</p>
      </article>`).join('');
  }

  const sessionList = byId('fdSessionList');
  if (sessionList) {
    sessionList.innerHTML = data.sessions.map(([title, label, copy], index) => `
      <article class="fd-session-row${index > 2 ? ' fd-extra-session' : ''}"${index > 2 ? ' hidden' : ''} data-session-idx="${index}" tabindex="0" role="button" aria-haspopup="dialog">
        <h3>${title}<small>${label}</small></h3>
        <p>${copy}</p>
        <span class="fd-arrow" aria-hidden="true">→</span>
      </article>`).join('');
  }

  document.querySelectorAll('[data-program-link]:not([aria-hidden])').forEach((link) => {
    const active = link.dataset.programLink === slug;
    link.classList.toggle('active', active);
    if (active) link.setAttribute('aria-current', 'page');
  });

  const loadMore = byId('fdLoadMore');
  let sessionsExpanded = false;
  if (loadMore) {
    loadMore.addEventListener('click', () => {
      sessionsExpanded = !sessionsExpanded;
      document.querySelectorAll('.fd-extra-session').forEach((row) => { row.hidden = !sessionsExpanded; });
      loadMore.setAttribute('aria-expanded', String(sessionsExpanded));
      loadMore.innerHTML = `${sessionsExpanded ? 'Show less' : 'View full week'} <span>${sessionsExpanded ? '−' : '+2'}</span>`;
    });
  }

  const modal = byId('fdFilmModal');
  const openFilm = byId('fdOpenFilm');
  const closeFilm = byId('fdCloseFilm');
  const video = byId('fdFilmVideo');
  let lastFocus = null;

  const setFilmOpen = (open) => {
    if (!modal) return;
    modal.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      lastFocus = document.activeElement;
      closeFilm?.focus();
    } else {
      video?.pause();
      lastFocus?.focus();
    }
  };

  openFilm?.addEventListener('click', () => setFilmOpen(true));
  closeFilm?.addEventListener('click', () => setFilmOpen(false));
  modal?.addEventListener('click', (event) => { if (event.target === modal) setFilmOpen(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && modal && !modal.hidden) setFilmOpen(false);
  });

  const sessionModal = byId('fdSessionModal');
  const closeSessionBtn = byId('fdSessionModalClose');
  const sessionImage = byId('fdSessionModalImage');
  const sessionBadge = byId('fdSessionModalBadge');
  const sessionTag = byId('fdSessionModalTag');
  const sessionTitle = byId('fdSessionModalTitle');
  const sessionDesc = byId('fdSessionModalDesc');
  const sessionCues = byId('fdSessionModalCues');
  const sessionCtaTitle = byId('fdSessionModalCtaTitle');
  const sessionCtaBtn = sessionModal?.querySelector('.sm-cta .btn');
  let lastSessionFocus = null;

  const setSessionOpen = (open) => {
    if (!sessionModal) return;
    sessionModal.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      lastSessionFocus = document.activeElement;
      closeSessionBtn?.focus();
    } else {
      lastSessionFocus?.focus();
    }
  };

  const openSession = (index) => {
    const session = data.sessions[index];
    if (!session || !sessionModal) return;
    const [title, label, copy, focus, cues] = session;
    if (sessionImage) { sessionImage.src = data.heroImage; sessionImage.alt = data.heroAlt; }
    if (sessionBadge) sessionBadge.textContent = label;
    if (sessionTag) sessionTag.textContent = `${data.name} · ${focus || data.weeks}`;
    if (sessionTitle) sessionTitle.textContent = title;
    if (sessionDesc) sessionDesc.textContent = copy;
    if (sessionCues) {
      sessionCues.innerHTML = (cues || []).map((cue, i) => `
        <li class="reveal"><span>${String(i + 1).padStart(2, '0')}</span>${cue}</li>`).join('');
    }
    if (sessionCtaTitle) sessionCtaTitle.textContent = `Bring "${title}" into your own block.`;
    setSessionOpen(true);
    playSessionReveal();
  };

  // Subtle staggered fade + rise for the modal's text, reusing the site's
  // existing .reveal/.in-view mechanism (see the scroll-reveal IIFE below)
  // instead of a bespoke animation. Re-triggered on every open — including
  // repeat opens of the same session — by clearing .in-view first and
  // waiting a frame before re-adding it, since removing and immediately
  // re-adding the same class in one tick never restarts a CSS transition.
  const playSessionReveal = () => {
    if (!sessionModal) return;
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = Array.from(sessionModal.querySelectorAll('.reveal'));
    els.forEach((el) => el.classList.remove('in-view'));
    if (reduceMotion) {
      els.forEach((el) => el.classList.add('in-view'));
      return;
    }
    requestAnimationFrame(() => {
      els.forEach((el, i) => {
        window.setTimeout(() => el.classList.add('in-view'), 40 + i * 50);
      });
    });
  };

  sessionList?.addEventListener('click', (event) => {
    const row = event.target.closest('.fd-session-row');
    if (!row) return;
    openSession(Number(row.dataset.sessionIdx));
  });
  sessionList?.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const row = event.target.closest('.fd-session-row');
    if (!row) return;
    event.preventDefault();
    openSession(Number(row.dataset.sessionIdx));
  });

  closeSessionBtn?.addEventListener('click', () => setSessionOpen(false));
  sessionModal?.addEventListener('click', (event) => { if (event.target === sessionModal) setSessionOpen(false); });
  sessionCtaBtn?.addEventListener('click', () => setSessionOpen(false));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && sessionModal && !sessionModal.hidden) setSessionOpen(false);
  });
})();

// ---- Draggable program marquee: auto-scrolls, pauses on hover, and can be dragged ----
(() => {
  const marquee = document.querySelector('.fd-program-marquee');
  const track = document.getElementById('fdProgramTrack');
  if (!marquee || !track) return;

  /* Phones use the native, snap-scrolling carousel defined in style.css.
     Start on the service being viewed and leave the duplicated marquee
     cards and continuous desktop animation out of the interaction. */
  if (window.matchMedia('(max-width: 37.5rem)').matches) {
    const activeCard = track.querySelector('.fd-program-card.active:not([aria-hidden="true"])');
    if (activeCard) {
      requestAnimationFrame(() => {
        const inset = parseFloat(getComputedStyle(marquee).paddingLeft) || 0;
        marquee.scrollLeft = Math.max(0, activeCard.offsetLeft - inset);
      });
    }
    return;
  }

  const SPEED = 28; // px per second
  let x = 0;
  let halfWidth = 0;
  let dragging = false;
  let hovering = false;
  let moved = false;
  let startX = 0;
  let startTrackX = 0;
  let lastTime = null;

  const measure = () => { halfWidth = track.scrollWidth / 2; };
  measure();
  window.addEventListener('resize', measure);

  const wrap = () => {
    if (halfWidth <= 0) return;
    while (x <= -halfWidth) x += halfWidth;
    while (x > 0) x -= halfWidth;
  };
  const apply = () => { track.style.transform = `translateX(${x}px)`; };

  const tick = (time) => {
    if (lastTime === null) lastTime = time;
    const dt = time - lastTime;
    lastTime = time;
    if (!dragging && !hovering) {
      x -= (SPEED * dt) / 1000;
      wrap();
      apply();
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  marquee.addEventListener('mouseenter', () => { hovering = true; });
  marquee.addEventListener('mouseleave', () => { hovering = false; });

  // Deliberately no setPointerCapture here: capturing the pointer on the
  // marquee retargets the click that follows pointerup to the marquee
  // itself instead of the card underneath it, silently breaking every
  // click's native navigation. Tracking the gesture through window-level
  // listeners instead means the drag still follows the cursor past the
  // marquee's edges without needing capture, and the click event is left
  // completely alone — its default navigation only gets cancelled (in the
  // capture-phase listener below) when a real drag happened.
  let activePointerId = null;

  marquee.addEventListener('pointerdown', (event) => {
    if (event.button !== undefined && event.button !== 0) return;
    dragging = true;
    moved = false;
    activePointerId = event.pointerId;
    startX = event.clientX;
    startTrackX = x;
    marquee.classList.add('dragging');
  });

  window.addEventListener('pointermove', (event) => {
    if (!dragging || event.pointerId !== activePointerId) return;
    const dx = event.clientX - startX;
    if (Math.abs(dx) > 4) moved = true;
    x = startTrackX + dx;
    wrap();
    apply();
  });

  const endDrag = (event) => {
    if (!dragging || (event && event.pointerId !== activePointerId)) return;
    dragging = false;
    activePointerId = null;
    marquee.classList.remove('dragging');
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  window.addEventListener('blur', () => endDrag(null));

  // Cards navigate through their normal href; this only steps in to
  // cancel that navigation when the pointerdown-to-pointerup gesture
  // actually moved past the drag threshold.
  marquee.addEventListener('click', (event) => {
    if (moved) {
      event.preventDefault();
      moved = false;
    }
  }, true);
})();
