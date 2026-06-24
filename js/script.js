// ──────────────────────────────────────────────
// Portafolio de Dylan Vera — script.js
// Resalta el enlace de navegación de la sección
// visible actualmente mientras el usuario navega.
// ──────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  const navLinks = document.querySelectorAll('.nav-links a');
  const sections = document.querySelectorAll('section[id]');

  if (!navLinks.length || !sections.length) return;

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isActive = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isActive);
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveLink(entry.target.id);
        }
      });
    },
    {
      root: null,
      rootMargin: '-45% 0px -45% 0px', // activa cuando la sección cruza el centro de la pantalla
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
});