// Twelve Portland — main.js

// -------------------------------------------------------
// Loader
// -------------------------------------------------------
const loader = document.getElementById('loader');

function dismissLoader() {
  loader.classList.add('loaded');
  setTimeout(() => {
    loader.remove();
    document.body.style.overflow = '';
  }, 420);
}

document.body.style.overflow = 'hidden';
setTimeout(dismissLoader, 1300);

// -------------------------------------------------------
// Nav: brass border on scroll + active link highlight
// -------------------------------------------------------
const nav = document.getElementById('nav');

function updateNav() {
  if (window.scrollY > 80) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
}

window.addEventListener('scroll', updateNav, { passive: true });
updateNav();

// -------------------------------------------------------
// Mobile hamburger drawer
// -------------------------------------------------------
const hamburger = document.getElementById('hamburger');
const drawer = document.getElementById('nav-drawer');
const drawerClose = document.getElementById('drawer-close');
const drawerOverlay = document.getElementById('drawer-overlay');
const drawerLinks = document.querySelectorAll('.drawer-link');

function openDrawer() {
  drawer.classList.add('open');
  drawer.removeAttribute('aria-hidden');
  drawerOverlay.classList.add('open');
  drawerOverlay.removeAttribute('aria-hidden');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeDrawer() {
  drawer.classList.remove('open');
  drawer.setAttribute('aria-hidden', 'true');
  drawerOverlay.classList.remove('open');
  drawerOverlay.setAttribute('aria-hidden', 'true');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

hamburger.addEventListener('click', openDrawer);
drawerClose.addEventListener('click', closeDrawer);
drawerOverlay.addEventListener('click', closeDrawer);
drawerLinks.forEach(link => link.addEventListener('click', closeDrawer));

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeDrawer();
    closeLightbox();
  }
});

// -------------------------------------------------------
// Hero parallax (desktop only, respects reduced motion)
// -------------------------------------------------------
const heroBg = document.getElementById('hero-bg');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (!prefersReducedMotion) {
  let ticking = false;

  function updateParallax() {
    const scrollY = window.scrollY;
    const heroH = document.getElementById('hero').offsetHeight;
    if (scrollY < heroH) {
      heroBg.style.transform = `translateY(${scrollY * 0.4}px)`;
    }
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateParallax);
      ticking = true;
    }
  }, { passive: true });
}

// -------------------------------------------------------
// Scroll reveal (IntersectionObserver)
// -------------------------------------------------------
const revealTargets = document.querySelectorAll('.reveal-section');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('revealed');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

revealTargets.forEach(el => revealObserver.observe(el));

// -------------------------------------------------------
// Gallery lightbox (desktop only; mobile opens new tab)
// -------------------------------------------------------
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxClose = document.getElementById('lightbox-close');
const galleryTiles = document.querySelectorAll('.gallery-tile');

function isTouchDevice() {
  return ('ontouchstart' in window) || (navigator.maxTouchPoints > 0);
}

function openLightbox(src, alt) {
  lightboxImg.src = src;
  lightboxImg.alt = alt;
  lightbox.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  lightboxClose.focus();
}

function closeLightbox() {
  lightbox.setAttribute('hidden', '');
  lightboxImg.src = '';
  document.body.style.overflow = '';
}

galleryTiles.forEach(tile => {
  tile.addEventListener('click', () => {
    const img = tile.querySelector('img');
    if (!img) return;
    if (isTouchDevice()) {
      window.open(img.src, '_blank', 'noopener');
    } else {
      openLightbox(img.src, img.alt);
    }
  });

  tile.setAttribute('role', 'button');
  tile.setAttribute('tabindex', '0');
  tile.setAttribute('aria-label', () => {
    const img = tile.querySelector('img');
    return img ? `View: ${img.alt}` : 'View image';
  });

  tile.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      tile.click();
    }
  });
});

lightboxClose.addEventListener('click', closeLightbox);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
