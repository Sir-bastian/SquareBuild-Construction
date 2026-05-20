/* SQUAREBUILD — main.js v1.1 */

/* === NAV SCROLL === */
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav && nav.classList.toggle('scrolled', window.scrollY > 55);
}, { passive: true });

/* === MOBILE MENU === */
const hamburger = document.querySelector('.hamburger');
const drawer    = document.querySelector('.nav__drawer');
const overlay   = document.querySelector('.nav__overlay');

function toggleMenu(open) {
  hamburger && hamburger.classList.toggle('open', open);
  drawer    && drawer.classList.toggle('open', open);
  overlay   && overlay.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
}
hamburger && hamburger.addEventListener('click', () => toggleMenu(!hamburger.classList.contains('open')));
overlay   && overlay.addEventListener('click', () => toggleMenu(false));
document.querySelectorAll('.nav__drawer a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));

/* === ACTIVE NAV LINK === */
const page = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav__links a, .nav__drawer a').forEach(a => {
  const href = a.getAttribute('href') || '';
  if (href === page || (page === 'index.html' && href === 'index.html') || (page === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

/* === SCROLL ANIMATIONS === */
const animEls = document.querySelectorAll('.anim');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
  animEls.forEach(el => io.observe(el));
} else {
  animEls.forEach(el => el.classList.add('in'));
}

/* =====================================================
   STICKY MOBILE CTA BAR
   Shows after user scrolls 80% past the hero section
   ===================================================== */
(function initStickyCTA() {
  const stickyCTA = document.querySelector('.sticky-cta');
  if (!stickyCTA) return;

  // Add body padding to prevent content being hidden behind sticky bar
  document.body.classList.add('has-sticky');

  const hero = document.querySelector('.hero') || document.querySelector('.page-hero');
  let shown = false;

  function checkScroll() {
    if (!hero) {
      // No hero — show after 200px scroll
      if (window.scrollY > 200 && !shown) { stickyCTA.classList.add('visible'); shown = true; }
      return;
    }
    const heroBottom = hero.getBoundingClientRect().bottom + window.scrollY;
    const triggerPoint = heroBottom * 0.85;
    if (window.scrollY > triggerPoint && !shown) {
      stickyCTA.classList.add('visible');
      shown = true;
    }
  }

  window.addEventListener('scroll', checkScroll, { passive: true });
  checkScroll(); // Check on load in case page is already scrolled
})();

/* === TILING CALCULATOR === */
const calcInput  = document.getElementById('calc-sqm');
const calcOutput = document.getElementById('calc-result');

if (calcInput && calcOutput) {
  function updateCalc() {
    const sqm = parseFloat(calcInput.value);
    calcOutput.textContent = (!isNaN(sqm) && sqm > 0) ? '$' + (sqm * 3).toFixed(2) : '$0.00';
  }
  calcInput.addEventListener('input', updateCalc);
  calcInput.addEventListener('change', updateCalc);
}

/* === SMOOTH SCROLL ANCHORS === */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

/* === CONTACT FORM → WHATSAPP === */
const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    const name     = document.getElementById('f-name')?.value?.trim()    || '';
    const phone    = document.getElementById('f-phone')?.value?.trim()   || '';
    const service  = document.getElementById('f-service')?.value?.trim() || '';
    const location = document.getElementById('f-location')?.value?.trim()|| '';
    const message  = document.getElementById('f-message')?.value?.trim() || '';

    const text =
      `Hi SquareBuild,\n\n` +
      `My name is *${name}*.\n` +
      `Phone: ${phone}\n` +
      `Service needed: ${service}\n` +
      `Project location: ${location}\n` +
      (message ? `\nDetails: ${message}\n` : '') +
      `\nPlease send me a quotation. Thank you.`;

    window.open(`https://wa.me/263783546566?text=${encodeURIComponent(text)}`, '_blank');
  });
}

/* === FOOTER YEAR === */
document.querySelectorAll('.js-year').forEach(el => { el.textContent = new Date().getFullYear(); });
