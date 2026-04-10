/**
 * Namaste Café — main.js
 * Features:
 *  - Sticky navbar with scroll state
 *  - Mobile hamburger menu
 *  - Hero content on-load animation
 *  - Scroll-triggered reveal animations (IntersectionObserver)
 *  - Smooth scroll for anchor links
 *  - Back-to-top button
 *  - Dynamic copyright year
 *  - Lazy-loading image shimmer fallback
 *  - Gallery lightbox (lightweight)
 */

'use strict';

/* ── UTILITIES ─────────────────────────────────────────────── */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
const on = (el, ev, fn, opts) => el && el.addEventListener(ev, fn, opts);

/* ── DOM READY ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initHeroReveal();
  initRevealOnScroll();
  initSmoothScroll();
  initBackToTop();
  initYear();
  initGalleryLightbox();
  initImageFallback();
});

/* ══════════════════════════════════════════════════════════════
   1. STICKY NAVBAR
══════════════════════════════════════════════════════════════ */
function initNavbar() {
  const navbar    = $('#navbar');
  const hamburger = $('#hamburger');
  const navLinks  = $('#navLinks');
  if (!navbar) return;

  /* Scroll state */
  const onScroll = () => {
    const scrolled = window.scrollY > 40;
    navbar.classList.toggle('scrolled', scrolled);
  };
  on(window, 'scroll', onScroll, { passive: true });
  onScroll(); // run once on init

  /* Hamburger toggle */
  on(hamburger, 'click', () => {
    const open = navLinks.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
  });

  /* Close menu on link click */
  $$('.nav-link, .nav-cta', navLinks).forEach(link => {
    on(link, 'click', () => {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    });
  });

  /* Close on outside click */
  on(document, 'click', e => {
    if (!navbar.contains(e.target)) {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* Close on Escape key */
  on(document, 'keydown', e => {
    if (e.key === 'Escape') {
      navLinks.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
    }
  });

  /* Active section highlight */
  const sections  = $$('section[id]');
  const links     = $$('.nav-link');
  const highlight = () => {
    const scroll = window.scrollY + 120;
    sections.forEach(sec => {
      const top    = sec.offsetTop;
      const height = sec.offsetHeight;
      const id     = sec.getAttribute('id');
      links.forEach(l => {
        if (l.getAttribute('href') === '#' + id) {
          l.classList.toggle('active', scroll >= top && scroll < top + height);
        }
      });
    });
  };
  on(window, 'scroll', highlight, { passive: true });
}

/* ══════════════════════════════════════════════════════════════
   2. HERO ON-LOAD ANIMATION
══════════════════════════════════════════════════════════════ */
function initHeroReveal() {
  const content = $('.hero-content');
  if (!content) return;
  // Small delay so the page paint finishes first
  requestAnimationFrame(() => {
    setTimeout(() => content.classList.add('loaded'), 120);
  });
}

/* ══════════════════════════════════════════════════════════════
   3. SCROLL-TRIGGERED REVEAL
══════════════════════════════════════════════════════════════ */
function initRevealOnScroll() {
  const items = $$('.reveal');
  if (!items.length) return;

  const io = new IntersectionObserver(
    entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  items.forEach(el => io.observe(el));
}

/* ══════════════════════════════════════════════════════════════
   4. SMOOTH SCROLL FOR ANCHORS
══════════════════════════════════════════════════════════════ */
function initSmoothScroll() {
  $$('a[href^="#"]').forEach(anchor => {
    on(anchor, 'click', e => {
      const href = anchor.getAttribute('href');
      if (href === '#') {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const navH   = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-height')) || 72;
      const top    = target.getBoundingClientRect().top + window.scrollY - navH - 8;
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ══════════════════════════════════════════════════════════════
   5. BACK-TO-TOP BUTTON
══════════════════════════════════════════════════════════════ */
function initBackToTop() {
  const btn = $('#backToTop');
  if (!btn) return;

  on(window, 'scroll', () => {
    btn.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  on(btn, 'click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ══════════════════════════════════════════════════════════════
   6. DYNAMIC COPYRIGHT YEAR
══════════════════════════════════════════════════════════════ */
function initYear() {
  const el = $('#year');
  if (el) el.textContent = new Date().getFullYear();
}

/* ══════════════════════════════════════════════════════════════
   7. GALLERY LIGHTBOX (lightweight)
══════════════════════════════════════════════════════════════ */
function initGalleryLightbox() {
  const items = $$('.gallery-item');
  if (!items.length) return;

  /* Build lightbox DOM */
  const lb = document.createElement('div');
  lb.id = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.setAttribute('aria-label', 'Image lightbox');
  lb.innerHTML = `
    <div class="lb-backdrop"></div>
    <div class="lb-content">
      <button class="lb-close" aria-label="Close">&times;</button>
      <button class="lb-prev" aria-label="Previous">&#8249;</button>
      <button class="lb-next" aria-label="Next">&#8250;</button>
      <div class="lb-img-wrap">
        <img src="" alt="" class="lb-img" />
        <div class="lb-caption"></div>
      </div>
    </div>
  `;

  /* Styles injected via JS for self-contained lightbox */
  const style = document.createElement('style');
  style.textContent = `
    #lightbox {
      position: fixed; inset: 0; z-index: 9999;
      display: flex; align-items: center; justify-content: center;
      opacity: 0; pointer-events: none;
      transition: opacity .3s ease;
    }
    #lightbox.lb-open { opacity: 1; pointer-events: all; }
    .lb-backdrop {
      position: absolute; inset: 0;
      background: rgba(26,8,0,.94);
      backdrop-filter: blur(8px);
    }
    .lb-content {
      position: relative; z-index: 1;
      max-width: min(92vw, 900px);
      max-height: 90svh;
      display: flex; align-items: center; justify-content: center;
    }
    .lb-img-wrap {
      border-radius: 16px; overflow: hidden;
      box-shadow: 0 16px 64px rgba(0,0,0,.5);
      transform: scale(.95);
      transition: transform .35s cubic-bezier(.23,1,.32,1);
    }
    #lightbox.lb-open .lb-img-wrap { transform: scale(1); }
    .lb-img {
      display: block; max-width: 100%; max-height: 80svh;
      object-fit: contain;
    }
    .lb-caption {
      position: absolute; bottom: 0; left: 0; right: 0;
      padding: 16px 20px;
      background: linear-gradient(to top, rgba(0,0,0,.7) 0%, transparent 100%);
      color: white; font-size: .88rem; font-weight: 500;
      text-align: center;
    }
    .lb-close, .lb-prev, .lb-next {
      position: absolute; z-index: 2;
      background: rgba(255,255,255,.12);
      border: 1px solid rgba(255,255,255,.2);
      color: white; cursor: pointer;
      border-radius: 50%; width: 44px; height: 44px;
      font-size: 1.3rem; line-height: 1;
      display: flex; align-items: center; justify-content: center;
      transition: background .2s, transform .2s;
      backdrop-filter: blur(8px);
    }
    .lb-close { top: -52px; right: 0; font-size: 1.6rem; border-radius: 50%; }
    .lb-prev  { left: -56px; top: 50%; transform: translateY(-50%); }
    .lb-next  { right: -56px; top: 50%; transform: translateY(-50%); }
    .lb-close:hover, .lb-prev:hover, .lb-next:hover { background: rgba(196,98,45,.7); }
    @media (max-width: 600px) {
      .lb-prev { left: 6px; bottom: -56px; top: auto; transform: none; }
      .lb-next { right: 6px; bottom: -56px; top: auto; transform: none; }
      .lb-close { top: -52px; right: 0; }
    }
  `;
  document.head.appendChild(style);
  document.body.appendChild(lb);

  const lbImg     = lb.querySelector('.lb-img');
  const lbCaption = lb.querySelector('.lb-caption');
  let currentIdx  = 0;

  const getImageData = idx => {
    const img  = items[idx].querySelector('img');
    const span = items[idx].querySelector('.gallery-overlay span');
    return {
      src:     img ? img.src : '',
      alt:     img ? img.alt : '',
      caption: span ? span.textContent : ''
    };
  };

  const open = idx => {
    currentIdx = (idx + items.length) % items.length;
    const { src, alt, caption } = getImageData(currentIdx);
    lbImg.src = src;
    lbImg.alt = alt;
    lbCaption.textContent = caption;
    lb.classList.add('lb-open');
    document.body.style.overflow = 'hidden';
    lb.querySelector('.lb-close').focus();
  };

  const close = () => {
    lb.classList.remove('lb-open');
    document.body.style.overflow = '';
  };

  const navigate = dir => {
    currentIdx = (currentIdx + dir + items.length) % items.length;
    const { src, alt, caption } = getImageData(currentIdx);
    lbImg.style.opacity = '0';
    setTimeout(() => {
      lbImg.src = src;
      lbImg.alt = alt;
      lbCaption.textContent = caption;
      lbImg.style.opacity = '1';
    }, 150);
  };
  lbImg.style.transition = 'opacity .15s ease';

  items.forEach((item, idx) => on(item, 'click', () => open(idx)));
  on(lb.querySelector('.lb-close'), 'click', close);
  on(lb.querySelector('.lb-backdrop'), 'click', close);
  on(lb.querySelector('.lb-prev'), 'click', () => navigate(-1));
  on(lb.querySelector('.lb-next'), 'click', () => navigate(1));
  on(document, 'keydown', e => {
    if (!lb.classList.contains('lb-open')) return;
    if (e.key === 'Escape')      close();
    if (e.key === 'ArrowLeft')   navigate(-1);
    if (e.key === 'ArrowRight')  navigate(1);
  });

  /* Touch / swipe */
  let touchStartX = 0;
  on(lb, 'touchstart', e => { touchStartX = e.changedTouches[0].clientX; }, { passive: true });
  on(lb, 'touchend',   e => {
    const dx = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(dx) > 50) navigate(dx > 0 ? -1 : 1);
  });
}

/* ══════════════════════════════════════════════════════════════
   8. IMAGE FALLBACK / SHIMMER
══════════════════════════════════════════════════════════════ */
function initImageFallback() {
  $$('img').forEach(img => {
    /* Add shimmer class while loading */
    if (!img.complete) {
      img.classList.add('loading');
      on(img, 'load',  () => img.classList.remove('loading'));
      on(img, 'error', () => {
        img.classList.remove('loading');
        img.classList.add('img-error');
        /* Replace with a nice gradient placeholder */
        img.style.background = 'linear-gradient(135deg, #f5e6d3, #e8b89a)';
        img.alt = img.alt || 'Namaste Café';
      });
    }
  });

  /* Inject shimmer styles */
  const style = document.createElement('style');
  style.textContent = `
    img.loading {
      background: linear-gradient(90deg, #f5e6d3 25%, #ffe4cc 50%, #f5e6d3 75%);
      background-size: 200% 100%;
      animation: shimmer 1.5s infinite;
    }
    @keyframes shimmer {
      0%   { background-position: -200% 0; }
      100% { background-position:  200% 0; }
    }
    .nav-link.active {
      color: var(--clr-primary) !important;
      background: rgba(196,98,45,.08) !important;
    }
    .navbar:not(.scrolled) .nav-link.active {
      color: white !important;
      background: rgba(255,255,255,.18) !important;
    }
  `;
  document.head.appendChild(style);
}

/* ══════════════════════════════════════════════════════════════
   9. PERFORMANCE: Defer non-critical third-party scripts
══════════════════════════════════════════════════════════════ */
// Lazy-load Google Maps iframe only when the contact section is visible
const mapWrapper = document.querySelector('.map-wrapper');
if (mapWrapper) {
  const mapIO = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting) {
      const iframe = mapWrapper.querySelector('iframe[data-src]');
      if (iframe) {
        iframe.src = iframe.dataset.src;
        delete iframe.dataset.src;
      }
      mapIO.disconnect();
    }
  }, { threshold: 0.1 });
  mapIO.observe(mapWrapper);
}
