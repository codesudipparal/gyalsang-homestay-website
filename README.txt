GYALSANG HOMESTAY WEBSITE v2 (WITH OWNER LOGIN, AUTO-DISCOUNT & BACKEND)
========================================================================
gyalsang-homestay-website-v2/
├── index.html          (Main live website — linked with Owner Portal)
├── owner-login.html    (Property Owner Login & Live Control Dashboard)
├── css/
│   ├── styles.css      (Main website styles + Auto-Discount ribbon)
│   └── owner.css       (Owner Login & Control Dashboard styles)
├── js/
│   ├── store.js        (Shared Live Sync + Automatic Discount Calculator)
│   ├── script.js       (Main website interactive sections, calendar & WhatsApp)
│   └── owner.js        (Owner Login, Booked Dates & Price/Discount Control)
├── images/             (All homestay visual assets)
└── backend/            (Production Node.js + Express + Supabase REST API)
    ├── schema.sql      (PostgreSQL/Supabase tables)
    ├── server.js       (Multi-tenant API with Owner JWT Auth & Auto-Discount)
    ├── package.json
    └── .env.example

HOW TO TEST INSTANTLY ON YOUR PC (NO SERVER NEEDED):
1. Open "index.html" in your browser to see the live homestay website.
2. Click "Owner Login" in the top bar or footer (or open "owner-login.html").
3. Login with Demo ID: owner | Demo PIN: 1234
4. Change Booked Dates or Price (e.g. Original ₹1,600 -> Offer ₹1,200).
   - The system AUTOMATICALLY calculates the Discount % (25% OFF) and Savings!
5. Switch back to "index.html" — the Rooms Tariff, Discount Ribbon, Calendar,
   and Booking Estimate Modal update automatically!

HOW TO DEPLOY LIVE BACKEND (NODE.JS + SUPABASE):
1. Create a free Supabase project and run "backend/schema.sql" in SQL Editor.
2. Copy "backend/.env.example" to "backend/.env" and fill in your Supabase keys.
3. Run "cd backend && npm install && npm start" (or deploy to Render.com).
4. Set API_BASE_URL in "js/store.js" to your deployed backend URL.
