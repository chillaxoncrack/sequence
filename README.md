# Sequence — The Fashion Boutique
### Full-Stack Website with WhatsApp Backend

---

## Project Structure

```
sequence-boutique/
├── server.js              ← Express backend (API + routing)
├── package.json
├── public/
│   ├── index.html         ← Full website frontend
│   ├── css/
│   │   └── style.css      ← All styles
│   └── js/
│       └── main.js        ← Frontend JS (forms, animations, cursor)
└── README.md
```

---

## Quick Start (Local)

```bash
# 1. Install dependencies
npm install

# 2. Start the server
npm start

# 3. Open in browser
http://localhost:3000
```

For development with auto-reload:
```bash
npm install -g nodemon
npm run dev
```

---

## Backend API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/book` | Submit appointment request |
| POST | `/api/enquire` | Submit contact enquiry |
| GET | `/api/admin/bookings` | View all bookings (admin) |
| GET | `/api/admin/enquiries` | View all enquiries (admin) |
| GET | `/whatsapp` | Redirect to WhatsApp chat |

### How it works
1. Client fills the booking or enquiry form
2. Server validates + stores the submission in memory
3. Server returns a pre-filled WhatsApp link
4. Client clicks the link → opens WhatsApp with a formatted message to Simran
5. Simran replies directly on WhatsApp

---

## Deploying to Production

### Option A — Railway (easiest, free tier)
1. Go to https://railway.app and sign in
2. Click "New Project" → "Deploy from GitHub"
3. Push this folder to a GitHub repo and connect it
4. Railway auto-detects Node.js and runs `npm start`
5. You get a live URL like `sequence-boutique.up.railway.app`

### Option B — Render (free tier)
1. Go to https://render.com
2. New → Web Service → connect your GitHub repo
3. Build command: `npm install`
4. Start command: `npm start`
5. Free tier keeps the server alive

### Option C — VPS (DigitalOcean / AWS EC2)
```bash
# On the server:
git clone <your-repo>
cd sequence-boutique
npm install
npm install -g pm2
pm2 start server.js --name sequence
pm2 save
pm2 startup
```

---

## Adding Persistent Storage (Optional Upgrade)
Right now bookings are stored in memory (lost on server restart).
To persist data, replace the in-memory arrays with:

- **SQLite** (simple, file-based): `npm install better-sqlite3`
- **MongoDB Atlas** (free cloud DB): `npm install mongoose`
- **Supabase** (free Postgres): `npm install @supabase/supabase-js`

---

## Customisation

- **WhatsApp number**: Change `WHATSAPP_NUMBER` in `server.js` (line 14)
- **Business hours**: Update the booking time slots in `index.html`
- **Colours**: Edit CSS variables in `:root` block in `style.css`
- **Google Maps**: Replace the iframe `src` in `index.html` with the actual
  embed link from Google Maps → Share → Embed a map

---

## Contact
Sequence — The Fashion Boutique
+91 97170 97850
H. No. 1130, Basement, Sarswati Kunj II, Wazirabad, Sector 52, Gurugram 122003
