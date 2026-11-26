// Año dinámico en footer
document.getElementById('year').textContent = new Date().getFullYear();

// Menú móvil
const menuToggle = document.getElementById('menuToggle');
const navWrap = document.getElementById('navWrap');
if (menuToggle && navWrap) {
  menuToggle.addEventListener('click', () => {
    const open = navWrap.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  navWrap.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navWrap.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Filtro de proyectos
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const cats = (card.dataset.category || '').split(' ');
      if (filter === 'all' || cats.includes(filter)) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// Cotizador Express -> WhatsApp
const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
  quoteForm.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('qName').value.trim();
    const service = document.getElementById('qService').value;
    const details = document.getElementById('qDetails').value.trim();
    const msg = [
      `Hola Esteban! Te escribo desde tu portafolio web.`,
      `*Nombre / Empresa:* ${name}`,
      `*Servicio de interés:* ${service}`,
      `*Detalle del proyecto:* ${details}`
    ].join('\n');
    const url = `https://wa.me/584144354565?text=${encodeURIComponent(msg)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  });
}
