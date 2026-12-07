import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'change-this-secret-in-production';
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY);

/**
 * Automatic Discount Calculation Logic
 */
function calculateDiscount(originalPrice, offerPrice) {
  const orig = Math.max(0, Number(originalPrice) || 0);
  const offer = Math.max(0, Number(offerPrice) || 0);
  if (orig > 0 && offer > 0 && orig > offer) {
    const savings = orig - offer;
    const percent = Math.round((savings / orig) * 100);
    return { hasDiscount: percent > 0, originalPrice: orig, offerPrice: offer, savings, percent };
  }
  return { hasDiscount: false, originalPrice: offer || orig, offerPrice: offer || orig, savings: 0, percent: 0 };
}

/**
 * Auth Middleware for Owner Control Endpoints
 */
function requireOwnerAuth(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Owner login required.' });
  try {
    req.owner = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    return res.status(401).json({ error: 'Invalid or expired owner session.' });
  }
}

// 1. PUBLIC: Fetch Live Pricing (with Auto-Discount) + Booked/Limited Calendar Dates
app.get('/api/public/:slug', async (req, res) => {
  const { slug } = req.params;
  const { data: prop, error } = await supabase
    .from('properties')
    .select('id, slug, name, whatsapp_number, original_rate_per_person, offer_rate_per_person, offer_label')
    .eq('slug', slug)
    .single();

  if (error || !prop) return res.status(404).json({ error: 'Property not found.' });

  const { data: calRows } = await supabase
    .from('calendar_status')
    .select('day_num, status')
    .eq('property_id', prop.id);

  const bookedDays = (calRows || []).filter((r) => r.status === 'booked').map((r) => r.day_num);
  const limitedDays = (calRows || []).filter((r) => r.status === 'limited').map((r) => r.day_num);
  const discount = calculateDiscount(prop.original_rate_per_person, prop.offer_rate_per_person);

  res.json({
    property: { slug: prop.slug, name: prop.name, whatsappNumber: prop.whatsapp_number },
    pricing: {
      originalRatePerPerson: prop.original_rate_per_person,
      offerRatePerPerson: prop.offer_rate_per_person,
      offerLabel: prop.offer_label,
      discount
    },
    bookedDays,
    limitedDays
  });
});

// 2. PUBLIC: Submit Guest Booking Inquiry (with Double-Booking Check)
app.post('/api/public/:slug/inquiries', async (req, res) => {
  const { slug } = req.params;
  const { guestName, day, monthLabel, guests, nights } = req.body;

  const { data: prop } = await supabase
    .from('properties')
    .select('id, original_rate_per_person, offer_rate_per_person')
    .eq('slug', slug)
    .single();

  if (!prop) return res.status(404).json({ error: 'Property not found.' });

  const { data: bookedCheck } = await supabase
    .from('calendar_status')
    .select('status')
    .eq('property_id', prop.id)
    .eq('day_num', Number(day))
    .eq('status', 'booked');

  if (bookedCheck && bookedCheck.length > 0) {
    return res.status(409).json({ error: 'Selected date is already marked full.' });
  }

  const disc = calculateDiscount(prop.original_rate_per_person, prop.offer_rate_per_person);
  const g = Math.max(1, Number(guests) || 1);
  const n = Math.max(1, Number(nights) || 1);

  const { data: saved, error } = await supabase
    .from('inquiries')
    .insert([{
      property_id: prop.id,
      guest_name: guestName || 'Guest',
      day_num: Number(day),
      month_label: monthLabel || 'Dec 2026',
      guests_count: g,
      nights_count: n,
      original_total: disc.originalPrice * g * n,
      discount_percent: disc.percent,
      final_total: disc.offerPrice * g * n
    }])
    .select()
    .single();

  if (error) return res.status(500).json({ error: 'Failed to save inquiry.' });
  res.status(201).json({ success: true, inquiry: saved });
});

// 3. OWNER LOGIN
app.post('/api/owner/login', async (req, res) => {
  const { username, pin, propertySlug } = req.body;
  const { data: prop } = await supabase
    .from('properties')
    .select('id, slug, owner_username, owner_pin_hash')
    .eq('slug', propertySlug)
    .single();

  if (!prop || prop.owner_username !== username) {
    return res.status(401).json({ error: 'Invalid credentials.' });
  }
  const ok = await bcrypt.compare(String(pin), prop.owner_pin_hash);
  if (!ok) return res.status(401).json({ error: 'Invalid credentials.' });

  const token = jwt.sign({ propertyId: prop.id, slug: prop.slug }, JWT_SECRET, { expiresIn: '7d' });
  res.json({ token, propertySlug: prop.slug });
});

