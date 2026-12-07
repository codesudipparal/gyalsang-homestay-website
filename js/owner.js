(function () {
  'use strict';

  const Store = window.HomestayStore;
  const loginSection = document.getElementById('loginSection');
  const dashboardSection = document.getElementById('dashboardSection');
  const logoutBtn = document.getElementById('logoutBtn');
  const loginForm = document.getElementById('loginForm');
  const loginError = document.getElementById('loginError');
  const toastEl = document.getElementById('toast');

  let state = Store.getStateSync();
  let selectedDay = 7;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toastEl.classList.remove('show'), 2600);
  }

  function getSessionToken() {
    return sessionStorage.getItem(Store.SESSION_KEY);
  }

  function setLoggedIn(token) {
    sessionStorage.setItem(Store.SESSION_KEY, token);
    loginSection.classList.add('hidden');
    dashboardSection.classList.remove('hidden');
    logoutBtn.classList.remove('hidden');
    initDashboard();
  }

  function logout() {
    sessionStorage.removeItem(Store.SESSION_KEY);
    dashboardSection.classList.add('hidden');
    logoutBtn.classList.add('hidden');
    loginSection.classList.remove('hidden');
  }

  // Login Handler (Live Backend API when API_BASE_URL is set, else local demo owner / 1234)
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    loginError.style.display = 'none';
    const ownerId = document.getElementById('ownerId').value.trim();
    const ownerPin = document.getElementById('ownerPin').value.trim();

    if (Store.API_BASE_URL) {
      try {
        const res = await fetch(`${Store.API_BASE_URL}/api/owner/login`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ username: ownerId, pin: ownerPin, propertySlug: Store.PROPERTY_SLUG })
        });
        const data = await res.json();
        if (!res.ok || !data.token) {
          loginError.textContent = data.error || 'Invalid Owner ID or PIN.';
          loginError.style.display = 'block';
          return;
        }
        setLoggedIn(data.token);
        showToast('Logged in to live backend!');
      } catch (err) {
        loginError.textContent = 'Backend waking up or unreachable. Wait 30s and try again.';
        loginError.style.display = 'block';
      }
      return;
    }

    if (ownerId.toLowerCase() === 'owner' && ownerPin === '1234') {
      setLoggedIn('local-demo-token');
      showToast('Welcome back! Owner Panel unlocked.');
    } else {
      loginError.style.display = 'block';
    }
  });

  logoutBtn.addEventListener('click', logout);

  // Tab Switching
  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-pane').forEach((p) => p.classList.add('hidden'));
      btn.classList.add('active');
      document.getElementById(btn.dataset.tab).classList.remove('hidden');
      if (btn.dataset.tab === 'inquiriesTab') {
        fetchLiveOwnerInquiries();
      }
    });
  });

  function updateStats() {
    const disc = Store.calculateDiscount(state.pricing.originalRatePerPerson, state.pricing.offerRatePerPerson);
    document.getElementById('statOfferPrice').textContent = Store.formatINR(disc.offerPrice);
    document.getElementById('statDiscountPct').textContent = disc.hasDiscount ? `${disc.percent}% OFF` : 'No Discount';
    document.getElementById('statBookedCount').textContent = (state.bookedDays || []).length;
    document.getElementById('statInquiryCount').textContent = (state.inquiries || []).length;
    const modeLabel = Store.API_BASE_URL ? 'Live Backend API Connected' : 'Local Live Sync Active (index.html)';
    document.getElementById('lastSyncText').textContent = state.updatedAt
      ? `${modeLabel} · Last saved ${new Date(state.updatedAt).toLocaleTimeString()}`
      : modeLabel;
  }

  // ==================== CALENDAR CONTROL ====================
  function getDayStatus(d) {
    if ((state.bookedDays || []).includes(d)) return 'booked';
    if ((state.limitedDays || []).includes(d)) return 'limited';
    return 'open';
  }

  function renderCalendar() {
    const grid = document.getElementById('ownerCalGrid');
    grid.innerHTML = '';
    for (let b = 0; b < state.firstDayOffsetMon; b++) {
      grid.appendChild(document.createElement('div'));
    }
    for (let d = 1; d <= state.daysInMonth; d++) {
      const status = getDayStatus(d);
      const cell = document.createElement('button');
      cell.type = 'button';
      cell.className = `cal-cell ${status}` + (d === selectedDay ? ' selected' : '');
      const tag = status === 'booked' ? 'FULL' : status === 'limited' ? '1–2' : 'OPEN';
      cell.innerHTML = `<span class="num">${d}</span><span class="tag">${tag}</span>`;
      cell.addEventListener('click', () => selectDay(d));
      cell.addEventListener('dblclick', () => {
        selectDay(d);
        const nextMap = { open: 'limited', limited: 'booked', booked: 'open' };
        document.getElementById('dayStatusSelect').value = nextMap[status];
        saveSelectedDay();
      });
      grid.appendChild(cell);
    }
  }

  function selectDay(d) {
    selectedDay = d;
    document.getElementById('selectedDayTitle').textContent = `Edit ${d} ${state.monthLabel}`;
    document.getElementById('dayStatusSelect').value = getDayStatus(d);
    const noteObj = (state.bookingNotes || {})[String(d)] || {};
    document.getElementById('dayGuestName').value = noteObj.guestName || '';
    document.getElementById('dayBookingNote').value = noteObj.note || '';
    renderCalendar();
  }

  async function saveSelectedDay() {
    const status = document.getElementById('dayStatusSelect').value;
    const guestName = document.getElementById('dayGuestName').value.trim();
    const note = document.getElementById('dayBookingNote').value.trim();

    const bookedSet = new Set(state.bookedDays || []);
    const limitedSet = new Set(state.limitedDays || []);
    bookedSet.delete(selectedDay);
    limitedSet.delete(selectedDay);

    if (status === 'booked') bookedSet.add(selectedDay);
    if (status === 'limited') limitedSet.add(selectedDay);

    const bookingNotes = Object.assign({}, state.bookingNotes || {});
    if (guestName || note) {
      bookingNotes[String(selectedDay)] = { guestName, note };
    } else {
      delete bookingNotes[String(selectedDay)];
    }

    state = await Store.saveOwnerCalendar({
      bookedDays: Array.from(bookedSet).sort((a, b) => a - b),
      limitedDays: Array.from(limitedSet).sort((a, b) => a - b),
      bookingNotes
    }, getSessionToken());

    renderCalendar();
    updateStats();
    showToast(`${selectedDay} ${state.monthLabel} updated to ${status.toUpperCase()}!`);
  }

  document.getElementById('saveDayBtn').addEventListener('click', saveSelectedDay);
  document.getElementById('resetCalBtn').addEventListener('click', async () => {
    state = await Store.saveOwnerCalendar({
      bookedDays: Store.DEFAULT_STATE.bookedDays.slice(),
      limitedDays: Store.DEFAULT_STATE.limitedDays.slice(),
      bookingNotes: Object.assign({}, Store.DEFAULT_STATE.bookingNotes)
    }, getSessionToken());
    selectDay(selectedDay);
    updateStats();
    showToast('Demo calendar restored.');
  });

  // ==================== PRICING & AUTO-DISCOUNT ====================
  const origInput = document.getElementById('origPriceInput');
  const offerInput = document.getElementById('offerPriceInput');
  const labelInput = document.getElementById('offerLabelInput');

  function updateDiscountPreview() {
    const disc = Store.calculateDiscount(origInput.value, offerInput.value);
    const badge = document.getElementById('previewBadge');
    const origEl = document.getElementById('previewOrig');
    const offerEl = document.getElementById('previewOffer');
    const saveEl = document.getElementById('previewSave');
    const offerLabel = (labelInput.value.trim() || 'Direct Host Offer').toUpperCase();

    offerEl.textContent = Store.formatINR(disc.offerPrice);
    if (disc.hasDiscount) {
      badge.textContent = `${disc.percent}% OFF · ${offerLabel}`;
      badge.style.display = 'inline-block';
      origEl.textContent = Store.formatINR(disc.originalPrice);
      origEl.style.display = 'inline';
      saveEl.textContent = `Guest saves ${Store.formatINR(disc.savings)}/person · ${Store.formatINR(disc.savings * 4)} saved on 2 guests × 2 nights`;
    } else {
      badge.textContent = 'STANDARD DIRECT TARIFF';
      origEl.style.display = 'none';
      saveEl.textContent = 'No discount active — lower the Offer Price below Original Price to auto-generate a discount badge.';
    }
  }

  [origInput, offerInput, labelInput].forEach((el) => el.addEventListener('input', updateDiscountPreview));

  document.querySelectorAll('.chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const pct = Number(btn.dataset.disc);
      const orig = Math.max(100, Number(origInput.value) || 1600);
      const computedOffer = Math.round((orig * (100 - pct)) / 100);
      offerInput.value = computedOffer;
      updateDiscountPreview();
    });
  });

  document.getElementById('savePricingBtn').addEventListener('click', async () => {
    const orig = Math.max(100, Number(origInput.value) || 0);
    const offer = Math.max(100, Number(offerInput.value) || 0);
    const offerLabel = labelInput.value.trim() || 'Direct Host Booking Offer';

    state = await Store.saveOwnerPricing({
      originalRatePerPerson: orig,
      offerRatePerPerson: offer,
      offerLabel
    }, getSessionToken());

    updateStats();
    const disc = Store.calculateDiscount(orig, offer);
    showToast(disc.hasDiscount
      ? `Live price updated to ${Store.formatINR(offer)} (${disc.percent}% OFF auto-created!)`
      : `Live price updated to ${Store.formatINR(offer)}!`);
  });

  // ==================== LIVE INQUIRIES FROM SUPABASE ====================
  async function fetchLiveOwnerInquiries() {
    const token = getSessionToken();
    if (!Store.API_BASE_URL || !token) {
      renderInquiries();
      return;
    }
    try {
      const res = await fetch(`${Store.API_BASE_URL}/api/owner/inquiries`, {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) return;
      const data = await res.json();
      state = Store.saveStateSync({
        inquiries: data.inquiries || [],
        bookingNotes: Object.assign({}, state.bookingNotes || {}, data.bookingNotes || {})
      });
      renderInquiries();
      updateStats();
      selectDay(selectedDay);
    } catch (e) {
      renderInquiries();
    }
  }

  function renderInquiries() {
    const container = document.getElementById('inquiriesList');
    const items = state.inquiries || [];
    container.innerHTML = '';

    const topBar = document.createElement('div');
    topBar.style.cssText = 'display:flex;justify-content:flex-end;margin-bottom:8px;';
    topBar.innerHTML = `<button type="button" id="refreshInqBtn" class="btn btn-ghost btn-sm">&#8635; Refresh Live Inquiries</button>`;
    topBar.querySelector('#refreshInqBtn').addEventListener('click', async () => {
      await fetchLiveOwnerInquiries();
      showToast('Inquiries refreshed from live database!');
    });
    container.appendChild(topBar);

    if (!items.length) {
      const empty = document.createElement('div');
      empty.style.cssText = 'padding:18px;color:#6c6258;font-size:14px;';
      empty.innerHTML = 'No website inquiries recorded yet. When any guest clicks "Send Inquiry on WhatsApp" on your live website, it will appear here automatically!';
      container.appendChild(empty);
      return;
    }

    items.forEach((inq) => {
      const isConfirmed = inq.status === 'CONFIRMED';
      const timeLabel = inq.createdAt ? new Date(inq.createdAt).toLocaleString() : '';
      const discText = inq.discountPercent ? ` · ${inq.discountPercent}% OFF` : '';
      const div = document.createElement('div');
      div.className = 'inquiry-item';
      div.innerHTML = `
        <div>
          <strong>${inq.guestName || 'Guest'}</strong> · <span style="color:#2f5d50;font-weight:700;">${inq.day} ${inq.monthLabel || state.monthLabel}</span>
          <span style="margin-left:8px;font-size:11px;font-weight:700;padding:2px 8px;border-radius:999px;background:${isConfirmed ? '#e6f0ec' : '#fdf2dd'};color:${isConfirmed ? '#2f5d50' : '#8c5609'};">${inq.status || 'PENDING'}</span>
          <div style="font-size:13px;color:#6c6258;">${inq.guests} guest(s) · ${inq.nights} night(s) · Est: ${Store.formatINR(inq.totalEstimate)}${discText}</div>
          ${timeLabel ? `<div style="font-size:11.5px;color:#8e8478;margin-top:2px;">Received: ${timeLabel}</div>` : ''}
        </div>
        <button type="button" class="btn ${isConfirmed ? 'btn-ghost' : 'btn-primary'} btn-sm">${isConfirmed ? 'Booked ✓' : `Mark ${inq.day} Booked`}</button>
      `;
      div.querySelector('button').addEventListener('click', async () => {
        selectedDay = Number(inq.day);
        document.getElementById('dayStatusSelect').value = 'booked';
        document.getElementById('dayGuestName').value = inq.guestName || 'Website Guest';
        document.getElementById('dayBookingNote').value = `${inq.guests}G · ${inq.nights}N (Confirmed)`;
        await saveSelectedDay();

        if (Store.API_BASE_URL && getSessionToken() && inq.id) {
          try {
            await fetch(`${Store.API_BASE_URL}/api/owner/inquiries/${inq.id}`, {
              method: 'PATCH',
              headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${getSessionToken()}`
              },
              body: JSON.stringify({ status: 'CONFIRMED' })
            });
          } catch (e) { /* ignore */ }
        }
        await fetchLiveOwnerInquiries();
      });
      container.appendChild(div);
    });
  }

  async function initDashboard() {
    state = await Store.fetchLiveState();
    origInput.value = state.pricing.originalRatePerPerson;
    offerInput.value = state.pricing.offerRatePerPerson;
    labelInput.value = state.pricing.offerLabel || 'Direct Host Booking Offer';
    updateDiscountPreview();
    selectDay(selectedDay);
    updateStats();
    await fetchLiveOwnerInquiries();
  }

  if (getSessionToken()) {
    setLoggedIn(getSessionToken());
  }
})();
