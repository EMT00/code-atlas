// 源流 · CODE ATLAS — 应用入口

import { LANG_MAP } from './data/index.js';
import { $, $$, clamp, prefersReducedMotion } from './ui.js';
import { initTheme } from './theme.js';
import { initHero } from './hero.js';
import { initMap } from './map.js';
import { initTimeline } from './timeline.js';
import { initFrameworks } from './frameworks.js';
import { initPackages } from './packages.js';
import { initArchitectures } from './architectures.js';
import { initCompass } from './compass.js';
import { initDrawer } from './drawer.js';
import { initSearch } from './search.js';

document.documentElement.classList.add('js-ready');

function setLanguageHash(id) {
  try {
    window.history.replaceState(null, '', `#lang-${id}`);
  } catch {
    /* 某些嵌入环境禁止修改地址栏，忽略即可 */
  }
}

function clearLanguageHash() {
  if (window.location.hash.startsWith('#lang-')) {
    try {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    } catch {
      /* noop */
    }
  }
}

function initApp() {
  initTheme();
  initHero();

  const drawer = initDrawer({
    onChange: setLanguageHash,
    onClose: clearLanguageHash,
  });

  const mapApi = initMap({
    onOpenLanguage: (id) => drawer.open(id),
  });

  const openLanguageFromSection = (id) => {
    if (!LANG_MAP[id]) return;
    mapApi?.select(id);
    drawer.open(id);
  };

  initTimeline({ onOpenLanguage: openLanguageFromSection });
  initFrameworks({ onOpenLanguage: openLanguageFromSection });
  initPackages({ onOpenLanguage: openLanguageFromSection });
  initArchitectures({ onOpenLanguage: openLanguageFromSection });
  initCompass({ onOpenLanguage: openLanguageFromSection });

  const search = initSearch({
    onSelect: (id) => {
      mapApi?.focus(id);
      drawer.open(id);
    },
  });

  initHeader();
  initReveal();
  initShortcuts(search);

  // 深链：#lang-rust 直接打开对应档案
  const match = window.location.hash.match(/^#lang-([a-z0-9-]+)$/i);
  if (match) {
    const id = match[1].toLowerCase();
    if (LANG_MAP[id]) {
      mapApi?.select(id);
      drawer.open(id);
    }
  }
}

/* ============================================================
   Header / mobile menu / scrollspy / progress
   ============================================================ */

function initHeader() {
  const header = $('#siteHeader');
  const menuToggle = $('#menuToggle');
  const mobileMenu = $('#mobileMenu');
  const navLinks = $$('.main-nav a');
  const progress = $('#scrollProgress');
  const sectionIds = ['map', 'timeline', 'frameworks', 'packages', 'architectures', 'compass'];

  function setMenu(open) {
    if (!menuToggle || !mobileMenu) return;
    mobileMenu.hidden = !open;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
  }

  menuToggle?.addEventListener('click', () => {
    setMenu(mobileMenu?.hidden ?? true);
  });

  mobileMenu?.addEventListener('click', (event) => {
    if (event.target.closest('a')) setMenu(false);
  });

  document.addEventListener('click', (event) => {
    if (!mobileMenu || mobileMenu.hidden) return;
    if (!event.target.closest('.site-header')) setMenu(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu && !mobileMenu.hidden) setMenu(false);
  });

  let ticking = false;

  function updateScrollUI() {
    ticking = false;
    const y = window.scrollY || window.document.documentElement.scrollTop || 0;
    header?.classList.toggle('is-scrolled', y > 24);

    if (progress) {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = max > 0 ? clamp(y / max, 0, 1) : 0;
      progress.style.transform = `scaleX(${ratio})`;
    }

    let current = '';
    const marker = window.innerHeight * 0.36;
    sectionIds.forEach((id) => {
      const section = document.getElementById(id);
      if (!section) return;
      if (section.getBoundingClientRect().top <= marker) current = id;
    });
    // 若已经滚到页面很底部，则高亮最后一个章节
    if (window.innerHeight + y >= document.documentElement.scrollHeight - 4) {
      current = sectionIds[sectionIds.length - 1];
    }

    navLinks.forEach((link) => {
      const active = link.dataset.nav === current;
      link.classList.toggle('is-active', active);
      if (active) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  }

  function requestTick() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(updateScrollUI);
  }

  window.addEventListener('scroll', requestTick, { passive: true });
  window.addEventListener('resize', requestTick);
  updateScrollUI();
}

/* ============================================================
   Reveal on scroll
   ============================================================ */

function initReveal() {
  const elements = $$('.reveal');
  if (!elements.length) return;
  if (!('IntersectionObserver' in window) || prefersReducedMotion()) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -6% 0px' },
  );
  elements.forEach((el) => observer.observe(el));
}

/* ============================================================
   Keyboard shortcuts
   ============================================================ */

function initShortcuts(search) {
  document.addEventListener('keydown', (event) => {
    if (event.defaultPrevented) return;
    const target = event.target;
    const editable =
      target instanceof Element && target.closest('input, textarea, select, [contenteditable="true"]');
    const mod = event.metaKey || event.ctrlKey;
    const isSlash = event.key === '/' && !mod && !event.altKey && !editable;
    const isCmdK = mod && !event.altKey && event.key.toLowerCase() === 'k';
    if (!isSlash && !isCmdK) return;

    if (document.getElementById('langDrawer')?.classList.contains('is-open')) return;
    if (document.getElementById('commandBackdrop')?.hidden === false) return;

    event.preventDefault();
    search.open();
  });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initApp, { once: true });
} else {
  initApp();
}
