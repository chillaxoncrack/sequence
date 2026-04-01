const express = require('express');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// ── Security & Middleware ───────────────────────────────────────────────────
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Rate limiting for form endpoints
const formLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10,
  message: { success: false, message: 'Too many requests. Please try again in 15 minutes.' }
});

// ── In-memory store (replace with DB in production) ────────────────────────
const bookings = [];
const enquiries = [];

// ── WhatsApp Link Generator ────────────────────────────────────────────────
const WHATSAPP_NUMBER = '919717097850';

function buildWhatsAppLink(message) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

// ── Routes ─────────────────────────────────────────────────────────────────

// Booking appointment
app.post('/api/book', formLimiter, (req, res) => {
  const { name, phone, service, date, time, notes } = req.body;

  if (!name || !phone || !service || !date || !time) {
    return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
  }

  const booking = {
    id: `BK-${Date.now()}`,
    name: name.trim(),
    phone: phone.trim(),
    service: service.trim(),
    date,
    time,
    notes: notes ? notes.trim() : '',
    createdAt: new Date().toISOString()
  };

  bookings.push(booking);

  const waMessage =
    `*New Appointment Request — Sequence Boutique*\n\n` +
    `*Name:* ${booking.name}\n` +
    `*Phone:* ${booking.phone}\n` +
    `*Service:* ${booking.service}\n` +
    `*Preferred Date:* ${booking.date}\n` +
    `*Preferred Time:* ${booking.time}\n` +
    `${booking.notes ? `*Notes:* ${booking.notes}\n` : ''}` +
    `*Booking ID:* ${booking.id}`;

  const whatsappLink = buildWhatsAppLink(waMessage);

  res.json({
    success: true,
    bookingId: booking.id,
    message: 'Appointment request received! Click below to confirm via WhatsApp.',
    whatsappLink
  });
});

// Contact / enquiry
app.post('/api/enquire', formLimiter, (req, res) => {
  const { name, phone, message } = req.body;

  if (!name || !phone || !message) {
    return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
  }

  const enquiry = {
    id: `ENQ-${Date.now()}`,
    name: name.trim(),
    phone: phone.trim(),
    message: message.trim(),
    createdAt: new Date().toISOString()
  };

  enquiries.push(enquiry);

  const waMessage =
    `*New Enquiry — Sequence Boutique*\n\n` +
    `*Name:* ${enquiry.name}\n` +
    `*Phone:* ${enquiry.phone}\n` +
    `*Message:* ${enquiry.message}\n` +
    `*Enquiry ID:* ${enquiry.id}`;

  const whatsappLink = buildWhatsAppLink(waMessage);

  res.json({
    success: true,
    enquiryId: enquiry.id,
    message: 'Enquiry received! Click below to connect via WhatsApp.',
    whatsappLink
  });
});

// Admin: view all bookings (protect with auth in production)
app.get('/api/admin/bookings', (req, res) => {
  res.json({ total: bookings.length, bookings: bookings.slice().reverse() });
});

// Admin: view all enquiries
app.get('/api/admin/enquiries', (req, res) => {
  res.json({ total: enquiries.length, enquiries: enquiries.slice().reverse() });
});

// Direct WhatsApp redirect
app.get('/whatsapp', (req, res) => {
  const link = buildWhatsAppLink('Hello! I visited your website and would like to enquire about your tailoring services.');
  res.redirect(link);
});

// Serve main HTML
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ── Start ──────────────────────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n✦ Sequence Boutique server running on http://localhost:${PORT}\n`);
});
