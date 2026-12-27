// 架构图谱：10 种主流架构模式 + 交互式流程图

import { ARCHITECTURES, ARCH_MAP, LANG_MAP, CLUSTERS } from './data/index.js';
import { $, escapeHtml } from './ui.js';

const STAGE_COLORS = ['#ff6a3d', '#ffd166', '#c9f25b', '#6aa9ff', '#b79cff'];

export function initArchitectures({ onOpenLanguage }) {
  const tabsEl = $('#archTabs');
  const panel = $('#archPanel');
  if (!tabsEl || !panel) return;

  tabsEl.setAttribute('role', 'tablist');
  tabsEl.setAttribute('aria-orientation', 'vertical');
  tabsEl.innerHTML = ARCHITECTURES.map(
    (arch, i) => `
      <button class="arch-tab${i === 0 ? ' is-active' : ''}" type="button" role="tab"
        id="archTab-${arch.id}" aria-controls="archPanelInner"
        aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-arch="${arch.id}">
        <span class="no">${arch.no}</span>
        <span>
          <span class="label">${arch.name}</span>
          <span class="en">${arch.en}</span>
        </span>
        <span class="arrow" aria-hidden="true">→</span>
      </button>`,
  ).join('');

  const tabs = Array.from(tabsEl.querySelectorAll('.arch-tab'));
  let current = ARCHITECTURES[0].id;

  function connectorHtml() {
    return `
      <div class="diagram-connector" aria-hidden="true">
        <svg viewBox="0 0 32 16">
          <line class="flow-line" x1="1" y1="8" x2="25" y2="8" />
          <path class="flow-head" d="M24 3.5 30 8l-6 4.5" />
        </svg>
      </div>`;
  }

  function stageHtml(stage, index, total) {
    return `
      <div class="diagram-stage" style="--stage-color:${STAGE_COLORS[index % STAGE_COLORS.length]}">
        <span class="ds-no">${String(index + 1).padStart(2, '0')}</span>
        <strong class="ds-title">${escapeHtml(stage.title)}</strong>
        <span class="ds-sub">${escapeHtml(stage.sub)}</span>
        <div class="ds-items">
          ${stage.items.map((item) => `<span class="ds-item">${escapeHtml(item)}</span>`).join('')}
        </div>
      </div>
      ${index < total - 1 ? connectorHtml() : ''}`;
  }

  function renderArch(id, { scrollTab = false } = {}) {
    const arch = ARCH_MAP[id];
    if (!arch) return;
    current = id;
    tabsEl.setAttribute('aria-orientation', window.innerWidth <= 1024 ? 'horizontal' : 'vertical');

    tabs.forEach((tab) => {
      const active = tab.dataset.arch === id;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
      if (active && scrollTab && tabsEl.scrollWidth > tabsEl.clientWidth + 4) {
        // 只滚动横向标签容器，绝不触发页面纵向滚动
        const railRect = tabsEl.getBoundingClientRect();
        const tabRect = tab.getBoundingClientRect();
        const targetLeft =
          tabsEl.scrollLeft +
          (tabRect.left - railRect.left) -
          (tabsEl.clientWidth - tabRect.width) / 2;
        tabsEl.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
      }
    });

    const langChips = arch.langs
      .map((langId) => {
        const lang = LANG_MAP[langId];
        if (!lang) return '';
        const cluster = CLUSTERS[lang.cluster];
        return `<button class="stack-chip is-lang" type="button" data-lang="${lang.id}"
          style="--dot:${cluster.color}" aria-label="打开 ${escapeHtml(lang.name)} 的语言档案">
          <i></i>${escapeHtml(lang.name)}</button>`;
      })
      .join('');

    const flowLabel = arch.stages.map((s) => s.title).join(' → ');

    panel.innerHTML = `
      <div class="arch-panel-inner" id="archPanelInner" role="tabpanel" aria-labelledby="archTab-${arch.id}">
      <div class="arch-head">
        <div>
          <span class="arch-no-label">PATTERN ${arch.no} / ${String(ARCHITECTURES.length).padStart(2, '0')}</span>
          <h3 class="arch-title">${arch.name}</h3>
          <p class="arch-en">${arch.en}</p>
        </div>
        <span class="arch-tag">${arch.tag}</span>
      </div>
      <p class="arch-summary">${arch.summary}</p>

      <div class="arch-diagram" role="img" aria-label="${arch.name}流程示意：${flowLabel}">
        <div class="diagram-top">
          <span>FLOW / ${arch.en}</span>
          <span>${arch.stages.length} STAGES</span>
        </div>
        <div class="diagram-flow">
          ${arch.stages.map((stage, i) => stageHtml(stage, i, arch.stages.length)).join('')}
        </div>
        <p class="diagram-hint">← 左右滑动查看完整流程 →</p>
      </div>

      <div class="arch-info-grid">
        <div class="arch-box pros">
          <h4>优势 / WHY IT WORKS</h4>
          <ul>${arch.pros.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>
        <div class="arch-box cons">
          <h4>代价 / TRADE-OFFS</h4>
          <ul>${arch.cons.map((item) => `<li>${item}</li>`).join('')}</ul>
        </div>
      </div>

      <div class="arch-fit">
        <div class="arch-block">
          <h4>适合场景 / WHEN TO USE</h4>
          <p>${arch.fit}</p>
        </div>
        <div class="arch-block">
          <h4>适配生态 / ECOSYSTEM</h4>
          <div class="stack-chips">
            ${arch.stack.map((name) => `<span class="stack-chip is-static">${escapeHtml(name)}</span>`).join('')}
          </div>
          <p class="arch-stack-note">语言落点</p>
          <div class="stack-chips">${langChips}</div>
        </div>
      </div>
      <div class="arch-refs">
        <span class="arch-refs-label">参考来源 / REFERENCES</span>
        <div class="arch-ref-links">
          ${(arch.sources || [])
            .map(
              (src) => `<a class="ref-link" href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(src.label)}<span aria-hidden="true">↗</span></a>`,
            )
            .join('')}
        </div>
      </div>
      </div>`;
  }

  tabsEl.addEventListener('click', (event) => {
    const tab = event.target.closest('.arch-tab');
    if (tab) renderArch(tab.dataset.arch, { scrollTab: true });
  });

  tabsEl.addEventListener('keydown', (event) => {
    const tab = event.target.closest('.arch-tab');
    if (!tab) return;
    const index = tabs.indexOf(tab);
    let next = index;
    const horizontal = window.innerWidth <= 1024;
    if (event.key === 'ArrowDown' || (horizontal && event.key === 'ArrowRight')) next = (index + 1) % tabs.length;
    else if (event.key === 'ArrowUp' || (horizontal && event.key === 'ArrowLeft')) next = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = tabs.length - 1;
    else return;
    event.preventDefault();
    const nextTab = tabs[next];
    renderArch(nextTab.dataset.arch, { scrollTab: true });
    nextTab.focus();
  });

  panel.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-lang]');
    if (btn) onOpenLanguage?.(btn.dataset.lang);
  });

  renderArch(current);
}
