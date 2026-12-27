// 全局搜索命令面板：支持语言名、年代、创作者与框架名

import { LANGUAGES, LANG_MAP, CLUSTERS, FILTERS, CAT_LABEL } from './data/index.js';
import { $, $$, escapeHtml, clamp, prefersReducedMotion } from './ui.js';

export function initSearch({ onSelect }) {
  const backdrop = $('#commandBackdrop');
  const input = $('#commandInput');
  const resultsEl = $('#commandResults');
  const quickBtn = $('#quickSearchBtn');
  const mobileBtn = $('#mobileSearchBtn');
  if (!backdrop || !input || !resultsEl) {
    return { open() {}, close() {}, isOpen: () => false };
  }

  let visible = false;
  let items = [];
  let selectedIndex = 0;
  let restoreFocus = null;

  const haystack = new Map(
    LANGUAGES.map((lang) => {
      const cluster = CLUSTERS[lang.cluster];
      const filterNames = lang.filters
        .map((f) => FILTERS.find((item) => item.id === f)?.label || '')
        .join(' ');
      const frameworkNames = lang.frameworks
        .map((fw) => `${fw.name} ${CAT_LABEL[fw.cat] || ''} ${fw.desc}`)
        .join(' ');
      const hay = [
        lang.name,
        lang.id,
        lang.creator,
        lang.tagline,
        lang.year,
        lang.era,
        lang.yearNote || '',
        cluster.name,
        cluster.en,
        filterNames,
        lang.useCases.join(' '),
        frameworkNames,
        lang.archs.map((a) => a.id).join(' '),
      ]
        .join(' ')
        .toLowerCase();
      return [lang.id, hay];
    }),
  );

  function compute(query) {
    const q = query.trim().toLowerCase();
    if (!q) return [...LANGUAGES].sort((a, b) => a.year - b.year || a.name.localeCompare(b.name));
    const tokens = q.split(/\s+/).filter(Boolean);
    return LANGUAGES.filter((lang) => {
      const hay = haystack.get(lang.id) || '';
      return tokens.every((token) => hay.includes(token));
    }).sort((a, b) => {
      const an = a.name.toLowerCase();
      const bn = b.name.toLowerCase();
      const score = (lang, name) => {
        if (name === q) return 0;
        if (name.startsWith(q)) return 1;
        if (name.includes(q)) return 2;
        if ((haystack.get(lang.id) || '').includes(` ${q}`)) return 3;
        return 4;
      };
      return score(a, an) - score(b, bn) || a.year - b.year;
    });
  }

  function itemHtml(lang, index) {
    const cluster = CLUSTERS[lang.cluster];
    const rawQuery = (input.value || '').trim().toLowerCase();
    const tokens = rawQuery.split(/\s+/).filter(Boolean);
    let note = `${lang.tagline} · ${cluster.name}`;
    if (tokens.length) {
      const fwHits = lang.frameworks.filter((fw) => {
        const s = `${fw.name} ${fw.desc} ${CAT_LABEL[fw.cat] || ''}`.toLowerCase();
        return tokens.some((token) => s.includes(token));
      });
      if (fwHits.length) {
        note = `框架命中：${fwHits.slice(0, 2).map((fw) => fw.name).join(' / ')} · ${lang.name} 生态`;
      } else if (tokens.some((token) => String(lang.year).includes(token))) {
        note = `${lang.year} 年 · ${cluster.name} · ${lang.tagline}`;
      }
    }
    return `
      <button class="command-item${index === selectedIndex ? ' is-selected' : ''}" type="button"
        role="option" id="commandItem-${lang.id}" data-id="${lang.id}" aria-selected="${index === selectedIndex}"
        style="--c:${cluster.color};--i:${Math.min(index, 8)}">
        <span class="ci-dot" aria-hidden="true"></span>
        <span class="ci-main">
          <strong>${escapeHtml(lang.name)}</strong>
          <small>${escapeHtml(note)}</small>
        </span>
        <span class="ci-meta"><em>${lang.year}</em><span>${lang.frameworks.length} 框架</span></span>
      </button>`;
  }

  function paintSelection({ scroll = false } = {}) {
    const nodes = $$('.command-item', resultsEl);
    nodes.forEach((node, i) => {
      const active = i === selectedIndex;
      node.classList.toggle('is-selected', active);
      node.setAttribute('aria-selected', String(active));
      if (active) {
        input.setAttribute('aria-activedescendant', node.id);
        if (scroll) node.scrollIntoView({ block: 'nearest' });
      }
    });
    if (!nodes.length) input.removeAttribute('aria-activedescendant');
  }

  function render(query) {
    items = compute(query);
    selectedIndex = 0;
    if (!items.length) {
      resultsEl.innerHTML = `
        <div class="ci-empty">
          <strong>没有找到「${escapeHtml(query.trim())}」</strong>
          试试语言名（Rust）、框架名（Spring / React）、年代（1995）或关键词（AI / 并发）。
        </div>`;
      input.removeAttribute('aria-activedescendant');
      return;
    }
    resultsEl.innerHTML = items.map((lang, i) => itemHtml(lang, i)).join('');
    paintSelection();
    resultsEl.scrollTop = 0;
  }

  function open(prefill = '') {
    if (visible) return;
    closeMobileMenu();
    visible = true;
    restoreFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    backdrop.hidden = false;
    document.body.classList.add('no-scroll');
    input.value = prefill;
    render(prefill);
    window.setTimeout(() => {
      input.focus({ preventScroll: true });
      input.select();
    }, 20);
  }

  function close() {
    if (!visible) return;
    visible = false;
    backdrop.hidden = true;
    const drawerOpen = document.getElementById('langDrawer')?.classList.contains('is-open');
    if (!drawerOpen) document.body.classList.remove('no-scroll');
    if (restoreFocus && document.contains(restoreFocus)) {
      restoreFocus.focus({ preventScroll: true });
    }
    restoreFocus = null;
  }

  function choose(index) {
    const lang = items[index];
    if (!lang) return;
    backdrop.hidden = true;
    visible = false;
    // 把焦点交还给触发按钮，再由抽屉记录“关闭后回到哪里”
    restoreFocus = null;
    const returnTarget = mobileBtn && window.innerWidth <= 980 ? mobileBtn : quickBtn;
    returnTarget?.focus({ preventScroll: true });
    onSelect?.(lang.id);
  }

  function move(delta) {
    if (!items.length) return;
    selectedIndex = clamp(selectedIndex + delta, 0, items.length - 1);
    paintSelection({ scroll: true });
  }

  function closeMobileMenu() {
    const menu = document.getElementById('mobileMenu');
    const toggle = document.getElementById('menuToggle');
    if (menu && !menu.hidden) {
      menu.hidden = true;
      toggle?.setAttribute('aria-expanded', 'false');
      toggle?.setAttribute('aria-label', '打开导航菜单');
    }
  }

  /* ---- Events ---- */

  quickBtn?.addEventListener('click', () => open());
  mobileBtn?.addEventListener('click', () => open());

  input.addEventListener('input', () => render(input.value));

  input.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      move(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      move(-1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      choose(selectedIndex);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      // 简单焦点圈定：Tab 不离开输入框
      event.preventDefault();
    }
  });

  resultsEl.addEventListener('click', (event) => {
    const btn = event.target.closest('.command-item');
    if (!btn) return;
    const index = items.findIndex((lang) => lang.id === btn.dataset.id);
    if (index >= 0) choose(index);
  });

  resultsEl.addEventListener('mousemove', (event) => {
    const btn = event.target.closest('.command-item');
    if (!btn) return;
    const index = items.findIndex((lang) => lang.id === btn.dataset.id);
    if (index >= 0 && index !== selectedIndex) {
      selectedIndex = index;
      paintSelection();
    }
  });

  backdrop.addEventListener('mousedown', (event) => {
    if (event.target === backdrop) close();
  });

  return {
    open,
    close,
    isOpen: () => visible,
  };
}