// 4. OWNER: Fetch All Guest Inquiries + Private Calendar Notes from Supabase
app.get('/api/owner/inquiries', requireOwnerAuth, async (req, res) => {
  const { data: rows, error } = await supabase
    .from('inquiries')
    .select('id, guest_name, day_num, month_label, guests_count, nights_count, original_total, discount_percent, final_total, status, created_at')
    .eq('property_id', req.owner.propertyId)
    .order('created_at', { ascending: false })
    .limit(50);

  if (error) return res.status(500).json({ error: 'Could not load inquiries.' });

  const { data: calRows } = await supabase
    .from('calendar_status')
    .select('day_num, guest_name, booking_note')
    .eq('property_id', req.owner.propertyId);

  const bookingNotes = {};
  (calRows || []).forEach((r) => {
    if (r.guest_name || r.booking_note) {
      bookingNotes[String(r.day_num)] = {
        guestName: r.guest_name || '',
        note: r.booking_note || ''
      };
    }
  });

  const inquiries = (rows || []).map((r) => ({
    id: r.id,
    guestName: r.guest_name,
    day: r.day_num,
    monthLabel: r.month_label,
    guests: r.guests_count,
    nights: r.nights_count,
    originalTotal: r.original_total,
    discountPercent: r.discount_percent,
    totalEstimate: r.final_total,
    status: r.status,
    createdAt: r.created_at
  }));

  res.json({ inquiries, bookingNotes });
});

// 5. OWNER: Update Inquiry Status (e.g. Mark CONFIRMED)
app.patch('/api/owner/inquiries/:id', requireOwnerAuth, async (req, res) => {
  const { id } = req.params;
  const { status = 'CONFIRMED' } = req.body;
  const { error } = await supabase
    .from('inquiries')
    .update({ status })
    .eq('id', id)
    .eq('property_id', req.owner.propertyId);

  if (error) return res.status(500).json({ error: 'Could not update inquiry status.' });
  res.json({ success: true, id, status });
});

// 6. OWNER: Update Pricing & Auto-Calculate Discount
app.put('/api/owner/pricing', requireOwnerAuth, async (req, res) => {
  const { originalRatePerPerson, offerRatePerPerson, offerLabel } = req.body;
  const disc = calculateDiscount(originalRatePerPerson, offerRatePerPerson);

  const { error } = await supabase
    .from('properties')
    .update({
      original_rate_per_person: disc.originalPrice,
      offer_rate_per_person: disc.offerPrice,
      offer_label: offerLabel || 'Direct Host Booking Offer',
      updated_at: new Date().toISOString()
    })
    .eq('id', req.owner.propertyId);

  if (error) return res.status(500).json({ error: 'Could not update pricing.' });
  res.json({ success: true, discount: disc });
});

// 7. OWNER: Update Booked & Limited Dates
app.put('/api/owner/calendar', requireOwnerAuth, async (req, res) => {
  const { bookedDays = [], limitedDays = [], bookingNotes = {}, year = 2026, monthIndex = 11 } = req.body;
  const rows = [];

  bookedDays.forEach((d) => {
    const n = bookingNotes[String(d)] || {};
    rows.push({ property_id: req.owner.propertyId, year, month_index: monthIndex, day_num: Number(d), status: 'booked', guest_name: n.guestName || null, booking_note: n.note || null });
  });
  limitedDays.forEach((d) => {
    if (!bookedDays.includes(d)) {
      const n = bookingNotes[String(d)] || {};
      rows.push({ property_id: req.owner.propertyId, year, month_index: monthIndex, day_num: Number(d), status: 'limited', guest_name: n.guestName || null, booking_note: n.note || null });
    }
  });

  await supabase.from('calendar_status').delete().eq('property_id', req.owner.propertyId).eq('year', year).eq('month_index', monthIndex);
  if (rows.length) {
    const { error } = await supabase.from('calendar_status').insert(rows);
    if (error) return res.status(500).json({ error: 'Could not save calendar.' });
  }
  res.json({ success: true, bookedCount: bookedDays.length, limitedCount: limitedDays.length });
});

app.listen(PORT, () => console.log(`Homestay API running on port ${PORT}`));
