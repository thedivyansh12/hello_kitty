// =========================================================
// Pink Paws & Puppy Love — script.js
// Kept intentionally light: ambient hearts, a love meter,
// and a small confetti-heart burst. Nothing heavy going on.
// =========================================================

document.addEventListener('DOMContentLoaded', () => {
  document.body.classList.add('js-active'); // enables scroll-reveal CSS safely
  startAmbientHearts();
  setupLoveMeter();
  setupSendLove();
  setupScrollReveal();
  setupNavbarScrollState();
  setupBackToTop();
});

/* ---------------------------------------------------------
   1. Ambient floating hearts in the background
--------------------------------------------------------- */
function startAmbientHearts() {
  const field = document.getElementById('heartField');
  if (!field) return;

  const symbols = ['♡', '♥', '🎀'];
  const MAX_HEARTS = 18;

  function spawnHeart() {
    if (field.children.length >= MAX_HEARTS) return;

    const heart = document.createElement('span');
    heart.className = 'floating-heart';
    heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size = 12 + Math.random() * 18;
    const left = Math.random() * 100;
    const duration = 8 + Math.random() * 7;
    const drift = (Math.random() * 80 - 40) + 'px';

    heart.style.left = left + 'vw';
    heart.style.fontSize = size + 'px';
    heart.style.setProperty('--drift', drift);
    heart.style.animationDuration = duration + 's';

    field.appendChild(heart);

    setTimeout(() => heart.remove(), duration * 1000);
  }

  // Seed a few immediately, then keep a gentle trickle going.
  for (let i = 0; i < 6; i++) setTimeout(spawnHeart, i * 500);
  setInterval(spawnHeart, 1400);
}

/* ---------------------------------------------------------
   2. Love meter — tap the bow, get a playful percentage
--------------------------------------------------------- */
function setupLoveMeter() {
  const btn = document.getElementById('meterBtn');
  const fill = document.getElementById('meterFill');
  const readout = document.getElementById('meterReadout');
  if (!btn || !fill || !readout) return;

  const messages = [
    'certified pookie energy',
    'dangerously in love',
    'heart eyes activated',
    'main character in love era',
    'soft launching feelings',
    'crush level: astronomical'
  ];

  btn.addEventListener('click', () => {
    // Always land somewhere delightfully high — this meter is not neutral.
    const percent = 78 + Math.floor(Math.random() * 22); // 78–99%
    fill.style.width = percent + '%';
    const message = messages[Math.floor(Math.random() * messages.length)];
    readout.textContent = `${percent}% pookie energy — ${message}`;
  });
}

/* ---------------------------------------------------------
   3. Scroll reveal — fade/slide elements in as they enter view
--------------------------------------------------------- */
function setupScrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;

  if (!('IntersectionObserver' in window)) {
    // Fallback: just show everything if the browser can't observe.
    targets.forEach(el => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  targets.forEach(el => observer.observe(el));
}

/* ---------------------------------------------------------
   4. Navbar gains a soft shadow once the page is scrolled
--------------------------------------------------------- */
function setupNavbarScrollState() {
  const nav = document.getElementById('navbar');
  if (!nav) return;

  const toggle = () => nav.classList.toggle('scrolled', window.scrollY > 10);
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });
}

/* ---------------------------------------------------------
   5. Back-to-top bow button
--------------------------------------------------------- */
function setupBackToTop() {
  const btn = document.getElementById('backToTop');
  if (!btn) return;

  const toggle = () => btn.classList.toggle('show', window.scrollY > 500);
  toggle();
  window.addEventListener('scroll', toggle, { passive: true });

  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ---------------------------------------------------------
   6. Send Love button — small heart burst near the button
--------------------------------------------------------- */
function setupSendLove() {
  const btn = document.getElementById('sendLoveBtn');
  if (!btn) return;

  btn.addEventListener('click', (event) => {
    // Mobile browsers don't always report reliable clientX/clientY on
    // tap-triggered click events, so fall back to the button's own
    // position when that happens.
    let originX = event.clientX;
    let originY = event.clientY;

    if (!originX && !originY) {
      const rect = btn.getBoundingClientRect();
      originX = rect.left + rect.width / 2;
      originY = rect.top + rect.height / 2;
    }

    const symbols = ['💖', '💕', '💗', '🎀'];
    const COUNT = 12;

    for (let i = 0; i < COUNT; i++) {
      const heart = document.createElement('span');
      heart.className = 'burst-heart';
      heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];

      const angle = (Math.random() * Math.PI * 2);
      const distance = 60 + Math.random() * 80;
      const bx = Math.cos(angle) * distance + 'px';
      const by = (Math.sin(angle) * distance - 100) + 'px';

      heart.style.left = originX + 'px';
      heart.style.top = originY + 'px';
      heart.style.setProperty('--bx', bx);
      heart.style.setProperty('--by', by);

      document.body.appendChild(heart);
      setTimeout(() => heart.remove(), 1200);
    }
  });
}
