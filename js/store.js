/**
 * Gyalsang Homestay — Shared Live Store (Frontend + Backend Sync)
 * ---------------------------------------------------------------
 * Works in TWO modes:
 * 1. Instant Local Mode (fallback): Syncs owner-login.html <-> index.html via localStorage.
 * 2. Live Backend Mode (active): Syncs via Node.js + Supabase on Render.
 */
(function (global) {
  'use strict';

  const STORAGE_KEY = 'gyalsang_owner_control_v1';
  const SESSION_KEY = 'gyalsang_owner_session_v1';

  // Live Render Backend API URL
  const API_BASE_URL = 'https://gyalsang-homestay-website.onrender.com';
  const PROPERTY_SLUG = 'gyalsang-homestay';

  // Default fallback state matching existing website config (editable by owner in owner-login.html)
  const DEFAULT_STATE = {
    propertySlug: PROPERTY_SLUG,
    propertyName: 'Gyalsang Homestay',
    monthLabel: 'Dec 2026',
    year: 2026,
    monthIndex: 11,
    firstDayOffsetMon: 1,
    daysInMonth: 31,
    pricing: {
      originalRatePerPerson: 1600,   // Standard / Rack Rate (INR per person)
      offerRatePerPerson: 1300,      // Current Selling Price (INR per person)
      offerLabel: 'Direct Host Booking Offer'
    },
    bookedDays: [6, 13, 19, 20, 25, 26],
    limitedDays: [7, 11, 12, 18, 24, 27, 31],
    bookingNotes: {
      '6': { guestName: 'Demo Booking', note: '4 Rooms Full' },
      '25': { guestName: 'Christmas Group', note: 'Advance Received' }
    },
    inquiries: [],
    updatedAt: null
  };

  /**
   * Automatic Discount Calculator
   * Automatically computes discount percentage and savings whenever originalPrice > offerPrice.
   */
  function calculateDiscount(originalPrice, offerPrice) {
    const orig = Math.max(0, Number(originalPrice) || 0);
    const offer = Math.max(0, Number(offerPrice) || 0);
    if (orig > 0 && offer > 0 && orig > offer) {
      const savings = orig - offer;
      const percent = Math.round((savings / orig) * 100);
      return {
        hasDiscount: percent > 0,
        originalPrice: orig,
        offerPrice: offer,
        savings,
        percent
      };
    }
    return {
      hasDiscount: false,
      originalPrice: offer || orig,
      offerPrice: offer || orig,
      savings: 0,
      percent: 0
    };
  }

  function cloneDefault() {
    return JSON.parse(JSON.stringify(DEFAULT_STATE));
  }

  function getStateSync() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return cloneDefault();
      const parsed = JSON.parse(raw);
      return Object.assign(cloneDefault(), parsed, {
        pricing: Object.assign({}, DEFAULT_STATE.pricing, parsed.pricing || {}),
        bookingNotes: Object.assign({}, DEFAULT_STATE.bookingNotes, parsed.bookingNotes || {}),
        bookedDays: Array.isArray(parsed.bookedDays) ? parsed.bookedDays : DEFAULT_STATE.bookedDays.slice(),
        limitedDays: Array.isArray(parsed.limitedDays) ? parsed.limitedDays : DEFAULT_STATE.limitedDays.slice(),
        inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : []
      });
    } catch (e) {
      return cloneDefault();
    }
  }

  function saveStateSync(nextState) {
    const toSave = Object.assign(getStateSync(), nextState, {
      updatedAt: new Date().toISOString()
    });
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(toSave));
    } catch (e) {
      console.warn('Could not persist to localStorage:', e);
    }
    return toSave;
  }

  async function fetchLiveState() {
    if (!API_BASE_URL) {
      return getStateSync();
    }
    try {
      const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
      const timer = ctrl ? setTimeout(() => ctrl.abort(), 4500) : null;
      const res = await fetch(`${API_BASE_URL}/api/public/${PROPERTY_SLUG}`, ctrl ? { signal: ctrl.signal } : {});
      if (timer) clearTimeout(timer);
      if (!res.ok) throw new Error('API unavailable');
      const data = await res.json();
      return saveStateSync({
        pricing: data.pricing,
        bookedDays: data.bookedDays,
        limitedDays: data.limitedDays,
        bookingNotes: data.bookingNotes || {}
      });
    } catch (e) {
      return getStateSync();
    }
  }

  async function saveOwnerPricing(pricingPayload, token) {
    const updated = saveStateSync({ pricing: pricingPayload });
    if (API_BASE_URL && token) {
      try {
        await fetch(`${API_BASE_URL}/api/owner/pricing`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(pricingPayload)
        });
      } catch (e) {
        console.warn('Backend pricing sync failed (saved locally):', e);
      }
    }
    return updated;
  }

  async function saveOwnerCalendar(calendarPayload, token) {
    const updated = saveStateSync({
      bookedDays: calendarPayload.bookedDays,
      limitedDays: calendarPayload.limitedDays,
      bookingNotes: calendarPayload.bookingNotes
    });
    if (API_BASE_URL && token) {
      try {
        await fetch(`${API_BASE_URL}/api/owner/calendar`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${token}`
          },
          body: JSON.stringify(calendarPayload)
        });
      } catch (e) {
        console.warn('Backend calendar sync failed (saved locally):', e);
      }
    }
    return updated;
  }

  async function recordGuestInquiry(inquiry) {
    const current = getStateSync();
    const entry = Object.assign({
      id: 'INQ-' + Date.now().toString(36).toUpperCase().slice(-5),
      status: 'PENDING',
      createdAt: new Date().toISOString()
    }, inquiry);
    const nextInquiries = [entry, ...(current.inquiries || [])].slice(0, 40);
    saveStateSync({ inquiries: nextInquiries });

    if (API_BASE_URL) {
      try {
        await fetch(`${API_BASE_URL}/api/public/${PROPERTY_SLUG}/inquiries`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry)
        });
      } catch (e) {
        console.warn('Backend inquiry sync failed (saved locally):', e);
      }
    }
    return entry;
  }

  function formatINR(num) {
    return '₹' + Math.round(Number(num) || 0).toLocaleString('en-IN');
  }

  global.HomestayStore = {
    STORAGE_KEY,
    SESSION_KEY,
    API_BASE_URL,
    PROPERTY_SLUG,
    DEFAULT_STATE,
    calculateDiscount,
    getStateSync,
    saveStateSync,
    fetchLiveState,
    saveOwnerPricing,
    saveOwnerCalendar,
    recordGuestInquiry,
    formatINR
  };
})(window);