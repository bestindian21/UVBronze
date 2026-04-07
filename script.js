// ===== UV Bronze Global Script =====

// Sticky nav
const nav = document.querySelector('nav');
window.addEventListener('scroll', () => {
  nav?.classList.toggle('scrolled', window.scrollY > 60);
});

// Hamburger / mobile menu
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileClose = document.querySelector('.mobile-close');

hamburger?.addEventListener('click', () => mobileMenu?.classList.add('open'));
mobileClose?.addEventListener('click', () => mobileMenu?.classList.remove('open'));
mobileMenu?.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// Scroll-triggered fade animations
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('.fade-up, .fade-left, .fade-right').forEach(el => observer.observe(el));

// Animated counter
function animateCounter(el, target, duration = 1800, prefix = '', suffix = '') {
  const start = performance.now();
  const update = (time) => {
    const elapsed = time - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * target);
    el.textContent = prefix + current + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.textContent = prefix + target + suffix;
  };
  requestAnimationFrame(update);
}

// Counter observer — resets and replays every time element enters/leaves view
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const target = parseInt(entry.target.dataset.target);
    const prefix = entry.target.dataset.prefix || '';
    const suffix = entry.target.dataset.suffix || '';
    if (entry.isIntersecting) {
      animateCounter(entry.target, target, 1800, prefix, suffix);
    } else {
      entry.target.textContent = prefix + '0' + suffix;
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

// UV Spectrum — toggle .active to drive bar animations, reset on scroll out
const spectrumEl = document.querySelector('.uv-spectrum');
if (spectrumEl) {
  new IntersectionObserver((entries) => {
    entries[0].isIntersecting
      ? spectrumEl.classList.add('active')
      : spectrumEl.classList.remove('active');
  }, { threshold: 0.4 }).observe(spectrumEl);
}

// Active nav link
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// Parallax on hero elements (desktop only)
if (window.innerWidth > 768) {
  const heroContent = document.querySelector('.hero-content');
  const sunEl = document.querySelector('.sun');
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    if (heroContent) heroContent.style.transform = `translateY(${y * 0.3}px)`;
    if (sunEl) sunEl.style.transform = `translateY(${y * 0.15}px) rotate(${y * 0.05}deg)`;
  });
}
