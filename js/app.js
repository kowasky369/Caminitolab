// Caminito Lab — app.js v2

// Hamburger menu
const hamburger = document.getElementById('hamburger');
const nav = document.getElementById('nav');
hamburger?.addEventListener('click', () => nav.classList.toggle('open'));
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// Scroll reveal
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
}, { threshold: 0.08 });

document.querySelectorAll('.service-card, .product-card, .client-card, .visual-card, .section-header, .nosotros-text, .contact-info, .contact-form-wrap').forEach(el => {
  el.classList.add('reveal');
  observer.observe(el);
});

// Header shadow on scroll
window.addEventListener('scroll', () => {
  document.querySelector('.header').style.boxShadow = window.scrollY > 20 ? '0 4px 30px rgba(0,0,0,.4)' : '';
});

// Form submit placeholder
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const btn = this.querySelector('button[type="submit"]');
  btn.textContent = '✓ Mensaje enviado';
  btn.style.background = '#34d399';
  setTimeout(() => { btn.textContent = 'Enviar mensaje →'; btn.style.background = ''; this.reset(); }, 3500);
});
