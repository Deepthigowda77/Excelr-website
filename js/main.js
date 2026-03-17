/* ==============================
   EXCELR WEBSITE - MAIN JS
   ============================== */

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (window.scrollY > 50) navbar.classList.add('scrolled');
  else navbar.classList.remove('scrolled');
  // Scroll to top button
  const scrollBtn = document.getElementById('scrollTop');
  if (window.scrollY > 400) scrollBtn.classList.add('visible');
  else scrollBtn.classList.remove('visible');
});

// ---- Hamburger ----
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ---- Counter animation ----
function animateCounter(el) {
  const target = parseInt(el.dataset.target, 10);
  if (!target) return;
  let current = 0;
  const step = Math.ceil(target / 60);
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = current.toLocaleString();
    if (current >= target) clearInterval(timer);
  }, 20);
}
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { animateCounter(e.target); counterObserver.unobserve(e.target); } });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-num[data-target]').forEach(el => counterObserver.observe(el));

// ---- Scroll reveal ----
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.course-card, .why-card, .live-feature-item, .contact-item, .module-item').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ---- Course filter ----
const filterBtns = document.querySelectorAll('.filter-btn');
const courseCards = document.querySelectorAll('.course-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    courseCards.forEach(card => {
      if (filter === 'all' || card.dataset.category === filter) {
        card.classList.remove('hidden');
        card.style.animation = 'fadeInUp 0.4s ease';
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ---- Syllabus tabs ----
const moduleItems = document.querySelectorAll('.module-item');
const moduleContents = document.querySelectorAll('.module-detail-content');
moduleItems.forEach(item => {
  item.addEventListener('click', () => {
    const id = item.dataset.module;
    moduleItems.forEach(m => m.classList.remove('active'));
    moduleContents.forEach(c => c.classList.remove('active'));
    item.classList.add('active');
    const target = document.querySelector(`.module-detail-content[data-content="${id}"]`);
    if (target) target.classList.add('active');
  });
});

// ---- Countdown timer ----
function setCountdown() {
  const target = new Date();
  target.setDate(target.getDate() + 7); // Next batch in 7 days
  target.setHours(10, 0, 0, 0);

  function update() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) return;
    const days  = Math.floor(diff / 86400000);
    const hours = Math.floor((diff % 86400000) / 3600000);
    const mins  = Math.floor((diff % 3600000) / 60000);
    const secs  = Math.floor((diff % 60000) / 1000);
    const pad = n => String(n).padStart(2, '0');
    const d = document.getElementById('cd-days');
    const h = document.getElementById('cd-hours');
    const m = document.getElementById('cd-mins');
    const s = document.getElementById('cd-secs');
    if (d) d.textContent = pad(days);
    if (h) h.textContent = pad(hours);
    if (m) m.textContent = pad(mins);
    if (s) s.textContent = pad(secs);
  }
  update();
  setInterval(update, 1000);
}
setCountdown();

// ---- Testimonials slider ----
const cards = document.querySelectorAll('.testimonial-card');
const dots  = document.querySelectorAll('.dot');
let current = 0;

function showSlide(index) {
  cards.forEach(c => c.classList.remove('active'));
  dots.forEach(d  => d.classList.remove('active'));
  current = (index + cards.length) % cards.length;
  if (cards[current]) cards[current].classList.add('active');
  if (dots[current])  dots[current].classList.add('active');
}
document.getElementById('testiPrev')?.addEventListener('click', () => showSlide(current - 1));
document.getElementById('testiNext')?.addEventListener('click', () => showSlide(current + 1));
dots.forEach((d, i) => d.addEventListener('click', () => showSlide(i)));
setInterval(() => showSlide(current + 1), 5000);

// ---- Contact form ----
document.getElementById('contactForm')?.addEventListener('submit', function (e) {
  e.preventDefault();
  const success = document.getElementById('formSuccess');
  if (success) {
    success.classList.add('visible');
    this.reset();
    setTimeout(() => success.classList.remove('visible'), 5000);
  }
});

// ---- Scroll to top ----
document.getElementById('scrollTop')?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ---- Active nav link on scroll ----
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a[href^="#"]');
window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navAnchors.forEach(a => {
    a.style.color = a.getAttribute('href') === `#${current}` ? 'var(--accent)' : '';
  });
}, { passive: true });

// ---- Smooth anchor scroll ----
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});