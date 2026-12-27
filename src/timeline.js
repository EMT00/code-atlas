// 编年史：六个时代 + 语言卡片

import { ERAS, ERA_MAP, LANGUAGES_BY_ERA, CLUSTERS } from './data/index.js';
import { $, escapeHtml } from './ui.js';

export function initTimeline({ onOpenLanguage }) {
  const rail = $('#eraRail');
  const panelWrap = $('#eraPanel');
  if (!rail || !panelWrap) return;

  let current = ERAS[0].id;

  rail.setAttribute('role', 'tablist');
  rail.innerHTML =
    ERAS.map(
      (era) => `
      <button class="era-tab" type="button" role="tab" id="eraTab-${era.id}"
        aria-controls="eraPanel" aria-selected="false" tabindex="-1" data-era="${era.id}">
        <span class="no">${era.index}</span>
        <span>
          <span class="name">${era.title}</span>
          <span class="range">${era.range} · ${era.en}</span>
        </span>
      </button>`,
    ).join('') +
    `<div class="era-rail-note" aria-hidden="true">6 ERAS<br />${ERAS.reduce(
      (sum, era) => sum + (LANGUAGES_BY_ERA[era.id]?.length || 0),
      0,
    )} LANGUAGES<br />1972 → NOW</div>`;

  const tabs = Array.from(rail.querySelectorAll('.era-tab'));

  function cardHtml(lang, index) {
    const cluster = CLUSTERS[lang.cluster];
    const yearLabel = `${lang.year}${lang.yearNote ? `<small>${escapeHtml(lang.yearNote)}</small>` : ''}`;
    return `
      <button class="lang-card" type="button" data-lang="${lang.id}"
        style="--c:${cluster.color};--i:${index}" aria-label="打开 ${escapeHtml(lang.name)} 的语言档案">
        <span class="lc-top">
          <span class="lc-year">${yearLabel}</span>
          <span class="lc-cluster">${cluster.name}</span>
        </span>
        <span class="lc-name">${escapeHtml(lang.name)}<i>↗</i></span>
        <span class="lc-tag">${escapeHtml(lang.tagline)}</span>
        <span class="lc-foot">
          <span>${lang.frameworks.length} 个框架 · ${lang.archs.length} 种架构</span>
          <span>查看档案</span>
        </span>
      </button>`;
  }

  function renderEra(eraId, { focusTab = false, scrollTab = false } = {}) {
    const era = ERA_MAP[eraId];
    if (!era) return;
    current = eraId;

    tabs.forEach((tab) => {
      const active = tab.dataset.era === eraId;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && scrollTab && rail.scrollWidth > rail.clientWidth + 4) {
        // 移动端横向年代条：只滚动导轨本身，避免带动整页滚动
        const railRect = rail.getBoundingClientRect();
        const tabRect = tab.getBoundingClientRect();
        const targetLeft =
          rail.scrollLeft +
          (tabRect.left - railRect.left) -
          (rail.clientWidth - tabRect.width) / 2;
        rail.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    });

    const langs = LANGUAGES_BY_ERA[eraId] || [];
    panelWrap.innerHTML = `
      <article class="era-panel" role="tabpanel" id="eraPanelInner" aria-labelledby="eraTab-${era.id}">
        <div class="era-top">
          <div>
            <span class="era-en">ERA ${era.index} · ${era.en} · ${era.range}</span>
            <h3 class="era-title">${era.title}</h3>
            <p class="era-subtitle">${era.subtitle}</p>
          </div>
          <span class="era-number" aria-hidden="true">${era.index}</span>
        </div>
        <p class="era-summary">${era.summary}</p>
        <div class="era-keywords">
          ${era.keywords.map((kw) => `<span class="kw">${escapeHtml(kw)}</span>`).join('')}
        </div>
        <p class="era-footnote">${era.footnote}</p>
        <div class="era-cards">
          ${langs.map((lang, i) => cardHtml(lang, i)).join('')}
        </div>
      </article>`;

    panelWrap.dataset.current = eraId;
    const inner = panelWrap.querySelector('.era-panel');
    if (focusTab) {
      // 键盘切换时保持焦点在 tab 上；panel 通过 aria-live 宣告更新
      void inner;
    }
  }

  rail.addEventListener('click', (event) => {
    const tab = event.target.closest('.era-tab');
    if (!tab) return;
    renderEra(tab.dataset.era, { scrollTab: false });
  });

  rail.addEventListener('keydown', (event) => {
    const tab = event.target.closest('.era-tab');
    if (!tab) return;
    const index = tabs.indexOf(tab);
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    const nextTab = tabs[next];
    renderEra(nextTab.dataset.era, { scrollTab: true });
    nextTab.focus();
  });

  panelWrap.addEventListener('click', (event) => {
    const card = event.target.closest('.lang-card');
    if (card) onOpenLanguage?.(card.dataset.lang);
  });

  renderEra(current);
}
