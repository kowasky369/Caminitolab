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

// Formulario: abre WhatsApp con el mensaje listo (el sitio es estático, no tiene servidor de correo)
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  const v = id => (document.getElementById(id)?.value || '').trim();
  const lines = [
    'Hola Caminito Lab, quiero información.',
    'Nombre: ' + v('f-nombre'),
    'Correo: ' + v('f-correo'),
    v('f-empresa') ? 'Empresa: ' + v('f-empresa') : '',
    v('f-servicio') ? 'Servicio: ' + v('f-servicio') : '',
    v('f-mensaje') ? 'Mensaje: ' + v('f-mensaje') : ''
  ].filter(Boolean).join('\n');
  window.open('https://wa.me/573504561857?text=' + encodeURIComponent(lines), '_blank', 'noopener');
});
