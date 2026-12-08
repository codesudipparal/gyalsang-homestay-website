(function () {
  if (window.__GYALSANG_SITE_INIT__) return;
  window.__GYALSANG_SITE_INIT__ = true;
  const DEFAULT_HERO_IMGS = {"sunrise": "images/hero-sunrise.jpg", "monastery": "images/hero-monastery.jpg", "room": "images/hero-room.jpg", "food": "images/hero-food.jpg"};

  const ICONS = {
    whatsapp: '<svg viewBox="0 0 24 24" fill="none" stroke="#1f8a4c" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>',
    star: '<svg viewBox="0 0 24 24" fill="#d88318" stroke="#d88318" stroke-width="1.5"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>',
    mountain: '<svg viewBox="0 0 24 24" fill="none" stroke="#5c5346" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m8 3 4 8 5-5 5 15H2L8 3z"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" fill="none" stroke="#785b6a" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>'
  };

  /* ============================================================================
     UNIVERSAL CLIENT CONFIG — EDIT ONLY THESE 3 BLOCKS FOR ANY HOMESTAY CLIENT
     ============================================================================ */
  const HOMESTAY_NAV_CONFIG = {
    brandLine1: 'GYALSANG',
    brandLine2: 'HOMESTAY',
    logoUrl: '',
    phoneDisplay: '+91 99073 16209',
    phoneDigits: '919907316209'
  };

  const HOMESTAY_BAR_CONFIG = {
    intervalMs: 4000,
    slides: [
      { enabled: true, logoUrl: '', icon: 'whatsapp', mainText: 'DIRECT BOOKING', smallText: 'from ₹1,300 + taxes · zero commission', ctaLabel: 'Book Now &rsaquo;', ctaHref: '#booking' },
      { enabled: true, logoUrl: '', icon: 'star', mainText: '4.8★ GOOGLE RATED', smallText: '120 verified reviews · 4.9 fusionstays', ctaLabel: 'Read Reviews &#8599;', ctaHref: '#reviews' },
      { enabled: true, logoUrl: '', icon: 'mountain', mainText: 'GYALSANG HOMESTAY', smallText: 'molatey tea garden · rooftop monastery · parking', ctaLabel: 'Explore Route &#8599;', ctaHref: '#route' },
      { enabled: false, logoUrl: '', icon: 'calendar', mainText: 'TABAKOSHI–MIRIK', smallText: '4 bedrooms · 3 baths · max 9 guests', ctaLabel: 'Check Dates &rsaquo;', ctaHref: '#booking' }
    ]
  };

  /* ==================== EASY IMAGE MANAGER (EDIT PATHS OR REPLACE FILES IN /images) ==================== */
  /* শুধু images/ ফোল্ডারে একই নামে নতুন ছবি রাখুন, অথবা এখানে ফাইলের নাম বদলে দিন */
  const CUSTOM_SECTION_IMGS = {
    valleyCottage: "images/valley-cottage.jpg",
    mistyCottages: "images/misty-cottages.jpg",
    woodenLoft:    "images/wooden-loft.jpg",
    hilltopStay:   "images/hilltop-stay.jpg",
    pineLodge:     "images/pine-lodge.jpg"
  };

  const HOMESTAY_HERO_CONFIG = {
    headingLine1: 'GYALSANG',
    headingLine2: 'HOMESTAY',
    intervalMs: 4600,
    rollingPlaceholders: [
      'Molatey Tea Garden Sunrise',
      'Private Rooftop Monastery',
      '4 Bedrooms · Max 9 Guests',
      'Simana View Point (12 km)',
      'Homemade Anda Curry & Tea'
    ],
    quickCards: [
      { label: 'BOOK DIRECT NOW', sub: 'From ₹1,300+taxes · Instant WhatsApp', target: '#booking', imgUrl: CUSTOM_SECTION_IMGS.woodenLoft, isBooking: true },
      { label: 'ROOMS & TARIFF REELS', sub: '4 Bedrooms · Max 9 Guests · Preview', target: '#rooms', imgUrl: CUSTOM_SECTION_IMGS.pineLodge, isBooking: false },
      { label: 'MIRIK–TABAKOSHI TRAIL', sub: 'Hand-Drawn Path & Weather Moods', target: '#route', imgUrl: CUSTOM_SECTION_IMGS.valleyCottage, isBooking: false }
    ],
    slides: [
      {
        imgUrl: CUSTOM_SECTION_IMGS.valleyCottage,
        caption: 'Molatey Tea Garden · Tabakoshi–Mirik, Darjeeling',
        subtitle: 'Wake up to quiet mountain slopes, pine breeze & tea-garden warmth'
      },
      {
        imgUrl: CUSTOM_SECTION_IMGS.hilltopStay,
        caption: 'Misty Hill Mornings · Clouds Over the Valley',
        subtitle: 'Slow peaceful mornings surrounded by Darjeeling mist near Mirik & Tabakoshi'
      },
      {
        imgUrl: CUSTOM_SECTION_IMGS.woodenLoft,
        caption: '4 Bedrooms · 3 Bathrooms · Max 9 Guests',
        subtitle: 'Warm cozy rooms with geyser, Wi-Fi, 4-wheeler parking & night valley views'
      },
      {
        imgUrl: CUSTOM_SECTION_IMGS.hilltopStay,
        caption: 'Green Hilltop Escape · Molatey & Dhajea Belt',
        subtitle: 'Lush green hills, local trails & authentic mountain hospitality from the host family'
      },
      {
        imgUrl: CUSTOM_SECTION_IMGS.pineLodge,
        caption: 'Direct Host Stay · From ₹1,300 + taxes / person',
        subtitle: 'Book directly with Gyalsang Homestay on WhatsApp with zero middleman fees'
      }
    ]
  };

  const HOMESTAY_STORY_CONFIG = {
    headingHtml: 'NOT JUST A HOMESTAY.<br />A HILLSIDE HOME.',
    p1: 'Tucked inside <strong>Molatey Tea Garden (Malate Sikari Busty)</strong> in the serene Dhajea / Tabakoshi–Mirik belt of Darjeeling (West Bengal – 734215), <strong>Gyalsang Homestay</strong> is a family-run <strong>4-bedroom</strong> mountain retreat (3 bathrooms, max 9 guests) surrounded by tea slopes.',
    p2: 'Managed personally by the owner and his wife, every stay brings warm family hospitality, clean rooms, fresh home-cooked meals, and a rare small private monastery right on the top floor.',
    quote: '“the owner and his wife made us feel like family member — it’s not just a homestay it’s home.”',
    attribution: '— Verified Google Maps Guests (May & Aug 2025)',
    ctaLabel: 'PLAN YOUR STAY →',
    ctaHref: '#booking'
  };

  /* ==================== TOAST HELPER ==================== */
  const toast = document.getElementById('promoToast');
  let toastTimer = null;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
  }

  /* ==================== SECTION 1: ANNOUNCEMENT BAR ==================== */
  const viewport = document.getElementById('promoViewport');
  const track = document.getElementById('promoTrack');
  const activeSlides = HOMESTAY_BAR_CONFIG.slides.filter((s) => s.enabled);

  if (!activeSlides.length) {
    viewport.style.display = 'none';
  } else {
    function createBarSlide(s, isClone) {
      const div = document.createElement('div');
      div.className = 'promo-slide';
      if (isClone) div.setAttribute('aria-hidden', 'true');
      const logoMarkup = s.logoUrl ? `<img src="${s.logoUrl}" alt="${s.mainText}" />` : (ICONS[s.icon] || ICONS.mountain);
      div.innerHTML = `
        <div class="promo-inner">
          <div class="promo-left">
            <span class="promo-logo-badge">${logoMarkup}</span>
            <span class="promo-main-text">${s.mainText}</span>
          </div>
          <div class="promo-right">
            <span class="promo-small-text">${s.smallText}</span>
            <a href="${s.ctaHref}" class="promo-cta" data-target="${s.ctaHref}">${s.ctaLabel}</a>
          </div>
        </div>
      `;
      return div;
    }
    track.innerHTML = '';
    activeSlides.forEach((s) => track.appendChild(createBarSlide(s, false)));
    if (activeSlides.length > 1) track.appendChild(createBarSlide(activeSlides[0], true));

    let barIdx = 0, barTimer = null, barBusy = false;
    const barTotal = activeSlides.length;
    function barGo(target) {
      if (barTotal <= 1 || barBusy) return;
      barBusy = true;
      barIdx = target;
      track.classList.remove('no-transition');
      track.style.transform = `translateX(-${barIdx * 100}%)`;
      if (barIdx === barTotal) {
        setTimeout(() => { track.classList.add('no-transition'); barIdx = 0; track.style.transform = 'translateX(0%)'; barBusy = false; }, 720);
      } else {
        setTimeout(() => { barBusy = false; }, 720);
      }
    }
    function barStart() { if (barTimer) clearInterval(barTimer); if (barTotal > 1) barTimer = setInterval(() => barGo(barIdx + 1), HOMESTAY_BAR_CONFIG.intervalMs); }
    document.getElementById('promoNext').addEventListener('click', () => { barGo(barIdx + 1); barStart(); });
    document.getElementById('promoPrev').addEventListener('click', () => {
      if (barTotal <= 1 || barBusy) return;
      if (barIdx === 0) {
        track.classList.add('no-transition'); barIdx = barTotal; track.style.transform = `translateX(-${barIdx * 100}%)`;
        requestAnimationFrame(() => requestAnimationFrame(() => barGo(barTotal - 1)));
      } else { barGo(barIdx - 1); }
      barStart();
    });
    viewport.addEventListener('mouseenter', () => { if (barTimer) clearInterval(barTimer); });
    viewport.addEventListener('mouseleave', barStart);
    track.addEventListener('click', (e) => {
      const link = e.target.closest('.promo-cta');
      if (!link) return;
      const id = link.getAttribute('data-target').replace('#', '');
      if (!document.getElementById(id)) { e.preventDefault(); showToast(`Section #${id} will connect automatically once added.`); }
    });
    barStart();
  }

  /* ==================== SECTION 2: STICKY MOVING NAVBAR ==================== */
  const navbar = document.getElementById('navbar');
  document.getElementById('navBrandLogo').innerHTML = HOMESTAY_NAV_CONFIG.logoUrl
    ? `<img src="${HOMESTAY_NAV_CONFIG.logoUrl}" alt="${HOMESTAY_NAV_CONFIG.brandLine1}" />` : ICONS.mountain;
  document.getElementById('navBrandName').innerHTML = `<span>${HOMESTAY_NAV_CONFIG.brandLine1}</span><span>${HOMESTAY_NAV_CONFIG.brandLine2}</span>`;
  document.getElementById('drawerBrandTitle').textContent = `${HOMESTAY_NAV_CONFIG.brandLine1} ${HOMESTAY_NAV_CONFIG.brandLine2}`;
  document.getElementById('modalPhoneText').textContent = HOMESTAY_NAV_CONFIG.phoneDisplay;
  document.getElementById('modalCallLink').href = `tel:+${HOMESTAY_NAV_CONFIG.phoneDigits}`;
  document.getElementById('modalWaLink').href = 'https://wa.me/919907316209';

  window.addEventListener('scroll', () => { navbar.classList.toggle('scrolled', window.scrollY > 24); }, { passive: true });

  const moreDrop = document.getElementById('moreDrop');
  const langDrop = document.getElementById('langDrop');
  function closeDrops() { moreDrop.classList.remove('open'); langDrop.classList.remove('open'); }
  moreDrop.querySelector('button').addEventListener('click', (e) => { e.stopPropagation(); const w = moreDrop.classList.contains('open'); closeDrops(); if (!w) moreDrop.classList.add('open'); });
  document.getElementById('langToggleBtn').addEventListener('click', (e) => { e.stopPropagation(); const w = langDrop.classList.contains('open'); closeDrops(); if (!w) langDrop.classList.add('open'); });
  document.addEventListener('click', closeDrops);

  const NAV_I18N = {
    en: { label: 'English', home: 'Home', rooms: 'Rooms & Tariff', route: 'Scenic Route', gallery: 'Gallery', reviews: 'Reviews', more: 'More', book: 'BOOK DIRECT' },
    bn: { label: 'বাংলা', home: 'হোম', rooms: 'রুম ও ভাড়া', route: 'পাহাড়ি পথ', gallery: 'গ্যালারি', reviews: 'রিভিউ', more: 'আরও', book: 'সরাসরি বুক করুন' },
    hi: { label: 'हिन्दी', home: 'होम', rooms: 'कमरे व किराया', route: 'पहाड़ी रास्ता', gallery: 'गैलरी', reviews: 'रिव्यू', more: 'और देखें', book: 'सीधा बुक करें' }
  };
  document.querySelectorAll('[data-lang]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const d = NAV_I18N[btn.dataset.lang] || NAV_I18N.en;
      document.getElementById('currentLangLabel').textContent = d.label;
      document.querySelectorAll('[data-i18n]').forEach((el) => { const k = el.getAttribute('data-i18n'); if (d[k]) el.textContent = d[k]; });
      closeDrops();
      showToast(`Language switched to ${d.label}`);
    });
  });

  const backdrop = document.getElementById('backdrop');
  const drawer = document.getElementById('mobileDrawer');
  const contactModal = document.getElementById('contactModal');
  function closeOverlays() { backdrop.classList.remove('open'); drawer.classList.remove('open'); contactModal.classList.remove('open'); const lb = document.getElementById('galleryLightbox'); if (lb) lb.classList.remove('open'); const bm = document.getElementById('bookingModal'); if (bm) bm.classList.remove('open'); const fm = document.getElementById('feedbackModal'); if (fm) fm.classList.remove('open'); const gm = document.getElementById('guideModal'); if (gm) gm.classList.remove('open'); const sm = document.getElementById('roomShortModal'); if (sm) { sm.classList.remove('open'); const v = sm.querySelector('video'); if (v) { v.pause(); v.currentTime = 0; } } }
  document.getElementById('openDrawerBtn').addEventListener('click', () => { closeDrops(); backdrop.classList.add('open'); drawer.classList.add('open'); });
  document.getElementById('openContactBtn').addEventListener('click', () => { closeDrops(); backdrop.classList.add('open'); contactModal.classList.add('open'); });
  document.getElementById('closeDrawerBtn').addEventListener('click', closeOverlays);
  document.getElementById('closeModalBtn').addEventListener('click', closeOverlays);
  backdrop.addEventListener('click', closeOverlays);

  document.querySelectorAll('[data-nav-link]').forEach((el) => {
    el.addEventListener('click', (e) => {
      closeOverlays(); closeDrops();
      const id = el.getAttribute('href').replace('#', '');
      if (el.classList.contains('nav-link')) {
        document.querySelectorAll('.nav-link').forEach((n) => n.classList.remove('active'));
        el.classList.add('active');
      }
      if (!document.getElementById(id)) { e.preventDefault(); showToast(`Section #${id} will connect automatically once added.`); }
    });
  });

  /* ==================== SECTION 3: HERO STAGE LOGIC ==================== */
  document.getElementById('heroHeading').innerHTML = `${HOMESTAY_HERO_CONFIG.headingLine1}<br />${HOMESTAY_HERO_CONFIG.headingLine2}`;

  // Rolling Search Placeholder (guarded safely when Hero Search Bar is replaced by Direct CTA)
  const rollingList = document.getElementById('rollingList');
  const heroSearchInput = document.getElementById('heroSearchInput');
  const rollingPlaceholder = document.getElementById('rollingPlaceholder');
  const heroSearchForm = document.getElementById('heroSearchForm');
  if (rollingList && heroSearchInput && rollingPlaceholder && heroSearchForm) {
    const rollItems = HOMESTAY_HERO_CONFIG.rollingPlaceholders;
    rollingList.innerHTML = '';
    [...rollItems, rollItems[0]].forEach((p) => {
      const item = document.createElement('div');
      item.className = 'rolling-item';
      item.textContent = p;
      rollingList.appendChild(item);
    });
    let rollIdx = 0;
    setInterval(() => {
      if (document.activeElement === heroSearchInput || heroSearchInput.value.trim()) return;
      rollIdx++;
      rollingList.classList.remove('no-transition');
      rollingList.style.transform = `translateY(-${rollIdx * 18}px)`;
      if (rollIdx === rollItems.length) {
        setTimeout(() => {
          rollingList.classList.add('no-transition');
          rollIdx = 0;
          rollingList.style.transform = 'translateY(0px)';
        }, 980);
      }
    }, 3800);
    heroSearchInput.addEventListener('input', () => {
      rollingPlaceholder.classList.toggle('hidden', heroSearchInput.value.length > 0);
    });
    heroSearchForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = heroSearchInput.value.trim();
      showToast(q ? `Searching homestay info for "${q}"...` : 'Type any topic (rooms, tariff, route, food)');
    });
  }

  // 3 Quick-Action Cards
  const heroCardsEl = document.getElementById('heroCards');
  heroCardsEl.innerHTML = '';
  HOMESTAY_HERO_CONFIG.quickCards.forEach((c) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'hero-card' + (c.isBooking ? ' is-booking' : '');
    btn.innerHTML = `
      <span class="hero-card-left">
        ${c.isBooking
          ? `<span class="hero-card-thumb hero-book-pen-icon" aria-hidden="true"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M12.5 11.5 17 7l1.5 1.5-4.5 4.5-2 .5.5-2z"/></svg></span>`
          : `<img src="${c.imgUrl}" alt="${c.label}" class="hero-card-thumb" />`
        }
        <span>
          <span class="hero-card-label">${c.label}</span>
          ${c.sub ? `<span class="hero-card-sub">${c.sub}</span>` : ''}
        </span>
      </span>
      <span>&rarr;</span>
    `;
    btn.addEventListener('click', () => {
      const id = c.target.replace('#', '');
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
      else showToast(`"${c.label}" will jump to #${id} once added.`);
    });
    heroCardsEl.appendChild(btn);
  });

  // 4-Image Auto-Slider
  const heroTrack = document.getElementById('heroTrack');
  const heroDots = document.getElementById('heroDots');
  const heroSubtitle = document.getElementById('heroSubtitle');
  const hSlides = HOMESTAY_HERO_CONFIG.slides;
  const hTotal = hSlides.length;

  heroTrack.innerHTML = '';
  heroDots.innerHTML = '';
  const slideEls = [];
  hSlides.forEach((s, i) => {
    const div = document.createElement('div');
    div.className = 'slide' + (i === 0 ? ' active' : '');
    div.innerHTML = `<img src="${s.imgUrl}" alt="${s.caption}" class="slide-img" decoding="async" /><span class="slide-caption-pill">${s.caption}</span>`;
    heroTrack.appendChild(div);
    slideEls.push(div);

    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'slider-dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Slide ${i + 1}`);
    dot.addEventListener('click', () => { goHero(i); startHeroAuto(); });
    heroDots.appendChild(dot);
  });
  heroSubtitle.textContent = hSlides[0].subtitle;

  let hIdx = 0, hTimer = null;
  function setHeroSubtitle(idx) {
    heroSubtitle.classList.add('fading');
    setTimeout(() => {
      heroSubtitle.textContent = hSlides[idx].subtitle;
      heroSubtitle.classList.remove('fading');
    }, 220);
  }
  function goHero(target) {
    hIdx = ((target % hTotal) + hTotal) % hTotal;
    slideEls.forEach((el, i) => el.classList.toggle('active', i === hIdx));
    heroDots.querySelectorAll('.slider-dot').forEach((d, i) => d.classList.toggle('active', i === hIdx));
    setHeroSubtitle(hIdx);
  }
  function startHeroAuto() {
    if (hTimer) clearInterval(hTimer);
    hTimer = setInterval(() => goHero(hIdx + 1), HOMESTAY_HERO_CONFIG.intervalMs);
  }
  document.getElementById('heroNext').addEventListener('click', () => { goHero(hIdx + 1); startHeroAuto(); });
  document.getElementById('heroPrev').addEventListener('click', () => { goHero(hIdx <= 0 ? hTotal - 1 : hIdx - 1); startHeroAuto(); });
  startHeroAuto();

  /* ==================== SECTION 4: OUR STORY LOGIC ==================== */
  document.getElementById('storyHeading').innerHTML = HOMESTAY_STORY_CONFIG.headingHtml;
  document.getElementById('storyP1').innerHTML = HOMESTAY_STORY_CONFIG.p1;
  document.getElementById('storyP2').innerHTML = HOMESTAY_STORY_CONFIG.p2;
  document.getElementById('storyQuote').textContent = HOMESTAY_STORY_CONFIG.quote;
  document.getElementById('storyAttr').textContent = HOMESTAY_STORY_CONFIG.attribution;
  document.getElementById('storyCtaLabel').textContent = HOMESTAY_STORY_CONFIG.ctaLabel;
  document.getElementById('storyCta').href = HOMESTAY_STORY_CONFIG.ctaHref;

  /* ==================== SECTION 5: HAND-CRAFTED DRY-DRAWING PATH LOGIC ==================== */
  const ROUTE_EXTRA_IMGS = {
    river: "images/route-river.jpg",
    lake: "images/route-lake.jpg"
  };

  const GYALSANG_HOMESTAY = {
    name: "Gyalsang Homestay",
    area: "Molatey Tea Garden (Malate Sikari Busty), Tabakoshi–Mirik",
    plusCode: "W5RR+5XF",
    mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Gyalsang+Homestay,+Molatey+Tea+Garden,+Darjeeling,+West+Bengal+734215&travelmode=driving",
    // উপরের Google Maps লিংক থেকে সঠিক decimal lat/lng কপি করে বসান:
    lat: null,
    lng: null
  };

  const ROUTE_CORRIDORS = {
    south_plains: [
      {
        name: "Tingling View Point",
        tag: "চা-বাগান ও হিমালয় প্যানোরামা",
        subtitle: "Morning mist over terraced tea slopes along the scenic approach from Siliguri / NJP.",
        mapUrl: "https://maps.google.com/maps?cid=8513849377538778871",
        img: CUSTOM_SECTION_IMGS.valleyCottage
      },
      {
        name: "Sumendu Lake (Mirik)",
        tag: "পাইন বন ও লেকসাইড ব্রেক",
        subtitle: "Pause for hot Darjeeling tea by the pine-lined lakeside before descending toward Tabakoshi.",
        mapUrl: "https://maps.google.com/maps?cid=9156692290927945854",
        img: CUSTOM_SECTION_IMGS.pineLodge
      },
      {
        name: "Rameety Dara View Point",
        tag: "মিরিক ভ্যালি ভিউ",
        subtitle: "Quiet hilltop bend offering sweeping valley frames before turning into Molatey.",
        mapUrl: "https://maps.google.com/maps?cid=9604022494546540897",
        img: CUSTOM_SECTION_IMGS.hilltopStay
      },
      {
        name: "Gyalsang Homestay (Molatey)",
        tag: "আপনার গন্তব্য · চা-বাগানের কোলে",
        subtitle: "Check in at Molatey Tea Garden (4 Bedrooms · Max 9 Guests · Plus Code W5RR+5XF).",
        mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Gyalsang+Homestay,+Molatey+Tea+Garden,+Darjeeling,+West+Bengal+734215&travelmode=driving",
        img: CUSTOM_SECTION_IMGS.pineLodge
      }
    ],
    north_hills: [
      {
        name: "Simana View Point",
        tag: "ইন্দো-নেপাল বর্ডার ও কাঞ্চনজঙ্ঘা ভিউ",
        subtitle: "High ridge viewpoint along the Darjeeling–Mirik hill road on clear mornings.",
        mapUrl: "https://maps.google.com/maps?cid=15403370997286579437",
        img: CUSTOM_SECTION_IMGS.pineLodge
      },
      {
        name: "Gopaldhara Tea Estate",
        tag: "উঁচু পাহাড়ের চা-বাগান ও টি-টেস্টিং",
        subtitle: "Lush high-altitude tea gardens leading down toward Mirik and Tabakoshi.",
        mapUrl: "https://maps.google.com/maps?cid=9367485445997802533",
        img: CUSTOM_SECTION_IMGS.valleyCottage
      },
      {
        name: "Gyalsang Homestay (Molatey)",
        tag: "আপনার গন্তব্য · চা-বাগানের কোলে",
        subtitle: "Warm mountain welcome, cozy interiors, and quiet tea-garden evenings.",
        mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Gyalsang+Homestay,+Molatey+Tea+Garden,+Darjeeling,+West+Bengal+734215&travelmode=driving",
        img: CUSTOM_SECTION_IMGS.woodenLoft
      }
    ],
    local_walk: [
      {
        name: "Molatey Tea Garden Trail",
        tag: "সকালের চা-বাগান হাঁটা",
        subtitle: "Slow morning walk right outside the homestay through misty tea bushes.",
        mapUrl: "https://www.google.com/maps/dir/?api=1&destination=Gyalsang+Homestay,+Molatey+Tea+Garden,+Darjeeling,+West+Bengal+734215&travelmode=driving",
        img: CUSTOM_SECTION_IMGS.hilltopStay
      },
      {
        name: "Kalikhola Waterfall",
        tag: "হোমস্টের কাছের ঝর্ণা (মালিকের নির্দেশনা নিন)",
        subtitle: "Ask the host for the local village trail and safe seasonal water-flow tips.",
        mapUrl: null,
        img: CUSTOM_SECTION_IMGS.hilltopStay
      },
      {
        name: "Rangbhang Riverside",
        tag: "নদীর ধারে নিরিবিলি সময়",
        subtitle: "Unwind beside clear mountain streams and pebble banks in the Tabakoshi valley.",
        mapUrl: null,
        img: CUSTOM_SECTION_IMGS.woodenLoft
      }
    ]
  };

  function getDistanceKm(lat1, lng1, lat2, lng2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) ** 2 +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) * Math.sin(dLng / 2) ** 2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }

  function pickCorridor(userLat, userLng, homeLat, homeLng) {
    const distKm = getDistanceKm(userLat, userLng, homeLat, homeLng);
    if (distKm <= 10) return { mode: "local_walk", stops: ROUTE_CORRIDORS.local_walk, distKm };
    return userLat > homeLat + 0.03
      ? { mode: "north_hills", stops: ROUTE_CORRIDORS.north_hills, distKm }
      : { mode: "south_plains", stops: ROUTE_CORRIDORS.south_plains, distKm };
  }

  const SNAKE_PATHS = {
    4: {
      vb: "0 0 900 720",
      // Starts Upper-Left -> curves Right -> curves Left -> finishes Lower-Right
      d: "M120,45 C420,45 790,115 790,235 C790,365 110,365 110,490 C110,615 480,665 780,670"
    },
    3: {
      vb: "0 0 900 540",
      // Starts Upper-Left -> curves Right -> finishes Lower-Left/Center
      d: "M120,45 C440,45 790,130 790,270 C790,415 390,465 160,485"
    }
  };

  const CORRIDOR_LABELS = {
    south_plains: "South Plains Corridor · NJP / Siliguri / Mirik → Gyalsang Homestay",
    north_hills: "North Hills Corridor · Darjeeling / Simana → Gyalsang Homestay",
    local_walk: "Local Walk Trail · Molatey Tea Garden, Kalikhola & Rangbhang"
  };

  const WEATHER_HINTS = {
    sunrise: "Clear Sunrise: crisp golden views across Molatey & Mirik tea slopes",
    misty: "Misty Hills: drifting clouds along Simana & Mirik — keep light woollens handy",
    monsoon: "Monsoon Green: lush emerald tea gardens & full Kalikhola / Rangbhang flow"
  };

  let currentCorridor = 'south_plains';
  let snakeTotalLen = 0;

  const snakeStage = document.getElementById('snakeStage');
  const snakeSvg = document.getElementById('snakeSvg');
  const snakeUnder = document.getElementById('snakeUnder');
  const snakeInk = document.getElementById('snakeInk');
  const snakeDash = document.getElementById('snakeDash');
  const snakeStopsList = document.getElementById('snakeStopsList');

  function updateSnakeOnScroll() {
    if (!snakeTotalLen) return;
    const rect = snakeStage.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    // Progress 0.15 when section enters bottom of screen -> 1.0 as user scrolls through it
    const raw = (vh * 0.78 - rect.top) / (rect.height * 0.82);
    const progress = Math.max(0.16, Math.min(1, raw));

    snakeInk.style.strokeDashoffset = (snakeTotalLen * (1 - progress)).toFixed(1);

    const cards = snakeStopsList.querySelectorAll('.snake-card');
    cards.forEach((card, idx) => {
      const threshold = idx / Math.max(1, cards.length - 1) * 0.85;
      card.classList.toggle('reached', progress >= threshold);
    });
  }

  function renderCorridor(mode, customStatus) {
    currentCorridor = mode;
    const stops = ROUTE_CORRIDORS[mode];
    const cfg = SNAKE_PATHS[stops.length] || SNAKE_PATHS[4];

    document.querySelectorAll('.corridor-tab').forEach((t) => t.classList.toggle('active', t.dataset.corridor === mode));
    document.getElementById('routeStatusText').textContent = customStatus || CORRIDOR_LABELS[mode];

    snakeSvg.setAttribute('viewBox', cfg.vb);
    snakeUnder.setAttribute('d', cfg.d);
    snakeInk.setAttribute('d', cfg.d);
    snakeDash.setAttribute('d', cfg.d);

    try {
      snakeTotalLen = snakeInk.getTotalLength();
      snakeInk.style.strokeDasharray = snakeTotalLen;
    } catch (e) {
      snakeTotalLen = 1800;
    }

    snakeStopsList.innerHTML = '';
    stops.forEach((s, i) => {
      const isDest = s.name.includes('Gyalsang Homestay');
      const alignClass = (i % 2 === 0) ? 'align-left' : 'align-right';
      const row = document.createElement('div');
      row.className = `snake-row ${alignClass}`;

      const linkMarkup = s.mapUrl
        ? (isDest
            ? `<a href="${s.mapUrl}" target="_blank" rel="noopener noreferrer" class="brush-btn brush-btn--accent brush-btn--sm">GET DIRECTIONS &rarr;</a>`
            : `<a href="${s.mapUrl}" target="_blank" rel="noopener noreferrer" class="snake-map-link">Open Stop on Google Maps &#8599;</a>`)
        : `<span style="font-size:11px;font-weight:600;color:#7a6c5e;">🌿 Ask host for local walking path</span>`;

      row.innerHTML = `
        <div class="snake-card ${isDest ? 'is-dest' : ''} reached">
          <img src="${s.img}" alt="${s.name}" class="snake-card-thumb" />
          <div>
            <div class="snake-badge-row">
              <span class="snake-step-dot">${isDest ? '★' : (i + 1)}</span>
              <span class="snake-kicker">${isDest ? 'DESTINATION · PLUS CODE ' + GYALSANG_HOMESTAY.plusCode : 'STOP ' + (i + 1) + ' OF ' + stops.length}</span>
            </div>
            <div class="snake-title">${s.name}</div>
            <div class="snake-tag">${s.tag}</div>
            ${s.subtitle ? `<div class="snake-subtitle">${s.subtitle}</div>` : ""}
            <div class="snake-link-row">${linkMarkup}</div>
          </div>
        </div>
      `;
      snakeStopsList.appendChild(row);
    });

    updateSnakeOnScroll();
  }

  document.querySelectorAll('.corridor-tab').forEach((tab) => {
    tab.addEventListener('click', () => renderCorridor(tab.dataset.corridor));
  });

  document.querySelectorAll('.weather-pill').forEach((pill) => {
    pill.addEventListener('click', () => {
      document.querySelectorAll('.weather-pill').forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
      const w = pill.dataset.weather;
      snakeStage.classList.remove('mode-misty', 'mode-monsoon');
      if (w === 'misty') snakeStage.classList.add('mode-misty');
      if (w === 'monsoon') snakeStage.classList.add('mode-monsoon');
      document.getElementById('routeWeatherHint').textContent = WEATHER_HINTS[w];
    });
  });

  document.getElementById('detectRouteBtn').addEventListener('click', () => {
    if (GYALSANG_HOMESTAY.lat === null || GYALSANG_HOMESTAY.lng === null) {
      showToast('Add verified lat/lng in GYALSANG_HOMESTAY config to enable GPS auto-pick, or tap any corridor tab.');
      return;
    }
    if (!navigator.geolocation) {
      showToast('Geolocation not supported — choose your corridor tab below.');
      return;
    }
    showToast('Checking your direction to Gyalsang Homestay...');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const res = pickCorridor(pos.coords.latitude, pos.coords.longitude, GYALSANG_HOMESTAY.lat, GYALSANG_HOMESTAY.lng);
        renderCorridor(res.mode, `Auto-Detected: ~${Math.round(res.distKm)} km away · ${CORRIDOR_LABELS[res.mode]}`);
        showToast(`Best corridor selected: ${res.mode.replace('_', ' ')}`);
      },
      () => showToast('Location permission declined — select your arrival route manually.')
    );
  });

  window.addEventListener('scroll', updateSnakeOnScroll, { passive: true });
  renderCorridor('south_plains');



  // Auto-close other dropdowns when one opens
  document.querySelectorAll('.nav-dropdown, .dropdown').forEach((dd) => {
    dd.addEventListener('click', (ev) => {
      document.querySelectorAll('.nav-dropdown.open, .dropdown.open').forEach((other) => {
        if (other !== dd) other.classList.remove('open');
      });
    });
  });
  document.addEventListener('click', (ev) => {
    if (!ev.target.closest('.nav-dropdown, .dropdown')) {
      document.querySelectorAll('.nav-dropdown.open, .dropdown.open').forEach((other) => other.classList.remove('open'));
    }
  });

  /* ==================== SECTION 6: ROOMS & TARIFF (SHORTS CARDS + REEL MODAL) ==================== */
  /* Replace demo image / add real MP4 URL in videoUrl when owner shares room videos */
  const ROOMS_SHORTS_CONFIG = [
    {
      badge: "REAL ROOM PHOTOS COMING SOON",
      title: "Valley View Stay",
      subtitle: "Quiet mountain surroundings & fresh morning tea views.",
      tariff: "From ₹1,300 + taxes / person",
      meta: "4 Bedrooms total · Max 9 Guests · Check-in 12:00 PM",
      image: CUSTOM_SECTION_IMGS.valleyCottage,
      videoUrl: ""
    },
    {
      badge: "REAL ROOM PHOTOS COMING SOON",
      title: "Misty Hill Escape",
      subtitle: "Slow mornings in the clouds near Molatey Tea Garden & Tabakoshi valley.",
      tariff: "From ₹1,300 + taxes / person",
      meta: "Couple Friendly · Confirm meal plan & room availability on WhatsApp",
      image: CUSTOM_SECTION_IMGS.hilltopStay,
      videoUrl: ""
    },
    {
      badge: "REAL ROOM PHOTOS COMING SOON",
      title: "Cozy Wooden Corner",
      subtitle: "Warm evening lighting and peaceful hill-night ambiance inside your stay.",
      tariff: "From ₹1,300 + taxes / person",
      meta: "3 Bathrooms total · Check-out 10:00–11:00 AM",
      image: CUSTOM_SECTION_IMGS.woodenLoft,
      videoUrl: ""
    },
    {
      badge: "REAL ROOM PHOTOS COMING SOON",
      title: "Green Hilltop Panorama",
      subtitle: "Lush tea slopes and forest canopy views right around Molatey & Dhajea.",
      tariff: "From ₹1,300 + taxes / person",
      meta: "Direct host booking · No middleman commission",
      image: CUSTOM_SECTION_IMGS.hilltopStay,
      videoUrl: ""
    },
    {
      badge: "REAL ROOM PHOTOS COMING SOON",
      title: "Pine Ridge Retreat",
      subtitle: "Crisp mountain air, tall pines, and family-friendly group stays up to 9 guests.",
      tariff: "From ₹1,300 + taxes / person",
      meta: "Local ID & Pets not allowed · Ask host for seasonal group rates",
      image: CUSTOM_SECTION_IMGS.pineLodge,
      videoUrl: ""
    }
  ];

  const roomsShortsTrack = document.getElementById('roomsShortsTrack');
  const roomShortModal = document.getElementById('roomShortModal');
  const shortMediaStage = document.getElementById('shortMediaStage');
  const shortModalBadge = document.getElementById('shortModalBadge');
  const shortModalTitle = document.getElementById('shortModalTitle');
  const shortModalSubtitle = document.getElementById('shortModalSubtitle');
  const shortModalMeta = document.getElementById('shortModalMeta');
  const shortModalCounter = document.getElementById('shortModalCounter');
  const shortProgressFill = document.getElementById('shortProgressFill');
  let activeShortIdx = 0;

  function getLiveOwnerPricing() {
    if (window.HomestayStore) {
      const st = window.HomestayStore.getStateSync();
      const d = window.HomestayStore.calculateDiscount(
        st.pricing.originalRatePerPerson,
        st.pricing.offerRatePerPerson
      );
      return {
        originalPrice: d.originalPrice,
        offerPrice: d.offerPrice,
        savings: d.savings,
        percent: d.percent,
        hasDiscount: d.hasDiscount,
        offerLabel: st.pricing.offerLabel || 'Direct Host Booking Offer'
      };
    }
    return { originalPrice: 1300, offerPrice: 1300, savings: 0, percent: 0, hasDiscount: false, offerLabel: '' };
  }

  function getDynamicTariffHtml() {
    const p = getLiveOwnerPricing();
    const fmt = (n) => '₹' + Math.round(n).toLocaleString('en-IN');
    if (p.hasDiscount) {
      return `<span class="short-orig-price">${fmt(p.originalPrice)}</span>${fmt(p.offerPrice)} + taxes / person <span class="short-discount-badge">${p.percent}% OFF</span>`;
    }
    return `From ${fmt(p.offerPrice)} + taxes / person`;
  }

  function updateLiveOfferRibbon() {
    const heroPriceEl = document.getElementById('heroInstantPrice');
    if (heroPriceEl) {
      const hp = getLiveOwnerPricing();
      heroPriceEl.textContent = hp.hasDiscount
        ? `₹${hp.offerPrice.toLocaleString('en-IN')}/person · ${hp.percent}% OFF`
        : `From ₹${hp.offerPrice.toLocaleString('en-IN')}/person`;
    }
    const ribbon = document.getElementById('liveOfferRibbon');
    if (!ribbon) return;
    const p = getLiveOwnerPricing();
    if (p.hasDiscount) {
      ribbon.style.display = 'flex';
      document.getElementById('liveOfferPill').textContent = `${p.percent}% OFF · SAVE ₹${p.savings.toLocaleString('en-IN')}`;
      document.getElementById('liveOfferText').textContent = `${p.offerLabel}: ₹${p.offerPrice.toLocaleString('en-IN')}/person (Regular ₹${p.originalPrice.toLocaleString('en-IN')})`;
    } else {
      ribbon.style.display = 'none';
    }
  }

  function renderRoomShorts() {
    updateLiveOfferRibbon();
    if (!roomsShortsTrack) return;
    roomsShortsTrack.innerHTML = '';
    const loopedShorts = [...ROOMS_SHORTS_CONFIG, ...ROOMS_SHORTS_CONFIG];
    loopedShorts.forEach((item, rawIdx) => {
      const idx = rawIdx % ROOMS_SHORTS_CONFIG.length;
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'short-card';
      card.setAttribute('role', 'listitem');
      card.setAttribute('aria-label', `Open ${item.title} preview`);
      card.innerHTML = `
        <img src="${item.image}" alt="${item.title}" class="short-card-img" loading="lazy" decoding="async" />
        <div class="short-card-top">
          <span class="short-pill">${item.badge}</span>
          <span class="short-play-badge" aria-hidden="true"><svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor"><polygon points="6,4 20,12 6,20"/></svg></span>
        </div>
        <div class="short-card-body">
          <h3 class="short-card-title">${item.title}</h3>
          <p class="short-card-subtitle">${item.subtitle}</p>
          <span class="short-card-tariff">${getDynamicTariffHtml()}</span>
        </div>
      `;
      card.addEventListener('click', () => openRoomShort(idx));
      roomsShortsTrack.appendChild(card);
    });
  }

  function openRoomShort(idx) {
    if (!roomShortModal || !ROOMS_SHORTS_CONFIG.length) return;
    activeShortIdx = (idx + ROOMS_SHORTS_CONFIG.length) % ROOMS_SHORTS_CONFIG.length;
    const item = ROOMS_SHORTS_CONFIG[activeShortIdx];

    closeOverlays();
    backdrop.classList.add('open');
    roomShortModal.classList.add('open');

    if (shortMediaStage) {
      if (item.videoUrl) {
        shortMediaStage.innerHTML = `<video src="${item.videoUrl}" autoplay muted loop playsinline controls></video>`;
      } else {
        shortMediaStage.innerHTML = `<img src="${item.image}" alt="${item.title}" class="ken-burns" />`;
      }
    }
    if (shortModalBadge) shortModalBadge.textContent = item.badge;
    if (shortModalTitle) shortModalTitle.textContent = item.title;
    if (shortModalSubtitle) shortModalSubtitle.textContent = item.subtitle;
    if (shortModalMeta) shortModalMeta.textContent = `${item.tariff} · ${item.meta}`;
    if (shortModalCounter) shortModalCounter.textContent = `${activeShortIdx + 1} / ${ROOMS_SHORTS_CONFIG.length}`;

    if (shortProgressFill) {
      shortProgressFill.classList.remove('running');
      void shortProgressFill.offsetWidth;
      shortProgressFill.classList.add('running');
    }
  }

  const roomsPrevBtn = document.getElementById('roomsPrevBtn');
  const roomsNextBtn = document.getElementById('roomsNextBtn');
  if (roomsPrevBtn && roomsShortsTrack) {
    roomsPrevBtn.addEventListener('click', () => roomsShortsTrack.scrollBy({ left: -260, behavior: 'smooth' }));
  }
  if (roomsNextBtn && roomsShortsTrack) {
    roomsNextBtn.addEventListener('click', () => roomsShortsTrack.scrollBy({ left: 260, behavior: 'smooth' }));
  }

  const closeShortModalBtn = document.getElementById('closeShortModalBtn');
  if (closeShortModalBtn) closeShortModalBtn.addEventListener('click', closeOverlays);

  const shortPrevBtn = document.getElementById('shortPrevBtn');
  const shortNextBtn = document.getElementById('shortNextBtn');
  if (shortPrevBtn) shortPrevBtn.addEventListener('click', () => openRoomShort(activeShortIdx - 1));
  if (shortNextBtn) shortNextBtn.addEventListener('click', () => openRoomShort(activeShortIdx + 1));

  const shortBookNowBtn = document.getElementById('shortBookNowBtn');
  if (shortBookNowBtn) {
    shortBookNowBtn.addEventListener('click', () => {
      if (typeof openBookingPopup === 'function') openBookingPopup();
    });
  }

  const roomsAskTariffBtn = document.getElementById('roomsAskTariffBtn');
  if (roomsAskTariffBtn) {
    roomsAskTariffBtn.addEventListener('click', () => {
      if (typeof openBookingPopup === 'function') openBookingPopup();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (!roomShortModal || !roomShortModal.classList.contains('open')) return;
    if (e.key === 'ArrowRight') openRoomShort(activeShortIdx + 1);
    if (e.key === 'ArrowLeft') openRoomShort(activeShortIdx - 1);
  });

  renderRoomShorts();

  /* ==================== SECTION 7: INTERACTIVE GALLERY & LIGHTBOX LOGIC ==================== */
  const HOMESTAY_GALLERY_CONFIG = [
    { cat: 'views', catLabel: 'Views', title: 'Molatey Tea Garden Sunrise', desc: 'Golden morning light over terraced tea slopes seen right from the wooden balcony.', img: DEFAULT_HERO_IMGS.sunrise },
    { cat: 'rooms', catLabel: 'Rooms', title: 'Clean Wooden Hill Bedroom', desc: 'Warm timber interiors, crisp bedding, private bathroom, geyser & mountain window views.', img: DEFAULT_HERO_IMGS.room },
    { cat: 'views', catLabel: 'Unique', title: 'Private Top-Floor Monastery', desc: 'A serene private prayer corner on the top floor overlooking misty tea gardens.', img: DEFAULT_HERO_IMGS.monastery },
    { cat: 'dining', catLabel: 'Dining', title: 'Homemade Darjeeling Meals', desc: 'Fresh family-cooked meals & local egg curry served hot with garden tea.', img: DEFAULT_HERO_IMGS.food },
    { cat: 'nature', catLabel: 'Nature', title: 'Rangbhang Riverside Trail', desc: 'Clear mountain river stones and lush green valley walks in Tabakoshi.', img: ROUTE_EXTRA_IMGS.river },
    { cat: 'nature', catLabel: 'Nearby', title: 'Mirik Sumendu Lake', desc: 'Scenic pine-lined lakeside and wooden bridge along the approach corridor.', img: ROUTE_EXTRA_IMGS.lake }
  ];

  const GALLERY_CATS = [
    { id: 'all', label: 'All Photos' },
    { id: 'views', label: 'Views & Monastery' },
    { id: 'rooms', label: 'Rooms & Stay' },
    { id: 'dining', label: 'Home-Cooked Food' },
    { id: 'nature', label: 'Nearby Nature' }
  ];

  const galleryTabsEl = document.getElementById('galleryTabs');
  const galleryGridEl = document.getElementById('galleryGrid');
  const lightboxEl = document.getElementById('galleryLightbox');
  let activeGalCat = 'all';
  let currentFiltered = [...HOMESTAY_GALLERY_CONFIG];
  let lbIdx = 0;
  let galSlideIdx = 0;
  let galAutoTimer = null;
  const galDotsEl = document.getElementById('galDots');
  const galWrapEl = document.getElementById('galleryCarouselWrap');

  function getGalVisibleCount() {
    if (window.innerWidth <= 720) return 1;
    if (window.innerWidth <= 920) return 2;
    return 3;
  }

  function updateGalSlider() {
    const cards = galleryGridEl.querySelectorAll('.gal-card');
    if (!cards.length) return;
    const vis = getGalVisibleCount();
    const maxIdx = Math.max(0, cards.length - vis);
    if (galSlideIdx > maxIdx) galSlideIdx = 0;
    if (galSlideIdx < 0) galSlideIdx = maxIdx;
    const cardW = cards[0].offsetWidth;
    const gap = 20;
    galleryGridEl.style.transform = `translateX(-${galSlideIdx * (cardW + gap)}px)`;

    galDotsEl.innerHTML = '';
    for (let i = 0; i <= maxIdx; i++) {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'gal-dot' + (i === galSlideIdx ? ' active' : '');
      d.setAttribute('aria-label', `Gallery position ${i + 1}`);
      d.addEventListener('click', () => { galSlideIdx = i; updateGalSlider(); startGalAuto(); });
      galDotsEl.appendChild(d);
    }
  }

  function startGalAuto() {
    if (galAutoTimer) clearInterval(galAutoTimer);
    galAutoTimer = setInterval(() => {
      const vis = getGalVisibleCount();
      const maxIdx = Math.max(0, currentFiltered.length - vis);
      if (maxIdx <= 0) return;
      galSlideIdx = (galSlideIdx >= maxIdx) ? 0 : galSlideIdx + 1;
      updateGalSlider();
    }, 3500);
  }

  function renderGalleryTabs() {
    galleryTabsEl.innerHTML = '';
    GALLERY_CATS.forEach((c) => {
      const count = c.id === 'all' ? HOMESTAY_GALLERY_CONFIG.length : HOMESTAY_GALLERY_CONFIG.filter((x) => x.cat === c.id).length;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'gallery-tab-btn' + (c.id === activeGalCat ? ' active' : '');
      btn.innerHTML = `<span>${c.label}</span><span class="tab-count">${count}</span>`;
      btn.addEventListener('click', () => {
        activeGalCat = c.id;
        renderGalleryTabs();
        renderGalleryGrid();
      });
      galleryTabsEl.appendChild(btn);
    });
  }

  function openLightbox(idx) {
    lbIdx = ((idx % currentFiltered.length) + currentFiltered.length) % currentFiltered.length;
    const item = currentFiltered[lbIdx];
    document.getElementById('lbImg').src = item.img;
    document.getElementById('lbImg').alt = item.title;
    document.getElementById('lbTitle').textContent = item.title;
    document.getElementById('lbDesc').textContent = item.desc;
    document.getElementById('lbCounter').textContent = `${lbIdx + 1} / ${currentFiltered.length}`;
    backdrop.classList.add('open');
    lightboxEl.classList.add('open');
  }

  function renderGalleryGrid() {
    currentFiltered = activeGalCat === 'all'
      ? [...HOMESTAY_GALLERY_CONFIG]
      : HOMESTAY_GALLERY_CONFIG.filter((x) => x.cat === activeGalCat);

    galleryGridEl.innerHTML = '';
    currentFiltered.forEach((item, idx) => {
      const card = document.createElement('article');
      card.className = 'gal-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Zoom photo: ${item.title}`);
      card.innerHTML = `
        <div class="gal-thumb-wrap">
          <img src="${item.img}" alt="${item.title}" />
          <span class="gal-cat-pill">${item.catLabel}</span>
          <span class="gal-zoom-hint">🔍 Click to Zoom</span>
        </div>
        <div class="gal-title">${item.title}</div>
        <div class="gal-meta">${item.desc}</div>
      `;
      card.addEventListener('click', () => openLightbox(idx));
      card.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(idx); } });
      galleryGridEl.appendChild(card);
    });
  }

  document.getElementById('lbCloseBtn').addEventListener('click', closeOverlays);
  document.getElementById('lbPrevBtn').addEventListener('click', () => openLightbox(lbIdx - 1));
  document.getElementById('lbNextBtn').addEventListener('click', () => openLightbox(lbIdx + 1));
  document.addEventListener('keydown', (e) => {
    if (!lightboxEl.classList.contains('open')) return;
    if (e.key === 'Escape') closeOverlays();
    if (e.key === 'ArrowRight') openLightbox(lbIdx + 1);
    if (e.key === 'ArrowLeft') openLightbox(lbIdx - 1);
  });

  document.getElementById('galPrevBtn').addEventListener('click', () => { galSlideIdx--; updateGalSlider(); startGalAuto(); });
  document.getElementById('galNextBtn').addEventListener('click', () => { galSlideIdx++; updateGalSlider(); startGalAuto(); });
  galWrapEl.addEventListener('mouseenter', () => { if (galAutoTimer) clearInterval(galAutoTimer); });
  galWrapEl.addEventListener('mouseleave', startGalAuto);
  window.addEventListener('resize', updateGalSlider, { passive: true });

  const _origRenderGrid = renderGalleryGrid;
  renderGalleryGrid = function () {
    _origRenderGrid();
    galSlideIdx = 0;
    requestAnimationFrame(updateGalSlider);
    startGalAuto();
  };

  renderGalleryTabs();
  renderGalleryGrid();

  /* ==================== SECTION 8: REAL CALENDAR + MOVING SHOWCASE + BOOKING POPUP ==================== */
  // Populate & cross-fade moving showcase images behind watermark text
  const showcaseEls = [
    document.getElementById('showcaseImg0'),
    document.getElementById('showcaseImg1'),
    document.getElementById('showcaseImg2')
  ];
  showcaseEls[0].src = DEFAULT_HERO_IMGS.sunrise;
  showcaseEls[1].src = DEFAULT_HERO_IMGS.room;
  showcaseEls[2].src = DEFAULT_HERO_IMGS.monastery;
  let scIdx = 0;
  setInterval(() => {
    scIdx = (scIdx + 1) % showcaseEls.length;
    showcaseEls.forEach((el, i) => el.classList.toggle('active', i === scIdx));
  }, 3600);

  const HOMESTAY_BOOKING_CONFIG = {
    baseRatePerPerson: 1300,
    year: 2026,
    monthIndex: 11,
    monthLabel: 'Dec 2026',
    // Dec 1, 2026 is Tuesday -> Monday-start calendar has 1 blank cell before 1st (exact match to reference!)
    firstDayOffsetMon: 1,
    daysInMonth: 31,
    demoBooked: new Set([6, 13, 19, 20, 25, 26]),
    demoLimited: new Set([7, 11, 12, 18, 24, 27, 31])
  };

  const calGrid = document.getElementById('calGrid');
  const guestNameEl = document.getElementById('guestName');
  const guestCountEl = document.getElementById('guestCount');
  const nightCountEl = document.getElementById('nightCount');
  const waNumberEl = document.getElementById('waNumberSelect');
  const bookingModal = document.getElementById('bookingModal');
  let selectedDay = 7;

  function ordinal(n) {
    if (n > 3 && n < 21) return n + 'th';
    const m = n % 10;
    return n + (m === 1 ? 'st' : m === 2 ? 'nd' : m === 3 ? 'rd' : 'th');
  }

  function syncBookedSetsFromStore() {
    if (!window.HomestayStore) return;
    const st = window.HomestayStore.getStateSync();
    HOMESTAY_BOOKING_CONFIG.baseRatePerPerson = st.pricing.offerRatePerPerson;
    HOMESTAY_BOOKING_CONFIG.demoBooked = new Set(st.bookedDays || []);
    HOMESTAY_BOOKING_CONFIG.demoLimited = new Set(st.limitedDays || []);
  }
  syncBookedSetsFromStore();

  function getWaMessage() {
    const name = guestNameEl.value.trim() || 'Guest';
    const guests = Number(guestCountEl.value);
    const nights = Number(nightCountEl.value);
    const p = getLiveOwnerPricing();
    const finalTotal = p.offerPrice * guests * nights;
    const discNote = p.hasDiscount ? ` (${p.percent}% Direct Offer applied, saved ₹${(p.savings * guests * nights).toLocaleString('en-IN')})` : '';
    const mealEl = document.getElementById('mealPlanSelect');
    const childEl = document.getElementById('childCountSelect');
    const mealText = mealEl && mealEl.value === 'all_meals' ? 'Stay + 4-Time Home-Cooked Meals' : 'Room Only';
    const childCount = childEl ? Number(childEl.value) : 0;
    const childText = childCount > 0 ? `, ${childCount} child(ren) under 8` : '';
    const addons = ['addonCab', 'addonSightseeing', 'addonBbq']
      .map((id) => document.getElementById(id))
      .filter((el) => el && el.checked)
      .map((el) => el.value);
    const addonText = addons.length ? ` | Requested Add-ons: ${addons.join(', ')}` : '';
    return `Namaste ${GYALSANG_HOMESTAY.name}! I am ${name}. I would like to check availability for ${guests} adult(s)${childText} for ${nights} night(s) starting ${selectedDay} ${HOMESTAY_BOOKING_CONFIG.monthLabel} (Check-in 12:00 PM). Plan: ${mealText}. Estimated base tariff: ₹${finalTotal.toLocaleString('en-IN')} + taxes${discNote}${addonText}. Please confirm availability & final total.`;
  }

  function updateBookingEstimate() {
    const guests = Number(guestCountEl.value);
    const nights = Number(nightCountEl.value);
    const p = getLiveOwnerPricing();
    const origTotal = p.originalPrice * guests * nights;
    const finalTotal = p.offerPrice * guests * nights;
    const totalSavings = Math.max(0, origTotal - finalTotal);

    document.getElementById('estDateLabel').textContent = `${selectedDay} ${HOMESTAY_BOOKING_CONFIG.monthLabel}`;
    document.getElementById('estGuests').textContent = guests;
    document.getElementById('estNights').textContent = nights;
    const origRateEl = document.getElementById('estOrigRate');
    if (origRateEl) origRateEl.textContent = `₹${p.originalPrice.toLocaleString('en-IN')}`;
    document.getElementById('estBaseAmt').textContent = `₹${origTotal.toLocaleString('en-IN')}`;

    const discRow = document.getElementById('estDiscountRow');
    if (discRow) {
      if (p.hasDiscount) {
        discRow.style.display = 'flex';
        document.getElementById('estDiscountLabel').textContent = `${p.offerLabel} (${p.percent}% OFF)`;
        document.getElementById('estDiscountAmt').textContent = `-₹${totalSavings.toLocaleString('en-IN')}`;
      } else {
        discRow.style.display = 'none';
      }
    }

    document.getElementById('estTotalAmt').textContent = `₹${finalTotal.toLocaleString('en-IN')} + taxes`;
    document.getElementById('waDirectLink').href = `https://wa.me/${waNumberEl.value}?text=${encodeURIComponent(getWaMessage())}`;
  }

  function openBookingPopup() {
    closeOverlays();
    updateBookingEstimate();
    backdrop.classList.add('open');
    bookingModal.classList.add('open');
  }

  const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const SHORT_MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const todayDate = new Date();
  todayDate.setHours(0, 0, 0, 0);
  let activeYear = todayDate.getFullYear();
  let activeMonth = todayDate.getMonth();
  let monthOffset = 0;
  const MAX_MONTH_OFFSET = 5; // Current month + next 5 months (6 months total)

  function syncActiveMonthMeta() {
    const dt = new Date(todayDate.getFullYear(), todayDate.getMonth() + monthOffset, 1);
    activeYear = dt.getFullYear();
    activeMonth = dt.getMonth();
    const jsDow = dt.getDay(); // 0=Sun..6=Sat
    HOMESTAY_BOOKING_CONFIG.year = activeYear;
    HOMESTAY_BOOKING_CONFIG.monthIndex = activeMonth;
    HOMESTAY_BOOKING_CONFIG.monthLabel = `${SHORT_MONTHS[activeMonth]} ${activeYear}`;
    HOMESTAY_BOOKING_CONFIG.firstDayOffsetMon = (jsDow + 6) % 7;
    HOMESTAY_BOOKING_CONFIG.daysInMonth = new Date(activeYear, activeMonth + 1, 0).getDate();
    const titleEl = document.getElementById('calMonthTitle');
    if (titleEl) titleEl.textContent = `${MONTH_NAMES[activeMonth]} ${activeYear}`;
    const prevBtn = document.getElementById('calPrevMonthBtn');
    const nextBtn = document.getElementById('calNextMonthBtn');
    if (prevBtn) prevBtn.disabled = monthOffset <= 0;
    if (nextBtn) nextBtn.disabled = monthOffset >= MAX_MONTH_OFFSET;
  }

  function isPastDay(d) {
    const cellDate = new Date(activeYear, activeMonth, d);
    cellDate.setHours(0, 0, 0, 0);
    return cellDate < todayDate;
  }

  function selectCalendarDay(d) {
    selectedDay = d;
    calGrid.querySelectorAll('.cal-day').forEach((el) => el.classList.toggle('active', Number(el.dataset.day) === d));
    document.getElementById('calSelectedDate').textContent = `${ordinal(d)} ${MONTH_NAMES[activeMonth]} ${activeYear}, 12:00 PM Check-in`;
    let pill = '4 ROOMS AVAILABLE';
    let stText = 'Gyalsang Homestay · Instant WhatsApp Booking';
    if (HOMESTAY_BOOKING_CONFIG.demoBooked.has(d)) {
      pill = 'BOOKED FULL';
      stText = 'Confirm live cancellation slots on WhatsApp';
    } else if (HOMESTAY_BOOKING_CONFIG.demoLimited.has(d)) {
      pill = '1–2 ROOMS LEFT';
      stText = 'Gyalsang Homestay · Limited Rooms Left';
    }
    document.getElementById('calSelectedPill').textContent = pill;
    document.getElementById('calSelectedStatus').textContent = stText;
    updateBookingEstimate();
  }

  function renderLiveCalendar() {
    syncBookedSetsFromStore();
    syncActiveMonthMeta();
    if (selectedDay > HOMESTAY_BOOKING_CONFIG.daysInMonth || isPastDay(selectedDay)) {
      selectedDay = monthOffset === 0 ? todayDate.getDate() : 1;
    }
    calGrid.innerHTML = '';
    for (let b = 0; b < HOMESTAY_BOOKING_CONFIG.firstDayOffsetMon; b++) {
      calGrid.appendChild(document.createElement('div'));
    }
    for (let d = 1; d <= HOMESTAY_BOOKING_CONFIG.daysInMonth; d++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'cal-day';
      btn.dataset.day = d;
      const past = isPastDay(d);
      let tag = 'OPEN';
      if (past) {
        btn.classList.add('status-past');
        btn.disabled = true;
        tag = 'PAST';
      } else if (monthOffset === 0 && HOMESTAY_BOOKING_CONFIG.demoBooked.has(d)) {
        btn.classList.add('status-booked');
        tag = 'FULL';
      } else if (monthOffset === 0 && HOMESTAY_BOOKING_CONFIG.demoLimited.has(d)) {
        btn.classList.add('status-limited');
        tag = '1-2';
      }
      btn.innerHTML = `<span class="cal-day-num">${d}</span><span class="cal-day-tag">${tag}</span>`;
      if (!past) btn.addEventListener('click', () => selectCalendarDay(d));
      calGrid.appendChild(btn);
    }
    selectCalendarDay(selectedDay);
  }
  const calPrevMonthBtn = document.getElementById('calPrevMonthBtn');
  const calNextMonthBtn = document.getElementById('calNextMonthBtn');
  if (calPrevMonthBtn) calPrevMonthBtn.addEventListener('click', () => { if (monthOffset > 0) { monthOffset--; renderLiveCalendar(); } });
  if (calNextMonthBtn) calNextMonthBtn.addEventListener('click', () => { if (monthOffset < MAX_MONTH_OFFSET) { monthOffset++; renderLiveCalendar(); } });
  renderLiveCalendar();

  const waDirectLinkEl = document.getElementById('waDirectLink');
  if (waDirectLinkEl && window.HomestayStore) {
    waDirectLinkEl.addEventListener('click', () => {
      const p = getLiveOwnerPricing();
      const guests = Number(guestCountEl.value);
      const nights = Number(nightCountEl.value);
      window.HomestayStore.recordGuestInquiry({
        guestName: guestNameEl.value.trim() || 'Website Guest',
        day: selectedDay,
        monthLabel: HOMESTAY_BOOKING_CONFIG.monthLabel,
        guests,
        nights,
        totalEstimate: p.offerPrice * guests * nights
      });
    });
  }

  window.addEventListener('storage', (ev) => {
    if (window.HomestayStore && ev.key === window.HomestayStore.STORAGE_KEY) {
      renderRoomShorts();
      renderLiveCalendar();
    }
  });
  if (window.HomestayStore && window.HomestayStore.API_BASE_URL) {
    window.HomestayStore.fetchLiveState().then(() => {
      renderRoomShorts();
      renderLiveCalendar();
    });
  }

  document.getElementById('openBookingModalBtn').addEventListener('click', openBookingPopup);
  document.getElementById('calOpenPopupBtn').addEventListener('click', openBookingPopup);
  document.getElementById('closeBookingModalBtn').addEventListener('click', closeOverlays);

  [guestNameEl, guestCountEl, nightCountEl, waNumberEl, document.getElementById('mealPlanSelect'), document.getElementById('childCountSelect'), document.getElementById('addonCab'), document.getElementById('addonSightseeing'), document.getElementById('addonBbq')].filter(Boolean).forEach((el) => {
    el.addEventListener('input', updateBookingEstimate);
    el.addEventListener('change', updateBookingEstimate);
  });
  document.getElementById('copyWaBtn').addEventListener('click', () => {
    const text = getWaMessage();
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => showToast('WhatsApp booking message copied!')).catch(() => showToast('Tap Send Inquiry on WhatsApp'));
    } else {
      showToast('Tap Send Inquiry on WhatsApp');
    }
  });

  selectCalendarDay(7);

  /* ==================== SECTION 9: MOVING REVIEWS CAROUSEL & SHARE FEEDBACK ==================== */
  const VERIFIED_REVIEWS = [
    { stars: 5, quote: "the owner and his wife made us feel like family member", author: "Verified Google Guest", meta: "August 2025", tag: "Google Review" },
    { stars: 5, quote: "it's not just a homestay it's home", author: "Verified Google Guest", meta: "May 2025", tag: "Google Review" },
    { stars: 5, quote: "Great behaviour of owner & yummy food", author: "Debnath Dutta", meta: "Google Review", tag: "Google Review" },
    { stars: 5, quote: "didi k hat me banaye jaya anda kari la jawab tha", author: "Verified Google Guest", meta: "November 2024", tag: "Google Review" },
    { stars: 5, quote: "food quality is excellent — alongside clean rooms & washrooms.", author: "Verified Google Guest", meta: "October 2026", tag: "Google Review" },
    { stars: 5, quote: "a truly mesmerizing atmosphere — with tea-garden & sunrise views from the rooms.", author: "Tapojit Chakraborty", meta: "Google Review", tag: "Google Review" }
  ];

  function loadUserFeedbacks() {
    try {
      const raw = localStorage.getItem('gyalsang_user_feedback');
      return raw ? JSON.parse(raw) : [];
    } catch (e) { return []; }
  }
  function saveUserFeedbacks(list) {
    try { localStorage.setItem('gyalsang_user_feedback', JSON.stringify(list)); } catch (e) {}
  }

  const revTrack = document.getElementById('revTrack');
  const revDots = document.getElementById('revDots');
  const revWrap = document.getElementById('revCarouselWrap');
  const feedbackModal = document.getElementById('feedbackModal');
  let allReviews = [...loadUserFeedbacks(), ...VERIFIED_REVIEWS];
  let revSlideIdx = 0;
  let revAutoTimer = null;

  function updateRevSlider() {
    const cards = revTrack.querySelectorAll('.rev-card');
    if (!cards.length) return;
    const vis = getGalVisibleCount();
    const maxIdx = Math.max(0, cards.length - vis);
    if (revSlideIdx > maxIdx) revSlideIdx = 0;
    if (revSlideIdx < 0) revSlideIdx = maxIdx;
    const cardW = cards[0].offsetWidth;
    revTrack.style.transform = `translateX(-${revSlideIdx * (cardW + 20)}px)`;

    revDots.innerHTML = '';
    for (let i = 0; i <= maxIdx; i++) {
      const d = document.createElement('button');
      d.type = 'button';
      d.className = 'gal-dot' + (i === revSlideIdx ? ' active' : '');
      d.setAttribute('aria-label', `Review slide ${i + 1}`);
      d.addEventListener('click', () => { revSlideIdx = i; updateRevSlider(); startRevAuto(); });
      revDots.appendChild(d);
    }
  }

  function startRevAuto() {
    if (revAutoTimer) clearInterval(revAutoTimer);
    revAutoTimer = setInterval(() => {
      const vis = getGalVisibleCount();
      const maxIdx = Math.max(0, allReviews.length - vis);
      if (maxIdx <= 0) return;
      revSlideIdx = (revSlideIdx >= maxIdx) ? 0 : revSlideIdx + 1;
      updateRevSlider();
    }, 3800);
  }

  function renderReviews() {
    revTrack.innerHTML = '';
    allReviews.forEach((r) => {
      const card = document.createElement('article');
      card.className = 'rev-card';
      const starsStr = '★'.repeat(r.stars) + '☆'.repeat(5 - r.stars);
      const isNew = r.tag === 'Guest Feedback';
      card.innerHTML = `
        <div>
          <div class="rev-card-top">
            <span class="rev-stars">${starsStr}</span>
            <span class="rev-source-tag ${isNew ? 'is-new' : ''}">${r.tag}</span>
          </div>
          <p class="rev-quote" style="margin-top:12px;">“${r.quote}”</p>
        </div>
        <div class="rev-author">
          ${r.author}
          <span>${r.meta}</span>
        </div>
      `;
      revTrack.appendChild(card);
    });
    requestAnimationFrame(updateRevSlider);
    startRevAuto();
  }

  document.getElementById('revPrevBtn').addEventListener('click', () => { revSlideIdx--; updateRevSlider(); startRevAuto(); });
  document.getElementById('revNextBtn').addEventListener('click', () => { revSlideIdx++; updateRevSlider(); startRevAuto(); });
  revWrap.addEventListener('mouseenter', () => { if (revAutoTimer) clearInterval(revAutoTimer); });
  revWrap.addEventListener('mouseleave', startRevAuto);
  window.addEventListener('resize', updateRevSlider, { passive: true });

  /* Interactive Share Feedback Modal */
  let chosenStars = 5;
  const starBtns = document.querySelectorAll('#starPicker .star-pick-btn');
  function paintStars(n) {
    chosenStars = n;
    starBtns.forEach((b) => b.classList.toggle('lit', Number(b.dataset.star) <= n));
  }
  starBtns.forEach((b) => b.addEventListener('click', () => paintStars(Number(b.dataset.star))));

  document.getElementById('openFeedbackBtn').addEventListener('click', () => {
    closeOverlays();
    backdrop.classList.add('open');
    feedbackModal.classList.add('open');
  });
  document.getElementById('closeFeedbackBtn').addEventListener('click', closeOverlays);

  document.getElementById('feedbackForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('fbName').value.trim();
    const trip = document.getElementById('fbTripType').value;
    const msg = document.getElementById('fbMessage').value.trim();
    if (!name || !msg) return;

    const newItem = {
      stars: chosenStars,
      quote: msg,
      author: name,
      meta: `${trip} · Just Now`,
      tag: 'Guest Feedback'
    };
    const saved = loadUserFeedbacks();
    saved.unshift(newItem);
    saveUserFeedbacks(saved);
    allReviews = [...saved, ...VERIFIED_REVIEWS];

    document.getElementById('feedbackForm').reset();
    paintStars(5);
    closeOverlays();
    revSlideIdx = 0;
    renderReviews();
    showToast('Thank you! Your feedback card is now live in the slider.');
  });

  renderReviews();

  /* ==================== SECTION 10: SMILING GUEST MARQUEE (PAINT-SPLATTER MASKED) ==================== */
  // To use real client guest photos, simply paste each photo URL/base64 into `photoUrl`!
  const GUEST_SMILE_PHOTOS = [
    { photoUrl: '', bg: '#f5dfc7', shirt: '#d84f2b', hat: '#3f342b', label: 'Family Smile #1' },
    { photoUrl: '', bg: '#dce9dc', shirt: '#2c6e49', hat: '#8f5d38', label: 'Sunrise Tea #2' },
    { photoUrl: '', bg: '#e3ecf5', shirt: '#3b6790', hat: '#c95c38', label: 'Couple Trip #3' },
    { photoUrl: '', bg: '#f6e4dc', shirt: '#8a4f63', hat: '#4a6b4e', label: 'Happy Friends #4' },
    { photoUrl: '', bg: '#efe8d5', shirt: '#6a5844', hat: '#d87a2b', label: 'Hill Escape #5' }
  ];

  function makeSmilingAvatarSvg(g) {
    return `
      <svg viewBox="0 0 120 120" width="114" height="114" aria-hidden="true">
        <circle cx="60" cy="60" r="54" fill="rgba(255,255,255,0.55)" />
        <!-- Shoulders -->
        <path d="M24,108 Q60,82 96,108 Z" fill="${g.shirt}" />
        <!-- Neck & Head -->
        <circle cx="60" cy="56" r="24" fill="#f2c9a5" stroke="#4a3525" stroke-width="2" />
        <!-- Warm mountain beanie -->
        <path d="M35,50 Q60,22 85,50 Q60,44 35,50 Z" fill="${g.hat}" stroke="#3b2b1e" stroke-width="1.8" />
        <circle cx="60" cy="27" r="5" fill="#fff8ef" />
        <!-- Happy smiling eyes -->
        <path d="M47,54 Q51,49 55,54" stroke="#2c1e16" stroke-width="2.4" stroke-linecap="round" fill="none" />
        <path d="M65,54 Q69,49 73,54" stroke="#2c1e16" stroke-width="2.4" stroke-linecap="round" fill="none" />
        <!-- Rosy cheeks -->
        <circle cx="44" cy="60" r="3.5" fill="#f08d7b" opacity="0.6" />
        <circle cx="76" cy="60" r="3.5" fill="#f08d7b" opacity="0.6" />
        <!-- Big joyful smile -->
        <path d="M50,64 Q60,74 70,64" stroke="#2c1e16" stroke-width="2.5" stroke-linecap="round" fill="none" />
      </svg>
    `;
  }

  const smilesTrack = document.getElementById('smilesMarqueeTrack');
  if (smilesTrack) {
  // Duplicate array once for seamless infinite CSS marquee loop
  smilesTrack.innerHTML = '';
  [...GUEST_SMILE_PHOTOS, ...GUEST_SMILE_PHOTOS].forEach((g) => {
    const tile = document.createElement('div');
    tile.className = 'smile-tile';
    tile.style.background = g.bg;
    if (g.photoUrl) {
      tile.innerHTML = `<img src="${g.photoUrl}" alt="${g.label}" /><span class="smile-caption-chip">${g.label}</span>`;
    } else {
      tile.innerHTML = `${makeSmilingAvatarSvg(g)}<span class="smile-caption-chip">${g.label}</span>`;
    }
    smilesTrack.appendChild(tile);
  });

  }

  /* ==================== CLOSING PAGES 1–3 LOGIC ==================== */
  if (document.getElementById('splitCtaImg')) document.getElementById('splitCtaImg').src = CUSTOM_SECTION_IMGS.hilltopStay; //  ROUTE_EXTRA_IMGS.lake;
  document.getElementById('splitBookBtn').addEventListener('click', openBookingPopup);

  const GUIDE_CONTENT = {
    amenities: {
      title: 'Amenities & Facilities',
      items: [
        '<strong>Capacity:</strong> 4 Bedrooms, 3 Bathrooms, Max 9 Guests (Managed by private host).',
        '<strong>Comforts:</strong> Free Wi-Fi, 4-Wheeler Car Parking, Private Bathrooms, Hot Water Geyser &amp; Power Backup.',
        '<strong>Spaces &amp; Dining:</strong> Scenic Balcony &amp; Terrace, Home-Cooked Meals, Barbecue (BBQ), plus a small Private Monastery on the top floor.'
      ]
    },
    rules: {
      title: 'House Rules & Timings',
      items: [
        '<strong>Check-in:</strong> 12:00 PM &middot; <strong>Check-out:</strong> 10:00 AM – 11:00 AM.',
        '<strong>Couple Friendly:</strong> Yes (Valid outstation government ID required).',
        '<strong>Restrictions:</strong> Local IDs and Pets are not allowed on the property.'
      ]
    },
    nearby: {
      title: 'Nearby Places & Travel FAQ',
      items: [
        '<strong>Local Nature:</strong> Rongbhang River, Kalikhola Waterfall, Gopaldhara &amp; Thurbo Tea Gardens.',
        '<strong>Verified Distances:</strong> Simana View Point (12 km), Mirik Sumendu Lake &amp; Pashupati Market (15 km).',
        '<strong>Starting Tariff:</strong> From ₹1,300 + taxes per person (per FusionStays).'
      ]
    }
  };

  const guideModal = document.getElementById('guideModal');
  document.querySelectorAll('[data-guide]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const data = GUIDE_CONTENT[btn.dataset.guide];
      if (!data) return;
      closeOverlays();
      document.getElementById('guideModalTitle').textContent = data.title;
      document.getElementById('guideModalBody').innerHTML =
        '<ul class="guide-modal-list">' + data.items.map((x) => `<li>${x}</li>`).join('') + '</ul>';
      backdrop.classList.add('open');
      guideModal.classList.add('open');
    });
  });
  document.getElementById('closeGuideModalBtn').addEventListener('click', closeOverlays);

  document.getElementById('footerUpdateForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('footerContactInput').value.trim();
    if (!val) return;
    document.getElementById('footerContactInput').value = '';
    showToast(`Request noted for ${val}! You can also WhatsApp +91 99073 16209 directly.`);
  });

  /* ==================== PREMIUM 3-TAB POPUP (HOST, TRAVEL REALITY & DIRECT UPI) ==================== */
  const hostGuideModal = document.getElementById('hostGuideModal');
  const closeHostGuideBtn = document.getElementById('closeHostGuideBtn');
  const copyUpiBtn = document.getElementById('copyUpiBtn');

  function switchHostGuideTab(tabName) {
    if (!hostGuideModal) return;
    hostGuideModal.querySelectorAll('.hg-tab').forEach((t) => t.classList.toggle('active', t.dataset.hgTab === tabName));
    hostGuideModal.querySelectorAll('.hg-pane').forEach((p) => p.classList.toggle('active', p.id === `hgPane-${tabName}`));
  }

  function openHostGuidePopup(defaultTab) {
    if (!hostGuideModal) return;
    closeOverlays();
    switchHostGuideTab(defaultTab || 'host');
    backdrop.classList.add('open');
    hostGuideModal.classList.add('open');
  }

  document.querySelectorAll('[data-open-host-guide]').forEach((btn) => {
    btn.addEventListener('click', () => openHostGuidePopup(btn.dataset.openHostGuide || 'host'));
  });
  if (hostGuideModal) {
    hostGuideModal.querySelectorAll('.hg-tab').forEach((btn) => {
      btn.addEventListener('click', () => switchHostGuideTab(btn.dataset.hgTab));
    });
  }
  if (closeHostGuideBtn) {
    closeHostGuideBtn.addEventListener('click', () => {
      if (hostGuideModal) hostGuideModal.classList.remove('open');
      backdrop.classList.remove('open');
    });
  }
  if (backdrop) {
    backdrop.addEventListener('click', () => {
      if (hostGuideModal) hostGuideModal.classList.remove('open');
    });
  }
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && hostGuideModal && hostGuideModal.classList.contains('open')) {
      hostGuideModal.classList.remove('open');
      backdrop.classList.remove('open');
    }
  });
  if (copyUpiBtn) {
    copyUpiBtn.addEventListener('click', () => {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText('9907316209').then(() => showToast('UPI Number 9907316209 copied!')).catch(() => showToast('UPI Number: 9907316209'));
      } else {
        showToast('UPI Number: 9907316209');
      }
    });
  }


  /* ==================== V10 SIGNATURE: TIME GREETING, COLLAPSIBLE ADD-ONS & SAVE/SHARE STAY ==================== */
  const heroTimeGreeting = document.getElementById('heroTimeGreeting');
  if (heroTimeGreeting) {
    const hr = new Date().getHours();
    let greet = 'Good Evening from Molatey Tea Garden';
    if (hr >= 5 && hr < 12) greet = 'Good Morning from Molatey Tea Garden';
    else if (hr >= 12 && hr < 17) greet = 'Good Afternoon from Molatey Tea Garden';
    else if (hr >= 21 || hr < 5) greet = 'Quiet Mountain Night · Molatey Tea Garden';
    heroTimeGreeting.textContent = greet;
  }

  const toggleAddonsBtn = document.getElementById('toggleAddonsBtn');
  const addonsGrid = document.getElementById('addonsGrid');
  if (toggleAddonsBtn && addonsGrid) {
    toggleAddonsBtn.addEventListener('click', () => {
      const isOpen = toggleAddonsBtn.getAttribute('aria-expanded') === 'true';
      toggleAddonsBtn.setAttribute('aria-expanded', String(!isOpen));
      addonsGrid.classList.toggle('addons-collapsed', isOpen);
    });
  }

  document.querySelectorAll('[data-share-stay]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const p = getLiveOwnerPricing();
      const discText = p.hasDiscount ? ` (${p.percent}% Direct Offer)` : '';
      const shareText = `Gyalsang Homestay — Molatey Tea Garden, Tabakoshi–Mirik (Darjeeling)\n★ 4.8 (120 Google Reviews) · From ₹${p.offerPrice.toLocaleString('en-IN')}/person${discText}\nDirect Host WhatsApp / Call: +91 99073 16209\nGoogle Maps: https://www.google.com/maps/dir/?api=1&destination=Gyalsang+Homestay,+Molatey+Tea+Garden,+Darjeeling,+West+Bengal+734215&travelmode=driving\nWebsite: ${window.location.origin}${window.location.pathname}`;
      if (navigator.share) {
        try {
          await navigator.share({ title: 'Gyalsang Homestay — Darjeeling Hills', text: shareText, url: window.location.href });
          return;
        } catch (e) { /* user cancelled or fallback */ }
      }
      window.open(`https://wa.me/?text=${encodeURIComponent(shareText)}`, '_blank', 'noopener,noreferrer');
    });
  });


  /* ==================== V12 SLOW CIRCULAR AUTO-SCROLL FOR ROOMS REELS ==================== */
  if (roomsShortsTrack) {
    let reelPaused = false;
    let resumeTimer = null;
    const pauseReels = () => {
      reelPaused = true;
      clearTimeout(resumeTimer);
    };
    const resumeReelsLater = () => {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => { reelPaused = false; }, 1800);
    };
    roomsShortsTrack.addEventListener('pointerdown', pauseReels, { passive: true });
    roomsShortsTrack.addEventListener('touchstart', pauseReels, { passive: true });
    roomsShortsTrack.addEventListener('mouseenter', pauseReels);
    roomsShortsTrack.addEventListener('pointerup', resumeReelsLater, { passive: true });
    roomsShortsTrack.addEventListener('touchend', resumeReelsLater, { passive: true });
    roomsShortsTrack.addEventListener('mouseleave', resumeReelsLater);

    let lastReelTs = performance.now();
    function stepCircularReels(now) {
      const dt = Math.min(48, now - lastReelTs);
      lastReelTs = now;
      if (!reelPaused && roomsShortsTrack.scrollWidth > roomsShortsTrack.clientWidth) {
        const halfWidth = roomsShortsTrack.scrollWidth / 2;
        // 34px/sec delta-time normalized -> identical silky butter speed on 60Hz, 90Hz & 120Hz!
        roomsShortsTrack.scrollLeft += (34 * dt) / 1000;
        if (roomsShortsTrack.scrollLeft >= halfWidth) {
          roomsShortsTrack.scrollLeft -= halfWidth;
        }
      }
      requestAnimationFrame(stepCircularReels);
    }
    requestAnimationFrame(stepCircularReels);
  }


  /* ==================== V15 ELASTIC RUBBER-BAND OVERSCROLL EFFECT (TOP & BOTTOM) ==================== */
  (function initRubberBandEffect() {
    const targets = Array.from(document.querySelectorAll('body > section, body > footer, body > .brush-section-divider, body > .insta-story-bar'));
    if (!targets.length) return;
    targets.forEach((el) => el.classList.add('rubber-target'));

    let pullOffset = 0;
    let touchStartY = 0;
    let isPulling = false;
    let wheelTimer = null;
    const MAX_PULL = 48;

    function applyRubber(px, withSpring) {
      const clamped = Math.max(-MAX_PULL, Math.min(MAX_PULL, px));
      targets.forEach((el) => {
        el.classList.toggle('rubber-snap', !!withSpring);
        el.style.transform = clamped === 0 ? '' : `translate3d(0, ${clamped.toFixed(1)}px, 0)`;
      });
    }

    function releaseRubber() {
      if (pullOffset !== 0) {
        pullOffset = 0;
        applyRubber(0, true);
      }
      isPulling = false;
    }

    // Mobile Touch Rubber-Band at Top & Bottom
    window.addEventListener('touchstart', (e) => {
      if (e.touches.length === 1) touchStartY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (e.touches.length !== 1) return;
      const dy = e.touches[0].clientY - touchStartY;
      const atTop = window.scrollY <= 1;
      const atBottom = (window.scrollY + window.innerHeight) >= (document.documentElement.scrollHeight - 2);
      if ((atTop && dy > 0) || (atBottom && dy < 0)) {
        isPulling = true;
        const sign = dy > 0 ? 1 : -1;
        pullOffset = sign * Math.min(MAX_PULL, Math.pow(Math.abs(dy), 0.72));
        applyRubber(pullOffset, false);
      } else if (isPulling) {
        releaseRubber();
      }
    }, { passive: true });

    window.addEventListener('touchend', releaseRubber, { passive: true });
    window.addEventListener('touchcancel', releaseRubber, { passive: true });

    // Desktop Wheel / Trackpad Rubber-Band Bounce at Top & Bottom
    window.addEventListener('wheel', (e) => {
      const atTop = window.scrollY <= 1 && e.deltaY < 0;
      const atBottom = (window.scrollY + window.innerHeight) >= (document.documentElement.scrollHeight - 2) && e.deltaY > 0;
      if (atTop || atBottom) {
        const push = atTop ? Math.min(28, Math.abs(e.deltaY) * 0.18) : -Math.min(28, Math.abs(e.deltaY) * 0.18);
        pullOffset = Math.max(-MAX_PULL, Math.min(MAX_PULL, pullOffset * 0.65 + push));
        applyRubber(pullOffset, false);
        clearTimeout(wheelTimer);
        wheelTimer = setTimeout(releaseRubber, 140);
      }
    }, { passive: true });
  })();


  /* ==================== V17 NATIVE PHONE MAP APP LAUNCHER (ANDROID / IOS / DESKTOP) ==================== */
  function openNativeMapDirections(destinationQuery) {
    const q = encodeURIComponent(destinationQuery || 'Gyalsang Homestay, Molatey Tea Garden, Darjeeling, West Bengal 734215');
    const ua = navigator.userAgent || '';
    const isIOS = /iPhone|iPad|iPod/i.test(ua);
    const isAndroid = /Android/i.test(ua);

    if (isIOS) {
      // Launches built-in Apple Maps directly with live route & distance from current GPS
      window.location.href = `maps://?daddr=${q}&dirflg=d`;
      return;
    }
    if (isAndroid) {
      // Launches built-in Android Google Maps app directly with destination & live distance
      window.location.href = `intent://maps.google.com/maps?daddr=${q}&directionsmode=driving#Intent;scheme=https;package=com.google.android.apps.maps;S.browser_fallback_url=${encodeURIComponent('https://www.google.com/maps/dir/?api=1&destination=' + q + '&travelmode=driving')};end`;
      return;
    }
    // Desktop fallback
    window.open(`https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=driving`, '_blank', 'noopener,noreferrer');
  }

  // Intercept all Google Maps links dynamically (including route cards rendered on tab switch)
  document.addEventListener('click', (ev) => {
    const a = ev.target.closest('a[href*="google.com/maps"], a[href*="maps.google.com"]');
    if (!a) return;
    const ua = navigator.userAgent || '';
    if (/Android|iPhone|iPad|iPod/i.test(ua)) {
      ev.preventDefault();
      // Extract stop name if inside a stop card, else default to Gyalsang Homestay
      const card = a.closest('.stop-card, .snake-stop-card');
      const titleEl = card ? card.querySelector('h3, h4, .stop-title') : null;
      const dest = (titleEl && !/Gyalsang/i.test(titleEl.textContent))
        ? `${titleEl.textContent.trim()}, Mirik, Darjeeling, West Bengal`
        : 'Gyalsang Homestay, Molatey Tea Garden, Darjeeling, West Bengal 734215';
      openNativeMapDirections(dest);
    }
  });


  /* ==================== V18 FLEXIBLE MIN-TO-FULL UPI ADVANCE PAYMENT LOGIC ==================== */
  // Update HOST_UPI_ID with the owner's exact GPay/PhonePe/Paytm UPI handle if different from @upi
  const HOST_UPI_ID = '9907316209@upi';
  const HOST_UPI_NAME = 'Gyalsang Homestay';
  const MIN_ADVANCE_PCT = 0.30; // Fixed 30% minimum advance

  const toggleUpiPayBtn = document.getElementById('toggleUpiPayBtn');
  const upiPayBody = document.getElementById('upiPayBody');
  const upiPayAmountInput = document.getElementById('upiPayAmountInput');
  const upiMinLabel = document.getElementById('upiMinLabel');
  const upiMaxLabel = document.getElementById('upiMaxLabel');
  const upiBtnAmtLabel = document.getElementById('upiBtnAmtLabel');
  const upiAppPayBtn = document.getElementById('upiAppPayBtn');
  let activeUpiPct = 30;

  function getCurrentBookingTotal() {
    const guests = Number(guestCountEl ? guestCountEl.value : 2);
    const nights = Number(nightCountEl ? nightCountEl.value : 2);
    const p = getLiveOwnerPricing();
    return Math.max(500, p.offerPrice * guests * nights);
  }

  function syncUpiLinkFromAmount() {
    if (!upiPayAmountInput || !upiAppPayBtn) return;
    const total = getCurrentBookingTotal();
    const minAmt = Math.max(500, Math.round((total * MIN_ADVANCE_PCT) / 100) * 100);
    let amt = Math.round(Number(upiPayAmountInput.value) || minAmt);
    if (amt < minAmt) amt = minAmt;
    if (amt > total) amt = total;

    if (upiMinLabel) upiMinLabel.textContent = `₹${minAmt.toLocaleString('en-IN')}`;
    if (upiMaxLabel) upiMaxLabel.textContent = `₹${total.toLocaleString('en-IN')}`;
    if (upiBtnAmtLabel) upiBtnAmtLabel.textContent = `₹${amt.toLocaleString('en-IN')}`;
    upiPayAmountInput.min = String(minAmt);
    upiPayAmountInput.max = String(total);

    const note = `Gyalsang Homestay Booking ${selectedDay} ${HOMESTAY_BOOKING_CONFIG.monthLabel}`;
    const upiUrl = `upi://pay?pa=${encodeURIComponent(HOST_UPI_ID)}&pn=${encodeURIComponent(HOST_UPI_NAME)}&am=${amt}&cu=INR&tn=${encodeURIComponent(note)}`;
    upiAppPayBtn.href = upiUrl;
  }

  function applyUpiPreset(pct) {
    activeUpiPct = pct;
    const total = getCurrentBookingTotal();
    const minAmt = Math.max(500, Math.round((total * MIN_ADVANCE_PCT) / 100) * 100);
    let target = pct === 100 ? total : Math.max(minAmt, Math.round((total * (pct / 100)) / 100) * 100);
    if (upiPayAmountInput) upiPayAmountInput.value = String(target);
    document.querySelectorAll('.upi-chip').forEach((c) => c.classList.toggle('active', Number(c.dataset.upiPct) === pct));
    syncUpiLinkFromAmount();
  }

  if (toggleUpiPayBtn && upiPayBody) {
    toggleUpiPayBtn.addEventListener('click', () => {
      const open = toggleUpiPayBtn.getAttribute('aria-expanded') === 'true';
      toggleUpiPayBtn.setAttribute('aria-expanded', String(!open));
      upiPayBody.classList.toggle('addons-collapsed', open);
      if (!open) applyUpiPreset(activeUpiPct);
    });
  }
  document.querySelectorAll('.upi-chip').forEach((chip) => {
    chip.addEventListener('click', () => applyUpiPreset(Number(chip.dataset.upiPct)));
  });
  if (upiPayAmountInput) {
    upiPayAmountInput.addEventListener('input', () => {
      document.querySelectorAll('.upi-chip').forEach((c) => c.classList.remove('active'));
      syncUpiLinkFromAmount();
    });
    upiPayAmountInput.addEventListener('blur', () => {
      const total = getCurrentBookingTotal();
      const minAmt = Math.max(500, Math.round((total * MIN_ADVANCE_PCT) / 100) * 100);
      let v = Number(upiPayAmountInput.value) || minAmt;
      if (v < minAmt) { v = minAmt; showToast(`Minimum advance is ₹${minAmt.toLocaleString('en-IN')}`); }
      if (v > total) v = total;
      upiPayAmountInput.value = String(v);
      syncUpiLinkFromAmount();
    });
  }
  if (upiAppPayBtn) {
    upiAppPayBtn.addEventListener('click', (e) => {
      syncUpiLinkFromAmount();
      const ua = navigator.userAgent || '';
      if (!/Android|iPhone|iPad|iPod/i.test(ua)) {
        e.preventDefault();
        showToast(`On mobile this opens GPay/PhonePe/Paytm. UPI Number: +91 99073 16209 (${upiBtnAmtLabel ? upiBtnAmtLabel.textContent : ''})`);
      }
    });
  }
  [guestCountEl, nightCountEl].filter(Boolean).forEach((el) => {
    el.addEventListener('change', () => applyUpiPreset(activeUpiPct));
  });
  applyUpiPreset(30);

})();