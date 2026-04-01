// ── LOADER ─────────────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  setTimeout(() => { fill.style.width = '100%'; }, 80);
  setTimeout(() => { loader.classList.add('hidden'); document.body.style.overflow = ''; }, 1500);
});

// ── CUSTOM CURSOR ──────────────────────────────────────────────────────────
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX; my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top = my + 'px';
});

function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx + 'px';
  follower.style.top = fy + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// ── NAV SCROLL ─────────────────────────────────────────────────────────────
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});

// ── MOBILE MENU ────────────────────────────────────────────────────────────
const burger = document.getElementById('navBurger');
const mobileMenu = document.getElementById('mobileMenu');
let menuOpen = false;

burger.addEventListener('click', () => {
  menuOpen = !menuOpen;
  mobileMenu.classList.toggle('open', menuOpen);
  const spans = burger.querySelectorAll('span');
  if (menuOpen) {
    spans[0].style.transform = 'translateY(6px) rotate(45deg)';
    spans[1].style.transform = 'translateY(-6px) rotate(-45deg)';
  } else {
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  }
});

document.querySelectorAll('.mobile-link').forEach(link => {
  link.addEventListener('click', () => {
    menuOpen = false;
    mobileMenu.classList.remove('open');
    const spans = burger.querySelectorAll('span');
    spans[0].style.transform = '';
    spans[1].style.transform = '';
  });
});

// ── SMOOTH SCROLL ──────────────────────────────────────────────────────────
document.querySelectorAll('[data-scroll]').forEach(el => {
  el.addEventListener('click', e => {
    const href = el.getAttribute('href');
    if (!href || !href.startsWith('#')) return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── REVEAL ON SCROLL ───────────────────────────────────────────────────────
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      revealObserver.unobserve(e.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// ── DATE MINIMUM ───────────────────────────────────────────────────────────
const dateInput = document.getElementById('bDate');
if (dateInput) {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(tomorrow.getDate() + 1);
  dateInput.min = tomorrow.toISOString().split('T')[0];
}

// ── BOOKING FORM ───────────────────────────────────────────────────────────
async function submitBooking() {
  const btn = document.getElementById('bookingSubmit');
  const btnText = document.getElementById('bookingBtnText');
  const loader = document.getElementById('bookingLoader');
  const result = document.getElementById('bookingResult');

  const name = document.getElementById('bName').value.trim();
  const phone = document.getElementById('bPhone').value.trim();
  const service = document.getElementById('bService').value;
  const date = document.getElementById('bDate').value;
  const time = document.getElementById('bTime').value;
  const notes = document.getElementById('bNotes').value.trim();

  if (!name || !phone || !service || !date || !time) {
    showResult(result, 'error', 'Please fill in all required fields before submitting.');
    return;
  }

  if (!/^[+\d\s\-()]{8,15}$/.test(phone)) {
    showResult(result, 'error', 'Please enter a valid phone number.');
    return;
  }

  btn.disabled = true;
  btnText.textContent = 'Sending…';
  loader.classList.remove('hidden');
  result.classList.add('hidden');

  try {
    const res = await fetch('/api/book', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, service, date, time, notes })
    });
    const data = await res.json();

    if (data.success) {
      showResult(result, 'success',
        `Thank you, ${name}! Your appointment request has been received (ID: ${data.bookingId}). ` +
        `Click below to confirm via WhatsApp — Simran's team will get back to you shortly.` +
        `<br><br><a class="wa-open-btn" href="${data.whatsappLink}" target="_blank">Confirm on WhatsApp</a>`
      );
      document.getElementById('bName').value = '';
      document.getElementById('bPhone').value = '';
      document.getElementById('bService').value = '';
      document.getElementById('bDate').value = '';
      document.getElementById('bTime').value = '';
      document.getElementById('bNotes').value = '';
    } else {
      showResult(result, 'error', data.message || 'Something went wrong. Please try again.');
    }
  } catch (err) {
    showResult(result, 'error', 'Unable to reach the server. Please call us directly at +91 97170 97850.');
  } finally {
    btn.disabled = false;
    btnText.textContent = 'Request Appointment';
    loader.classList.add('hidden');
  }
}

// ── ENQUIRY FORM ───────────────────────────────────────────────────────────
async function submitEnquiry() {
  const btn = document.getElementById('contactSubmit');
  const btnText = document.getElementById('contactBtnText');
  const loader = document.getElementById('contactLoader');
  const result = document.getElementById('contactResult');

  const name = document.getElementById('cName').value.trim();
  const phone = document.getElementById('cPhone').value.trim();
  const message = document.getElementById('cMessage').value.trim();

  if (!name || !phone || !message) {
    showResult(result, 'error', 'Please fill in all required fields.');
    return;
  }

  if (!/^[+\d\s\-()]{8,15}$/.test(phone)) {
    showResult(result, 'error', 'Please enter a valid phone number.');
    return;
  }

  btn.disabled = true;
  btnText.textContent = 'Sending…';
  loader.classList.remove('hidden');
  result.classList.add('hidden');

  try {
    const res = await fetch('/api/enquire', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name, phone, message })
    });
    const data = await res.json();

    if (data.success) {
      showResult(result, 'success',
        `Thank you, ${name}! We have received your enquiry. ` +
        `Click below to continue the conversation on WhatsApp.` +
        `<br><br><a class="wa-open-btn" href="${data.whatsappLink}" target="_blank">Open WhatsApp</a>`
      );
      document.getElementById('cName').value = '';
      document.getElementById('cPhone').value = '';
      document.getElementById('cMessage').value = '';
    } else {
      showResult(result, 'error', data.message || 'Something went wrong. Please try again.');
    }
  } catch (err) {
    showResult(result, 'error', 'Unable to reach the server. Please WhatsApp us directly.');
  } finally {
    btn.disabled = false;
    btnText.textContent = 'Send Enquiry';
    loader.classList.add('hidden');
  }
}

// ── HELPERS ────────────────────────────────────────────────────────────────
function showResult(el, type, msg) {
  el.className = 'form-result ' + type;
  el.innerHTML = msg;
  el.classList.remove('hidden');
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}
