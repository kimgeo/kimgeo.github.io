// Year
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
  links.querySelectorAll('a').forEach(a =>
    a.addEventListener('click', () => {
      links.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
    })
  );
}

// Publication filter
const filters = document.querySelectorAll('.filter');
const pubs = document.querySelectorAll('.pub');
filters.forEach(f => {
  f.addEventListener('click', () => {
    filters.forEach(x => {
      x.classList.remove('active');
      x.setAttribute('aria-pressed', 'false');
    });
    f.classList.add('active');
    f.setAttribute('aria-pressed', 'true');
    const type = f.dataset.filter;
    pubs.forEach(p => {
      const show = type === 'all' || p.dataset.type === type;
      p.style.display = show ? '' : 'none';
    });
  });
});

// Highlight active nav link on scroll
const sections = document.querySelectorAll('main section[id]');
const navAs = document.querySelectorAll('.nav-links a');
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAs.forEach(a => a.classList.remove('active'));
      const a = document.querySelector(`.nav-links a[href="#${e.target.id}"]`);
      if (a) a.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
sections.forEach(s => observer.observe(s));
