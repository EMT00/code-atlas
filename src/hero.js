// Hero：Hello World 穿越终端 + 数据滚动动画

import { LANGUAGES, LANG_MAP, CLUSTERS } from './data/index.js';
import { highlightLines } from './highlight.js';
import { $, $$, hexToRgba, prefersReducedMotion } from './ui.js';

const HERO_IDS = ['c', 'cpp', 'java', 'javascript', 'go', 'rust', 'typescript', 'mojo'];

const EXT = {
  c: 'c',
  cpp: 'cpp',
  java: 'java',
  javascript: 'js',
  go: 'go',
  rust: 'rs',
  typescript: 'ts',
  mojo: 'mojo',
};

export function initHero() {
  const win = $('#codeWindow');
  const tabsEl = $('#heroTabs');
  const codeEl = $('#heroCode');
  const progress = $('#heroProgress');
  if (!win || !tabsEl || !codeEl || !progress) return;

  const els = {
    year: $('#heroYear'),
    lang: $('#heroLang'),
    tagline: $('#heroTagline'),
    ext: $('#heroExt'),
    step: $('#heroStep'),
  };

  const items = HERO_IDS.map((id) => LANG_MAP[id]).filter(Boolean);
  if (!items.length) return;

  tabsEl.innerHTML = items
    .map(
      (lang, i) => `
        <button class="cw-tab" type="button" role="tab" id="heroTab-${lang.id}"
          aria-controls="heroCode" aria-selected="false" tabindex="-1"
          data-index="${i}" style="--tab-color:${CLUSTERS[lang.cluster].color}">
          <span>${lang.name}</span>
          <small>${lang.year}</small>
        </button>`,
    )
    .join('');
  const tabs = $$('.cw-tab', tabsEl);

  let index = 0;
  let hoverPaused = false;
  let focusPaused = false;
  let reduced = prefersReducedMotion();

  function syncPaused() {
    win.classList.toggle('is-paused', hoverPaused || focusPaused);
  }

  function render(nextIndex) {
    index = (nextIndex + items.length) % items.length;
    const lang = items[index];
    const cluster = CLUSTERS[lang.cluster];

    els.year.textContent = lang.year;
    els.year.style.color = cluster.color;
    els.year.style.borderColor = hexToRgba(cluster.color, 0.45);
    els.year.style.background = cluster.soft;
    els.lang.textContent = lang.name;
    els.tagline.textContent = lang.tagline;
    els.ext.textContent = EXT[lang.id] || lang.id;
    els.step.textContent = `${String(index + 1).padStart(2, '0')} / ${String(items.length).padStart(2, '0')}`;
    codeEl.innerHTML = highlightLines(lang.code, lang.id);
    codeEl.scrollTop = 0;
    codeEl.setAttribute('aria-label', `${lang.name} 的 Hello World 代码`);

    tabs.forEach((tab, i) => {
      const active = i === index;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    // 移动端：让当前语言标签始终出现在横向标签条内（只滚标签条，不滚页面）
    const activeTab = tabs[index];
    if (activeTab && tabsEl.scrollWidth > tabsEl.clientWidth + 4) {
      const stripRect = tabsEl.getBoundingClientRect();
      const tabRect = activeTab.getBoundingClientRect();
      if (tabRect.left < stripRect.left - 1 || tabRect.right > stripRect.right + 1) {
        const target =
          tabsEl.scrollLeft +
          (tabRect.left - stripRect.left) -
          (tabsEl.clientWidth - tabRect.width) / 2;
        tabsEl.scrollTo({ left: Math.max(0, target), behavior: reduced ? 'auto' : 'smooth' });
      }
    }

    // 重新启动进度条动画
    progress.style.animation = 'none';
    void progress.offsetWidth;
    progress.style.animation = '';
    progress.style.animationPlayState = '';
  }

  tabsEl.addEventListener('click', (event) => {
    const btn = event.target.closest('.cw-tab');
    if (!btn) return;
    render(Number(btn.dataset.index));
    // 鼠标点击后释放焦点，避免 “focusin → 自动播放永久暂停”
    if (event.detail > 0) btn.blur();
  });

  tabsEl.addEventListener('keydown', (event) => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    let next = index;
    if (event.key === 'ArrowLeft') next = index - 1;
    if (event.key === 'ArrowRight') next = index + 1;
    if (event.key === 'Home') next = 0;
    if (event.key === 'End') next = items.length - 1;
    render(next);
    tabs[index].focus();
  });

  progress.addEventListener('animationend', (event) => {
    if (event.animationName !== 'heroTimer') return;
    if (reduced || hoverPaused || focusPaused) return;
    render(index + 1);
  });

  win.addEventListener('mouseenter', () => {
    hoverPaused = true;
    syncPaused();
  });
  win.addEventListener('mouseleave', () => {
    hoverPaused = false;
    syncPaused();
  });
  win.addEventListener('focusin', () => {
    focusPaused = true;
    syncPaused();
  });
  win.addEventListener('focusout', (event) => {
    if (!win.contains(event.relatedTarget)) {
      focusPaused = false;
      syncPaused();
    }
  });

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (motionQuery.addEventListener) {
    motionQuery.addEventListener('change', (event) => {
      reduced = event.matches;
      // 用户关闭“减少动态效果”后，重启当前页的进度条与自动轮播
      if (!reduced) render(index);
    });
  }

  render(0);
  initTicker();
  animateStats();
}

function initTicker() {
  const track = $('#heroTicker');
  if (!track) return;
  const group = LANGUAGES.map(
    (lang) => `<span>${lang.name} · ${lang.year}<i></i></span>`,
  ).join('');
  track.innerHTML = group + group;
}

function animateStats() {
  const nums = $$('.stat-num');
  if (!nums.length) return;

  const setFinal = () => nums.forEach((el) => (el.textContent = el.dataset.count || '0'));

  if (prefersReducedMotion()) {
    setFinal();
    return;
  }

  const start = performance.now();
  const duration = 1500;
  const delay = 260;

  function frame(now) {
    const elapsed = now - start - delay;
    nums.forEach((el) => {
      const target = Number(el.dataset.count || 0);
      if (elapsed <= 0) {
        el.textContent = '0';
        return;
      }
      const t = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      el.textContent = String(Math.round(target * eased));
    });
    if (elapsed < duration) requestAnimationFrame(frame);
    else setFinal();
  }

  requestAnimationFrame(frame);
}
