-- Gyalsang Homestay Multi-Tenant Backend Schema (PostgreSQL / Supabase)

CREATE TABLE IF NOT EXISTS properties (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  whatsapp_number TEXT NOT NULL,
  owner_username TEXT NOT NULL DEFAULT 'owner',
  owner_pin_hash TEXT NOT NULL,
  original_rate_per_person INT NOT NULL DEFAULT 1600,
  offer_rate_per_person INT NOT NULL DEFAULT 1300,
  offer_label TEXT NOT NULL DEFAULT 'Direct Host Booking Offer',
  updated_at TIMESTAMPTZ DEFAULT now()
);

CREATE TABLE IF NOT EXISTS calendar_status (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  year INT NOT NULL,
  month_index INT NOT NULL,
  day_num INT NOT NULL CHECK (day_num BETWEEN 1 AND 31),
  status TEXT NOT NULL CHECK (status IN ('open', 'limited', 'booked')),
  guest_name TEXT,
  booking_note TEXT,
  updated_at TIMESTAMPTZ DEFAULT now(),
  UNIQUE(property_id, year, month_index, day_num)
);

CREATE TABLE IF NOT EXISTS inquiries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  property_id UUID NOT NULL REFERENCES properties(id) ON DELETE CASCADE,
  guest_name TEXT NOT NULL,
  day_num INT NOT NULL,
  month_label TEXT NOT NULL,
  guests_count INT NOT NULL,
  nights_count INT NOT NULL,
  original_total INT NOT NULL,
  discount_percent INT NOT NULL DEFAULT 0,
  final_total INT NOT NULL,
  status TEXT NOT NULL DEFAULT 'PENDING',
  created_at TIMESTAMPTZ DEFAULT now()
);
