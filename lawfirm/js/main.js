// ─── NAV SCROLL ──────────────────────────────────────────
const nav = document.querySelector('.nav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 20);
});

// ─── ACTIVE NAV LINK ──────────────────────────────────────
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav__links a, .nav__mobile a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// ─── MOBILE NAV ───────────────────────────────────────────
const burger = document.querySelector('.nav__burger');
const mobileNav = document.querySelector('.nav__mobile');
burger?.addEventListener('click', () => {
  burger.classList.toggle('open');
  mobileNav?.classList.toggle('open');
});
document.querySelectorAll('.nav__mobile a').forEach(a => {
  a.addEventListener('click', () => {
    burger?.classList.remove('open');
    mobileNav?.classList.remove('open');
  });
});

// ─── FADE-UP ON SCROLL ────────────────────────────────────
const observer = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

// ─── MARQUEE DUPLICATE ────────────────────────────────────
const track = document.querySelector('.marquee-track');
if (track) {
  const clone = track.cloneNode(true);
  track.parentElement.appendChild(clone);
}
