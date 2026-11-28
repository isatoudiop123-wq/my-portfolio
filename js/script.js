/* ==========================================================
   Isatou Diop Portfolio - script.js
   ========================================================== */

// Enables the scroll-reveal styles (content stays visible if JS fails)
document.documentElement.classList.add('js');

/* ---------- 1. Mobile menu ---------- */
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

function setMenu(open) {
  navMenu.classList.toggle('open', open);
  navToggle.classList.toggle('open', open);
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}
navToggle.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
// Close the menu after choosing a link
navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));

/* ---------- 2. Scroll effects: nav shadow, back-to-top, active link ---------- */
const nav = document.getElementById('nav');
const toTop = document.getElementById('toTop');
const links = [...document.querySelectorAll('.nav__link')];
// "About" link points to #home, so the hero and About section both count as About
const sectionMap = { home: '#home', about: '#home', skills: '#skills', projects: '#projects', contact: '#contact' };
const sections = Object.keys(sectionMap).map(id => document.getElementById(id));

function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle('scrolled', y > 10);
  toTop.classList.toggle('show', y > 500);

  // Find the last section whose top has passed the nav bar
  let current = 'home';
  sections.forEach(sec => { if (sec.offsetTop - 120 <= y) current = sec.id; });
  // At the very bottom of the page, highlight Contact
  if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) current = 'contact';

  links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === sectionMap[current]));
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- 3. Scroll reveal ---------- */
const revealEls = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('visible'); io.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));
} else {
  revealEls.forEach(el => el.classList.add('visible'));
}

/* ---------- 4. Footer year ---------- */
document.getElementById('year').textContent = new Date().getFullYear();

/* ---------- 5. Contact form ----------
   The form does NOT send messages until you add a Formspree endpoint.
   1. Sign up free at https://formspree.io and create a form.
   2. Copy your form URL, e.g. https://formspree.io/f/abcdwxyz
   3. Paste it below between the quotes.
   ---------------------------------------------------------- */
const FORM_ENDPOINT = ''; // <- paste your Formspree URL here

const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  if (!form.checkValidity()) {
    status.textContent = 'Please fill in every field with a valid email address.';
    form.reportValidity();
    return;
  }

  // Not configured yet: be honest and do not pretend to send
  if (!FORM_ENDPOINT) {
    status.textContent = 'The form is not connected yet, so this message was not sent. Please email isatoudiop123@gmail.com directly.';
    return;
  }

  status.textContent = 'Sending...';
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new FormData(form)
    });
    if (res.ok) {
      status.textContent = 'Thank you! Your message has been sent.';
      form.reset();
    } else {
      status.textContent = 'Something went wrong. Please try again or email me directly.';
    }
  } catch (err) {
    status.textContent = 'Network error. Please check your connection and try again.';
  }
});