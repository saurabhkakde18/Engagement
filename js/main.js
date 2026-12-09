/**
 * ============================================================================
 * SAURABH & ISHA — ROYAL ENGAGEMENT INVITATION INTERACTIONS
 * ============================================================================
 */
(() => {
  'use strict';

  const cfg = window.INVITATION_CONFIG || {};
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* --------------------------------------------------------------------------
     Utilities
     -------------------------------------------------------------------------- */
  const qs = (sel, root = document) => root.querySelector(sel);
  const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(message) {
    const toast = qs('#toast');
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 3200);
  }

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /* --------------------------------------------------------------------------
     1. Hydrate Content From Central config.js
     -------------------------------------------------------------------------- */
  function hydrateFromConfig() {
    if (cfg.pageTitle) document.title = cfg.pageTitle;

    const groomName = cfg.couple?.groom?.name || 'Saurabh';
    const brideName = cfg.couple?.bride?.name || 'Isha';

    const bindings = {
      monogram: cfg.monogram || `${groomName[0]} & ${brideName[0]}`,
      heroSubtitle: cfg.heroSubtitle,
      heroHeading: cfg.heroHeading,
      groomUpper: groomName.toUpperCase(),
      brideUpper: brideName.toUpperCase(),
      invitationHeading: cfg.invitationHeading,
      invitationSubheading: cfg.invitationSubheading,
      invitationMessage: cfg.invitationMessage,
      eventDate: cfg.event?.dateDisplay,
      eventTime: cfg.event?.timeDisplay,
      venueName: cfg.venue?.name,
      venueAddress: cfg.venue?.address,
      venueShortAddress: cfg.venue?.address?.replace(`${cfg.venue?.name}, `, '') || cfg.venue?.address,
      countdownCompletedText: cfg.event?.countdownCompletedText,
      galleryHeading: cfg.gallerySection?.heading,
      gallerySubheading: cfg.gallerySection?.subheading,
      rsvpHeading: cfg.rsvp?.heading,
      closingEyebrow: cfg.closing?.eyebrow,
      closingCouple: cfg.closing?.coupleLine || `${groomName.toUpperCase()} & ${brideName.toUpperCase()}`,
      closingMessage: cfg.closing?.message,
      closingSignOff: cfg.closing?.signOff,
    };

    qsa('[data-config]').forEach((el) => {
      const key = el.getAttribute('data-config');
      if (bindings[key] !== undefined && bindings[key] !== null) {
        el.textContent = bindings[key];
      }
    });

    // Story heading
    const storyTitle = qs('#story-title');
    if (storyTitle && cfg.storySection?.heading) {
      storyTitle.textContent = cfg.storySection.heading;
    }

    // Couple profiles
    const groom = cfg.couple?.groom;
    const bride = cfg.couple?.bride;
    if (groom) {
      const gPhoto = qs('#groom-photo');
      if (gPhoto && groom.photo) {
        gPhoto.src = groom.photo;
        gPhoto.alt = groom.photoAlt || `${groom.name} photograph`;
      }
      if (qs('#groom-role')) qs('#groom-role').textContent = groom.roleLabel || 'GROOM';
      if (qs('#groom-name')) qs('#groom-name').textContent = groomName.toUpperCase();
      const gIntro = qs('#groom-intro');
      if (gIntro) {
        const text = (groom.intro || '').trim();
        gIntro.textContent = text;
        gIntro.hidden = !text;
      }
    }
    if (bride) {
      const bPhoto = qs('#bride-photo');
      if (bPhoto && bride.photo) {
        bPhoto.src = bride.photo;
        bPhoto.alt = bride.photoAlt || `${bride.name} photograph`;
      }
      if (qs('#bride-role')) qs('#bride-role').textContent = bride.roleLabel || 'BRIDE';
      if (qs('#bride-name')) qs('#bride-name').textContent = brideName.toUpperCase();
      const bIntro = qs('#bride-intro');
      if (bIntro) {
        const text = (bride.intro || '').trim();
        bIntro.textContent = text;
        bIntro.hidden = !text;
      }
    }

    // Optional Family Names (only displayed if showInUI is explicitly enabled)
    if (cfg.families?.showInUI) {
      const cardFamilies = qs('#card-families-line');
      if (cardFamilies && cfg.families.hostsNote) {
        cardFamilies.textContent = cfg.families.hostsNote;
        cardFamilies.hidden = false;
      }
      const gFam = qs('#groom-family');
      const bFam = qs('#bride-family');
      if (gFam && cfg.families.groomParentsLabel) {
        gFam.textContent = cfg.families.groomParentsLabel;
        gFam.hidden = false;
      }
      if (bFam && cfg.families.brideParentsLabel) {
        bFam.textContent = cfg.families.brideParentsLabel;
        bFam.hidden = false;
      }
    }

    // Venue Links & Map Iframe
    const dirLink = qs('#directions-link');
    const mapsLink = qs('#google-maps-link');
    const mapIframe = qs('#venue-map-iframe');
    if (dirLink && cfg.venue?.directionsUrl) dirLink.href = cfg.venue.directionsUrl;
    if (mapsLink && cfg.venue?.googleMapsUrl) mapsLink.href = cfg.venue.googleMapsUrl;
    if (mapIframe && cfg.venue?.mapEmbedUrl) mapIframe.src = cfg.venue.mapEmbedUrl;
  }

  /* --------------------------------------------------------------------------
     2. Interactive Envelope & Pullable Golden Ribbon
     -------------------------------------------------------------------------- */
  function initInvitationEnvelope() {
    const stage = qs('#envelope-stage');
    const wrapper = stage?.closest('.envelope-wrapper');
    const trigger = qs('#ribbon-trigger');
    const ribbonLeft = qs('.ribbon-band--left');
    const ribbonRight = qs('.ribbon-band--right');
    const replayBtn = qs('#replay-envelope-btn');
    const instruction = qs('#envelope-instruction');
    const openHeroBtn = qs('#open-invitation-btn');

    if (!stage || !trigger) return;

    let isOpen = false;
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let movedDistance = 0;

    function openEnvelope() {
      if (isOpen) return;
      isOpen = true;
      stage.setAttribute('data-state', 'open');
      wrapper?.classList.add('is-open');
      if (replayBtn) replayBtn.hidden = false;
      if (instruction) {
        instruction.textContent = 'Our hearts are overflowing — save the date below';
      }
      triggerParticleBurst();
    }

    function closeEnvelope() {
      if (!isOpen) return;
      isOpen = false;
      stage.setAttribute('data-state', 'closed');
      wrapper?.classList.remove('is-open');
      if (replayBtn) replayBtn.hidden = true;
      if (instruction) {
        instruction.textContent = 'Click the golden seal or pull the silk ribbon to open the invitation';
      }
      resetRibbonTransform();
    }

    function resetRibbonTransform() {
      trigger.style.transform = '';
      if (ribbonLeft) ribbonLeft.style.transform = '';
      if (ribbonRight) ribbonRight.style.transform = '';
    }

    trigger.addEventListener('pointerdown', (e) => {
      if (isOpen) return;
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      movedDistance = 0;
      trigger.setPointerCapture(e.pointerId);
    });

    trigger.addEventListener('pointermove', (e) => {
      if (!dragging || isOpen) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      movedDistance = Math.hypot(dx, dy);

      const clampedX = Math.max(-44, Math.min(44, dx * 0.6));
      const clampedY = Math.max(-28, Math.min(44, dy * 0.6));
      const spread = Math.min(1, movedDistance / 52);

      trigger.style.transform = `translate(${clampedX}px, ${clampedY}px) scale(${1 + spread * 0.08})`;
      if (ribbonLeft) ribbonLeft.style.transform = `scaleX(${1 - spread * 0.35})`;
      if (ribbonRight) ribbonRight.style.transform = `scaleX(${1 - spread * 0.35})`;

      if (movedDistance >= 36) {
        dragging = false;
        resetRibbonTransform();
        openEnvelope();
      }
    });

    trigger.addEventListener('pointerup', () => {
      if (!dragging) return;
      dragging = false;
      resetRibbonTransform();
      if (movedDistance < 12) {
        openEnvelope();
      }
    });

    trigger.addEventListener('pointercancel', () => {
      dragging = false;
      resetRibbonTransform();
    });

    trigger.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openEnvelope();
      }
    });

    replayBtn?.addEventListener('click', closeEnvelope);

    // Hero "OPEN INVITATION" smoothly scrolls to Section 2
    openHeroBtn?.addEventListener('click', () => {
      const target = qs('#invitation');
      if (target) {
        target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }
    });
  }

  /* Gold Particle Burst Canvas around the Invitation Card */
  function triggerParticleBurst() {
    if (prefersReducedMotion) return;
    const canvas = qs('#burst-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = rect.width / 2;
    const cy = rect.height / 2;
    const colors = ['#D6B46A', '#F4E4BC', '#EBCBC8', '#B98272', '#FFF9F0'];

    const particles = Array.from({ length: 54 }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 2.2 + Math.random() * 5.2;
      return {
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 1.5,
        radius: 1.8 + Math.random() * 3.4,
        alpha: 1,
        decay: 0.014 + Math.random() * 0.012,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    });

    function frame() {
      ctx.clearRect(0, 0, rect.width, rect.height);
      let alive = false;

      for (const p of particles) {
        if (p.alpha <= 0) continue;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.06;
        p.vx *= 0.985;
        p.alpha -= p.decay;

        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (alive) {
        requestAnimationFrame(frame);
      } else {
        ctx.clearRect(0, 0, rect.width, rect.height);
      }
    }

    requestAnimationFrame(frame);
  }

  /* --------------------------------------------------------------------------
     3. Add to Calendar (.ics download + Google Calendar link)
     -------------------------------------------------------------------------- */
  function initCalendarIntegration() {
    const toggleBtn = qs('#add-calendar-btn');
    const menu = qs('#calendar-menu');
    const downloadIcsBtn = qs('#download-ics-btn');
    const googleLink = qs('#google-calendar-link');

    if (!toggleBtn || !menu) return;

    const groomName = cfg.couple?.groom?.name || 'Saurabh';
    const brideName = cfg.couple?.bride?.name || 'Isha';
    const title = `${groomName} & ${brideName} — ${cfg.event?.title || 'Engagement Ceremony'}`;
    const location = cfg.venue?.address || 'Tushar Hotel, Nalasopara, Vasai-Virar';
    const description =
      cfg.invitationMessage ||
      'With immense joy and love, we invite you to celebrate the beginning of our forever.';

    const startDate = new Date(cfg.event?.isoDateTime || '2026-12-13T11:00:00+05:30');
    const endDate = new Date(
      cfg.event?.isoEndDateTime || startDate.getTime() + 3 * 60 * 60 * 1000
    );

    const toUtcStamp = (d) =>
      d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');

    const startUtc = toUtcStamp(startDate);
    const endUtc = toUtcStamp(endDate);

    if (googleLink) {
      const params = new URLSearchParams({
        action: 'TEMPLATE',
        text: title,
        dates: `${startUtc}/${endUtc}`,
        details: description,
        location,
        ctz: cfg.event?.timeZone || 'Asia/Kolkata',
      });
      googleLink.href = `https://calendar.google.com/calendar/render?${params.toString()}`;
    }

    function downloadIcs() {
      const icsLines = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Saurabh and Isha//Engagement Invitation//EN',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH',
        'BEGIN:VEVENT',
        `UID:saurabh-isha-engagement-${startUtc}@celebration`,
        `DTSTAMP:${toUtcStamp(new Date())}`,
        `DTSTART:${startUtc}`,
        `DTEND:${endUtc}`,
        `SUMMARY:${title}`,
        `DESCRIPTION:${description.replace(/\r?\n/g, '\\n')}`,
        `LOCATION:${location}`,
        'STATUS:CONFIRMED',
        'END:VEVENT',
        'END:VCALENDAR',
      ].join('\r\n');

      const blob = new Blob([icsLines], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${groomName}-${brideName}-Engagement.ics`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast('Calendar invite (.ics) downloaded!');
    }

    function setMenuOpen(open) {
      menu.hidden = !open;
      toggleBtn.setAttribute('aria-expanded', String(open));
    }

    toggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(menu.hidden);
    });

    downloadIcsBtn?.addEventListener('click', () => {
      downloadIcs();
      setMenuOpen(false);
    });

    googleLink?.addEventListener('click', () => {
      setMenuOpen(false);
    });

    document.addEventListener('click', (e) => {
      if (!menu.hidden && !menu.contains(e.target) && e.target !== toggleBtn) {
        setMenuOpen(false);
      }
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !menu.hidden) {
        setMenuOpen(false);
        toggleBtn.focus();
      }
    });
  }

  /* --------------------------------------------------------------------------
     4. Live Countdown (Asia/Kolkata accurate)
     -------------------------------------------------------------------------- */
  function initCountdown() {
    const grid = qs('#countdown-grid');
    const completeBox = qs('#countdown-complete');
    const elDays = qs('#cd-days');
    const elHours = qs('#cd-hours');
    const elMins = qs('#cd-minutes');
    const elSecs = qs('#cd-seconds');

    if (!grid || !elDays || !elHours || !elMins || !elSecs) return;

    const targetMs = new Date(cfg.event?.isoDateTime || '2026-12-13T11:00:00+05:30').getTime();
    const lastValues = {};

    function updateDigit(el, key, value) {
      const formatted = String(value).padStart(2, '0');
      if (lastValues[key] !== formatted) {
        lastValues[key] = formatted;
        el.textContent = formatted;
        if (!prefersReducedMotion) {
          el.classList.add('is-ticking');
          setTimeout(() => el.classList.remove('is-ticking'), 180);
        }
      }
    }

    function tick() {
      const diff = targetMs - Date.now();
      if (diff <= 0) {
        grid.hidden = true;
        if (completeBox) completeBox.hidden = false;
        return false;
      }

      const totalSeconds = Math.floor(diff / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      updateDigit(elDays, 'd', days);
      updateDigit(elHours, 'h', hours);
      updateDigit(elMins, 'm', minutes);
      updateDigit(elSecs, 's', seconds);
      return true;
    }

    if (tick()) {
      const interval = setInterval(() => {
        if (!tick()) clearInterval(interval);
      }, 1000);
    }
  }

  /* --------------------------------------------------------------------------
     5. Our Celebration — Dynamic Event Timeline / 3D Card
     -------------------------------------------------------------------------- */
  function initEventsTimeline() {
    const container = qs('#events-carousel');
    const controls = qs('#events-controls');
    const dotsWrap = qs('#events-dots');
    const prevBtn = qs('#events-prev');
    const nextBtn = qs('#events-next');

    if (!container) return;

    const events = Array.isArray(cfg.events) && cfg.events.length
      ? cfg.events
      : [
          {
            badge: 'Royal Celebration',
            title: cfg.event?.title || 'Engagement Ceremony',
            date: cfg.event?.shortDateDisplay || '13 December 2026',
            time: cfg.event?.timeDisplay || '11:00 AM onwards',
            venue: cfg.venue?.name || 'Tushar Hotel',
            description: cfg.invitationMessage,
          },
        ];

    let activeEvent = 0;

    function renderEvent(index) {
      const ev = events[index];
      const ringsMarkup = ev.showRings !== false ? `
        <div class="event-rings-crest" aria-hidden="true">
          <svg viewBox="0 0 160 110" class="event-rings-svg">
            <defs>
              <linearGradient id="champagneRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f7e8be" />
                <stop offset="48%" stop-color="#d6b46a" />
                <stop offset="100%" stop-color="#a88035" />
              </linearGradient>
              <linearGradient id="roseRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f4d8d2" />
                <stop offset="50%" stop-color="#d49e8e" />
                <stop offset="100%" stop-color="#a86d5e" />
              </linearGradient>
              <linearGradient id="diamondGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#ffffff" />
                <stop offset="55%" stop-color="#f5efe2" />
                <stop offset="100%" stop-color="#d6b46a" />
              </linearGradient>
            </defs>
            <!-- Left Champagne-Gold Ring -->
            <circle cx="62" cy="64" r="28" fill="none" stroke="url(#champagneRingGrad)" stroke-width="6.5" />
            <circle cx="62" cy="64" r="25.5" fill="none" stroke="#fff8e8" stroke-width="0.9" opacity="0.65" />
            <!-- Right Rose-Gold Solitaire Ring -->
            <circle cx="98" cy="64" r="28" fill="none" stroke="url(#roseRingGrad)" stroke-width="6.5" />
            <circle cx="98" cy="64" r="25.5" fill="none" stroke="#fff5f2" stroke-width="0.9" opacity="0.65" />
            <!-- Interlocking Overlap Arc -->
            <path d="M 80 42 A 28 28 0 0 1 88 73" fill="none" stroke="url(#champagneRingGrad)" stroke-width="6.5" stroke-linecap="round" />
            <!-- Solitaire Diamond Crown -->
            <polygon points="98,17 110,27 98,37 86,27" fill="url(#diamondGrad)" stroke="#b58e42" stroke-width="1.2" />
            <polyline points="86,27 98,27 110,27" fill="none" stroke="#d6b46a" stroke-width="0.9" />
            <polyline points="98,17 94,27 98,37 102,27 98,17" fill="none" stroke="#d6b46a" stroke-width="0.8" />
            <!-- Delicate Sparkles -->
            <path class="ring-sparkle" d="M98 4 L100 10 L106 12 L100 14 L98 20 L96 14 L90 12 L96 10 Z" fill="#d6b46a" />
            <path class="ring-sparkle ring-sparkle--delay" d="M40 30 L41.5 34 L45.5 35.5 L41.5 37 L40 41 L38.5 37 L34.5 35.5 L38.5 34 Z" fill="#d6b46a" />
            <path class="ring-sparkle ring-sparkle--delay" d="M124 34 L125.5 37.5 L129 39 L125.5 40.5 L124 44 L122.5 40.5 L119 39 L122.5 37.5 Z" fill="#b98272" />
          </svg>
        </div>
      ` : '';

      container.innerHTML = `
        <article class="event-card" id="active-event-card">
          ${ringsMarkup}
          <span class="event-card__badge">${escapeHtml(ev.badge || 'Celebration')}</span>
          <h3 class="event-card__title">${escapeHtml(ev.title)}</h3>
          ${ev.description ? `<p class="event-card__desc">${escapeHtml(ev.description)}</p>` : ''}
          <div class="event-card__meta">
            <div class="event-meta-pill">
              <span>Date</span>
              <strong>${escapeHtml(ev.date)}</strong>
            </div>
            <div class="event-meta-pill">
              <span>Time</span>
              <strong>${escapeHtml(ev.time)}</strong>
            </div>
            <div class="event-meta-pill">
              <span>Venue</span>
              <strong>${escapeHtml(ev.venue)}</strong>
            </div>
          </div>
        </article>
      `;

      const card = qs('#active-event-card');
      if (card && !prefersReducedMotion) {
        card.addEventListener('pointermove', (e) => {
          if (e.pointerType !== 'mouse') return;
          const r = card.getBoundingClientRect();
          const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
          const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
          card.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
        });
        card.addEventListener('pointerleave', () => {
          card.style.transform = '';
        });
      }

      if (dotsWrap) {
        qsa('.carousel-dot', dotsWrap).forEach((dot, i) => {
          dot.classList.toggle('is-active', i === index);
        });
      }
    }

    if (events.length > 1 && controls && dotsWrap) {
      controls.hidden = false;
      dotsWrap.innerHTML = '';
      events.forEach((ev, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'carousel-dot';
        dot.setAttribute('aria-label', `View ${ev.title}`);
        dot.addEventListener('click', () => {
          activeEvent = i;
          renderEvent(activeEvent);
        });
        dotsWrap.appendChild(dot);
      });

      prevBtn?.addEventListener('click', () => {
        activeEvent = (activeEvent - 1 + events.length) % events.length;
        renderEvent(activeEvent);
      });
      nextBtn?.addEventListener('click', () => {
        activeEvent = (activeEvent + 1) % events.length;
        renderEvent(activeEvent);
      });
    }

    renderEvent(0);
  }

  /* --------------------------------------------------------------------------
     6. Our Love Story — 3D Coverflow Photo Carousel with Swipe & Autoplay
     -------------------------------------------------------------------------- */
  function initStoryCarousel() {
    const carousel = qs('#story-carousel');
    const track = qs('#story-track');
    const dotsWrap = qs('#story-dots');
    const prevBtn = qs('#story-prev');
    const nextBtn = qs('#story-next');
    const autoplayBtn = qs('#story-autoplay-btn');
    const autoplayLabel = qs('#story-autoplay-label');

    const slidesData = cfg.storySection?.slides || [];
    if (!carousel || !track || !slidesData.length) return;

    let current = 0;
    let autoplayEnabled = !prefersReducedMotion;
    let autoplayTimer = null;

    track.innerHTML = slidesData
      .map(
        (slide, idx) => `
        <figure class="story-slide" data-index="${idx}">
          <img
            src="${escapeHtml(slide.src)}"
            alt="${escapeHtml(slide.alt || slide.caption || 'Couple story photograph')}"
            class="story-slide__img"
            style="${slide.objectPosition ? `object-position: ${escapeHtml(slide.objectPosition)};` : ''}"
            loading="lazy"
            draggable="false"
          />
          <figcaption class="story-slide__caption">
            ${slide.tag ? `<span class="story-slide__tag">${escapeHtml(slide.tag)}</span>` : ''}
            <h3 class="story-slide__title">${escapeHtml(slide.caption || '')}</h3>
            ${slide.subtitle ? `<p class="story-slide__sub">${escapeHtml(slide.subtitle)}</p>` : ''}
          </figcaption>
        </figure>
      `
      )
      .join('');

    const slideEls = qsa('.story-slide', track);

    if (dotsWrap) {
      dotsWrap.innerHTML = slidesData
        .map(
          (s, idx) =>
            `<button type="button" class="carousel-dot" role="tab" aria-label="Slide ${idx + 1}: ${escapeHtml(s.caption || '')}" data-slide="${idx}"></button>`
        )
        .join('');
    }
    const dotEls = qsa('.carousel-dot', dotsWrap);

    function layoutCarousel() {
      const total = slideEls.length;
      const vw = window.innerWidth;
      const spreadX = vw < 520 ? 150 : vw < 900 ? 230 : 300;

      slideEls.forEach((el, idx) => {
        let offset = idx - current;
        if (offset > total / 2) offset -= total;
        if (offset < -total / 2) offset += total;

        const abs = Math.abs(offset);
        el.classList.toggle('is-active', offset === 0);

        if (abs > 2) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          el.style.transform = `translate(-50%, -50%) translateX(${offset * spreadX}px) translateZ(-320px) scale(0.65)`;
          el.style.zIndex = '1';
          return;
        }

        const tx = offset * spreadX;
        const tz = -abs * 145;
        const ry = offset * -24;
        const scale = offset === 0 ? 1 : abs === 1 ? 0.82 : 0.68;
        const opacity = offset === 0 ? 1 : abs === 1 ? 0.72 : 0.35;

        el.style.opacity = String(opacity);
        el.style.filter = offset === 0 ? 'none' : 'brightness(0.84) saturate(0.9)';
        el.style.pointerEvents = abs <= 1 ? 'auto' : 'none';
        el.style.zIndex = String(10 - abs);
        el.style.transform = `translate(-50%, -50%) translateX(${tx}px) translateZ(${tz}px) rotateY(${ry}deg) scale(${scale})`;
      });

      dotEls.forEach((dot, idx) => {
        const active = idx === current;
        dot.classList.toggle('is-active', active);
        dot.setAttribute('aria-selected', String(active));
      });
    }

    function goTo(index) {
      current = ((index % slideEls.length) + slideEls.length) % slideEls.length;
      layoutCarousel();
    }

    function stopAutoplay() {
      clearInterval(autoplayTimer);
      autoplayTimer = null;
    }

    function startAutoplay() {
      stopAutoplay();
      if (!autoplayEnabled) return;
      const ms = cfg.storySection?.autoplayIntervalMs || 4800;
      autoplayTimer = setInterval(() => goTo(current + 1), ms);
    }

    function updateAutoplayButton() {
      if (!autoplayBtn || !autoplayLabel) return;
      autoplayBtn.setAttribute('aria-pressed', String(autoplayEnabled));
      autoplayBtn.setAttribute('aria-label', autoplayEnabled ? 'Pause slideshow' : 'Play slideshow');
      autoplayLabel.textContent = autoplayEnabled ? 'Pause' : 'Play';
    }

    slideEls.forEach((el, idx) => {
      el.addEventListener('click', () => {
        if (idx !== current) {
          goTo(idx);
          startAutoplay();
        }
      });
    });

    dotEls.forEach((dot, idx) => {
      dot.addEventListener('click', () => {
        goTo(idx);
        startAutoplay();
      });
    });

    prevBtn?.addEventListener('click', () => {
      goTo(current - 1);
      startAutoplay();
    });

    nextBtn?.addEventListener('click', () => {
      goTo(current + 1);
      startAutoplay();
    });

    autoplayBtn?.addEventListener('click', () => {
      autoplayEnabled = !autoplayEnabled;
      updateAutoplayButton();
      if (autoplayEnabled) startAutoplay();
      else stopAutoplay();
    });

    carousel.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goTo(current - 1);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goTo(current + 1);
      }
    });

    // Mobile & Desktop Swipe Support
    let swipeStartX = 0;
    let swipeDeltaX = 0;
    let swiping = false;

    carousel.addEventListener('pointerdown', (e) => {
      swiping = true;
      swipeStartX = e.clientX;
      swipeDeltaX = 0;
    });

    carousel.addEventListener('pointermove', (e) => {
      if (!swiping) return;
      swipeDeltaX = e.clientX - swipeStartX;
    });

    const endSwipe = () => {
      if (!swiping) return;
      swiping = false;
      if (Math.abs(swipeDeltaX) > 40) {
        goTo(swipeDeltaX < 0 ? current + 1 : current - 1);
        startAutoplay();
      }
      swipeDeltaX = 0;
    };

    carousel.addEventListener('pointerup', endSwipe);
    carousel.addEventListener('pointercancel', endSwipe);

    window.addEventListener('resize', layoutCarousel, { passive: true });

    updateAutoplayButton();
    layoutCarousel();
    startAutoplay();
  }

  /* --------------------------------------------------------------------------
     7. Special Moments Gallery + Accessible Lightbox
     -------------------------------------------------------------------------- */
  function initMomentsGallery() {
    const grid = qs('#moments-grid');
    const lightbox = qs('#lightbox');
    const lbImg = qs('#lightbox-img');
    const lbCap = qs('#lightbox-caption');
    const lbClose = qs('#lightbox-close');
    const lbBackdrop = qs('#lightbox-backdrop');
    const lbPrev = qs('#lightbox-prev');
    const lbNext = qs('#lightbox-next');

    const photos = cfg.gallerySection?.photos || [];
    if (!grid || !photos.length) return;

    let activeIndex = 0;
    let lastFocus = null;

    grid.innerHTML = photos
      .map(
        (photo, idx) => `
        <button
          type="button"
          class="moment-tile ${photo.featured ? 'moment-tile--featured' : ''}"
          data-photo-index="${idx}"
          aria-label="Open photograph: ${escapeHtml(photo.caption || photo.alt || `Moment ${idx + 1}`)}"
        >
          <img
            src="${escapeHtml(photo.src)}"
            alt="${escapeHtml(photo.alt || photo.caption || 'Special moment')}"
            loading="lazy"
          />
          <span class="moment-tile__caption">
            <span>${escapeHtml(photo.caption || '')}</span>
            <span class="moment-tile__zoom">View</span>
          </span>
        </button>
      `
      )
      .join('');

    function showPhoto(index) {
      activeIndex = ((index % photos.length) + photos.length) % photos.length;
      const p = photos[activeIndex];
      if (lbImg) {
        lbImg.src = p.src;
        lbImg.alt = p.alt || p.caption || '';
      }
      if (lbCap) lbCap.textContent = p.caption || '';
    }

    function openLightbox(index) {
      if (!lightbox) return;
      lastFocus = document.activeElement;
      showPhoto(index);
      lightbox.hidden = false;
      document.body.style.overflow = 'hidden';
      lbClose?.focus();
    }

    function closeLightbox() {
      if (!lightbox || lightbox.hidden) return;
      lightbox.hidden = true;
      document.body.style.overflow = '';
      if (lastFocus && typeof lastFocus.focus === 'function') {
        lastFocus.focus();
      }
    }

    qsa('.moment-tile', grid).forEach((btn) => {
      btn.addEventListener('click', () => {
        openLightbox(Number(btn.getAttribute('data-photo-index')));
      });
    });

    lbClose?.addEventListener('click', closeLightbox);
    lbBackdrop?.addEventListener('click', closeLightbox);
    lbPrev?.addEventListener('click', () => showPhoto(activeIndex - 1));
    lbNext?.addEventListener('click', () => showPhoto(activeIndex + 1));

    document.addEventListener('keydown', (e) => {
      if (!lightbox || lightbox.hidden) return;
      if (e.key === 'Escape') closeLightbox();
      else if (e.key === 'ArrowLeft') showPhoto(activeIndex - 1);
      else if (e.key === 'ArrowRight') showPhoto(activeIndex + 1);
    });
  }

  /* --------------------------------------------------------------------------
     8. Venue Copy Address
     -------------------------------------------------------------------------- */
  function initVenueActions() {
    const copyBtn = qs('#copy-address-btn');
    const copyLabel = qs('#copy-address-label');
    if (!copyBtn) return;

    copyBtn.addEventListener('click', async () => {
      const address = cfg.venue?.address || 'Tushar Hotel, Nalasopara, Vasai-Virar';
      try {
        await copyText(address);
        if (copyLabel) copyLabel.textContent = 'Address Copied ✓';
        showToast(`Copied: ${address}`);
        setTimeout(() => {
          if (copyLabel) copyLabel.textContent = 'Copy Address';
        }, 2500);
      } catch {
        showToast('Could not copy automatically — please select and copy the address.');
      }
    });
  }

  /* --------------------------------------------------------------------------
     9. RSVP Form & WhatsApp Message Builder
     -------------------------------------------------------------------------- */
  function initRsvpForm() {
    const form = qs('#rsvp-form');
    const nameInput = qs('#rsvp-name');
    const nameError = qs('#rsvp-name-error');
    const resultBox = qs('#rsvp-result');
    const resultTitle = qs('#rsvp-result-title');
    const resultNote = qs('#rsvp-result-note');
    const previewEl = qs('#rsvp-message-preview');
    const copyRsvpBtn = qs('#copy-rsvp-btn');
    const waLink = qs('#whatsapp-send-link');

    if (!form || !nameInput) return;

    nameInput.addEventListener('input', () => {
      if (nameInput.value.trim()) {
        nameError.hidden = true;
      }
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const guestName = nameInput.value.trim();
      if (!guestName) {
        nameError.hidden = false;
        nameInput.focus();
        return;
      }
      nameError.hidden = true;

      const status =
        qs('input[name="rsvpStatus"]:checked', form)?.value || 'Joyfully Accepting';

      const groomName = cfg.couple?.groom?.name || 'Saurabh';
      const brideName = cfg.couple?.bride?.name || 'Isha';
      const eventDate = cfg.event?.dateDisplay || 'Sunday, 13 December 2026';
      const venueAddress = cfg.venue?.address || 'Tushar Hotel, Nalasopara, Vasai-Virar';

      const message = [
        `Engagement RSVP — ${groomName} & ${brideName}`,
        `Guest Name: ${guestName}`,
        `Confirmation: ${status}`,
        `Event: ${cfg.event?.title || 'Engagement Ceremony'} (${eventDate})`,
        `Venue: ${venueAddress}`,
      ].join('\n');

      if (previewEl) previewEl.textContent = message;
      if (resultBox) resultBox.hidden = false;

      const rawNumber = String(cfg.rsvp?.whatsappNumber || '').replace(/\D/g, '');

      if (rawNumber.length >= 8) {
        const waUrl = `https://wa.me/${rawNumber}?text=${encodeURIComponent(message)}`;
        if (waLink) {
          waLink.href = waUrl;
          waLink.hidden = false;
        }
        if (resultTitle) resultTitle.textContent = 'Thank You! Opening WhatsApp RSVP';
        if (resultNote) {
          resultNote.textContent =
            'Your RSVP message has been prepared. Click "Open WhatsApp" below if it did not open automatically.';
        }
        window.open(waUrl, '_blank', 'noopener,noreferrer');
      } else {
        if (waLink) waLink.hidden = true;
        if (resultTitle) resultTitle.textContent = 'RSVP Prepared (WhatsApp Number Pending Setup)';
        if (resultNote) {
          resultNote.textContent =
            'To enable direct WhatsApp sending, add the host WhatsApp number (e.g. "919876543210") to rsvp.whatsappNumber inside config.js. Meanwhile, you can copy your RSVP message below.';
        }
      }

      resultBox?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    });

    copyRsvpBtn?.addEventListener('click', async () => {
      if (!previewEl?.textContent) return;
      try {
        await copyText(previewEl.textContent);
        showToast('RSVP message copied to clipboard!');
      } catch {
        showToast('Please select and copy the RSVP message.');
      }
    });
  }

  /* --------------------------------------------------------------------------
     10. Floating Music Control (Respects Autoplay Policy)
     -------------------------------------------------------------------------- */
  function initMusicPlayer() {
    const btn = qs('#music-toggle-btn');
    const popover = qs('#music-popover');
    if (!btn) return;

    const src = (cfg.music?.src || '').trim();
    let audio = null;
    let isPlaying = false;
    let userPaused = false;
    let popoverTimer = null;

    function showMusicNotice(msg) {
      if (!popover) return;
      popover.textContent = msg;
      popover.hidden = false;
      clearTimeout(popoverTimer);
      popoverTimer = setTimeout(() => {
        popover.hidden = true;
      }, 4500);
    }

    if (src) {
      audio = new Audio(src);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = typeof cfg.music?.volume === 'number' ? cfg.music.volume : 0.45;
    } else {
      btn.setAttribute('aria-label', 'Background music (audio file not configured)');
    }

    function setPlayingUI(playing) {
      isPlaying = playing;
      btn.classList.toggle('is-playing', playing);
      btn.setAttribute('aria-pressed', String(playing));
      btn.setAttribute('aria-label', playing ? 'Pause background music' : 'Play background music');
    }

    function removeGestureListeners() {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('touchstart', onFirstGesture);
      window.removeEventListener('click', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    }

    async function attemptPlay(silent = false) {
      if (!audio) {
        if (!silent) {
          showMusicNotice(
            'Music is ready once you add an MP3 file in assets/audio/ and set music.src in config.js.'
          );
        }
        return false;
      }

      try {
        await audio.play();
        setPlayingUI(true);
        removeGestureListeners();
        return true;
      } catch {
        if (!silent) {
          showMusicNotice('Tap the music button again to start playback.');
        }
        return false;
      }
    }

    async function toggleMusic() {
      if (!audio) {
        await attemptPlay(false);
        return;
      }
      if (isPlaying) {
        userPaused = true;
        audio.pause();
        setPlayingUI(false);
      } else {
        userPaused = false;
        await attemptPlay(false);
      }
    }

    function onFirstGesture(e) {
      if (isPlaying || userPaused) return;
      if (e && btn.contains(e.target)) return;
      attemptPlay(true);
    }

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMusic();
    });

    if (audio) {
      if (cfg.music?.startOnFirstInteraction !== false) {
        window.addEventListener('pointerdown', onFirstGesture, { passive: true });
        window.addEventListener('touchstart', onFirstGesture, { passive: true });
        window.addEventListener('click', onFirstGesture, { passive: true });
        window.addEventListener('keydown', onFirstGesture);
      }
      if (cfg.music?.autoplayOnLoad !== false) {
        attemptPlay(true);
      }
    }
  }

  /* --------------------------------------------------------------------------
     11. Ambient Gold Particles & Falling Blush/Ivory Rose Petals Canvas
     -------------------------------------------------------------------------- */
  function initAmbientCanvas() {
    if (prefersReducedMotion) return;
    const canvas = qs('#ambient-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let rafId = null;

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();

    const isMobile = width < 768;
    const goldCount = isMobile ? 18 : 34;
    const petalCount = isMobile ? 7 : 14;

    const goldMotes = Array.from({ length: goldCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.9 + Math.random() * 2.1,
      vy: -(0.14 + Math.random() * 0.28),
      vx: (Math.random() - 0.5) * 0.22,
      alpha: 0.25 + Math.random() * 0.55,
      twinkle: Math.random() * Math.PI * 2,
    }));

    const petalColors = ['rgba(235, 203, 200, 0.72)', 'rgba(255, 249, 240, 0.72)', 'rgba(214, 180, 106, 0.4)'];
    const petals = Array.from({ length: petalCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size: 6 + Math.random() * 6,
      vy: 0.45 + Math.random() * 0.55,
      swayOffset: Math.random() * Math.PI * 2,
      swayAmp: 0.35 + Math.random() * 0.45,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      color: petalColors[Math.floor(Math.random() * petalColors.length)],
    }));

    function drawPetal(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.85, -p.size * 0.4, p.size * 0.65, p.size * 0.7, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.65, p.size * 0.7, -p.size * 0.85, -p.size * 0.4, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      for (const m of goldMotes) {
        m.x += m.vx;
        m.y += m.vy;
        m.twinkle += 0.025;
        if (m.y < -8) m.y = height + 8;
        if (m.x < -8) m.x = width + 8;
        if (m.x > width + 8) m.x = -8;

        const a = m.alpha * (0.65 + 0.35 * Math.sin(m.twinkle));
        ctx.fillStyle = `rgba(244, 228, 188, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
      }

      for (const p of petals) {
        p.swayOffset += 0.015;
        p.x += Math.sin(p.swayOffset) * p.swayAmp;
        p.y += p.vy;
        p.angle += p.spin;
        if (p.y > height + 18) {
          p.y = -18;
          p.x = Math.random() * width;
        }
        drawPetal(p);
      }

      rafId = requestAnimationFrame(step);
    }

    window.addEventListener('resize', resize, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        rafId = requestAnimationFrame(step);
      }
    });

    rafId = requestAnimationFrame(step);
  }

  /* --------------------------------------------------------------------------
     12. Scroll-Triggered Reveals, GSAP Choreography & Side Nav Tracking
     -------------------------------------------------------------------------- */
  function initScrollExperience() {
    const heroItems = qsa('.hero-reveal');
    const revealItems = qsa('.reveal-up, .reveal-left, .reveal-right');

    // Hero entrance choreography
    if (!prefersReducedMotion && window.gsap) {
      window.gsap.fromTo(
        heroItems,
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 1.05,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    } else {
      heroItems.forEach((el) => {
        el.style.opacity = '1';
      });
    }

    // IntersectionObserver ensures reliable reveal even without CDN GSAP
    if ('IntersectionObserver' in window && !prefersReducedMotion) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      revealItems.forEach((el) => io.observe(el));
    } else {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    }

    // Active Side Nav Dot Highlight
    const navDots = qsa('.side-nav__dot');
    const sections = navDots
      .map((dot) => qs(dot.getAttribute('href')))
      .filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const navObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = `#${entry.target.id}`;
              navDots.forEach((dot) => {
                dot.classList.toggle('is-active', dot.getAttribute('href') === id);
              });
            }
          });
        },
        { threshold: 0.42 }
      );
      sections.forEach((sec) => navObserver.observe(sec));
    }
  }

  /* --------------------------------------------------------------------------
     Bootstrap
     -------------------------------------------------------------------------- */
  document.addEventListener('DOMContentLoaded', () => {
    hydrateFromConfig();
    initInvitationEnvelope();
    initCalendarIntegration();
    initCountdown();
    initEventsTimeline();
    initStoryCarousel();
    initMomentsGallery();
    initVenueActions();
    initRsvpForm();
    initMusicPlayer();
    initAmbientCanvas();
    initScrollExperience();
  });
})();
