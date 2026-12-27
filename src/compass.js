// 语言罗盘：两个问题的轻量推荐

import { LANGUAGES, LANG_MAP, GOALS, STYLES, CLUSTERS } from './data/index.js';
import { $, escapeHtml, ICONS } from './ui.js';

const CHAIN_NOTES = {
  solidity: 'EVM 智能合约的通用语言，Foundry / Hardhat 是主流工具链',
  typescript: 'DApp 前端与 ethers.js / viem 工具链的默认语言',
  rust: 'Solana、Substrate 等链与高性能链下基础设施常用 Rust',
  javascript: 'DApp 前端、钱包与脚本生态的基础语言',
  python: '合约测试、链上数据分析与自动化脚本的常客',
  go: '链上节点、CLI 与云原生基础设施的实用选择',
};

const GOAL_PREFIX = {
  web: 'Web 交付常用',
  backend: '后端与云原生常配',
  mobile: '客户端开发常用',
  data: '数据 / AI 生态常用',
  systems: '底层与系统生态常用',
  chain: '链上开发常用',
};

const GOAL_CATS = {
  web: ['web', 'backend'],
  backend: ['backend', 'data'],
  mobile: ['mobile'],
  data: ['data'],
  systems: ['systems', 'tools'],
  chain: ['chain'],
};

const ADJACENT = {
  chain: ['typescript', 'javascript', 'rust', 'python', 'go'],
  web: ['typescript', 'javascript', 'python'],
  backend: ['typescript', 'go', 'java'],
  mobile: ['typescript', 'swift', 'kotlin'],
  data: ['python', 'sql', 'typescript'],
  systems: ['c', 'cpp', 'rust'],
};

export function initCompass({ onOpenLanguage }) {
  const goalGrid = $('#goalGrid');
  const styleGrid = $('#styleGrid');
  const result = $('#compassResult');
  if (!goalGrid || !styleGrid || !result) return;

  const state = {
    goal: 'web',
    styles: new Set(),
  };

  /* ---- Render controls ---- */

  function paintGoals() {
    goalGrid.querySelectorAll('.goal-option').forEach((btn) => {
      const active = btn.dataset.goal === state.goal;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
      btn.tabIndex = active ? 0 : -1;
    });
  }

  function paintStyles() {
    styleGrid.querySelectorAll('.style-option').forEach((btn) => {
      const active = state.styles.has(btn.dataset.style);
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', String(active));
    });
  }

  goalGrid.innerHTML = GOALS.map(
    (goal) => `
      <button class="goal-option" type="button" role="radio" aria-checked="false" tabindex="-1"
        data-goal="${goal.id}">
        <span class="goal-icon" aria-hidden="true">${ICONS[goal.icon] || ''}</span>
        <span class="goal-text">
          <strong>${goal.label}</strong>
          <small>${goal.desc}</small>
        </span>
      </button>`,
  ).join('');

  styleGrid.innerHTML = STYLES.map(
    (style) => `
      <button class="style-option" type="button" role="checkbox" aria-checked="false"
        data-style="${style.id}">
        <strong>${style.label}</strong>
        <span class="desc">${style.desc}</span>
      </button>`,
  ).join('');

  /* ---- Recommendation engine ---- */

  function buildReason(lang, goal, matchedStyles) {
    let base;
    if (goal === 'chain' && CHAIN_NOTES[lang.id]) {
      base = CHAIN_NOTES[lang.id];
    } else {
      const relevantCats = GOAL_CATS[goal] || [];
      let fws = lang.frameworks.filter((fw) => relevantCats.includes(fw.cat));
      if (fws.length < 2) {
        const rest = lang.frameworks.filter((fw) => !fws.includes(fw));
        fws = [...fws, ...rest].slice(0, Math.max(2, fws.length));
      }
      fws = fws.slice(0, 3);
      const names = fws.map((fw) => fw.name).join(' / ');
      base = `${GOAL_PREFIX[goal] || '常用'} ${names}`;
    }
    if (matchedStyles.length) {
      const labels = matchedStyles.map((id) => STYLES.find((s) => s.id === id)?.label || id);
      base += `；契合「${labels.join(' + ')}」气质`;
    }
    return `${base}。`;
  }

  function recommend() {
    const goal = state.goal;
    const chosenStyles = [...state.styles];
    const adjacent = new Set(ADJACENT[goal] || []);

    const scored = LANGUAGES.map((lang) => {
      let score = 0;
      const gi = lang.goalFit.indexOf(goal);
      if (gi === 0) score += 6;
      else if (gi > 0) score += 4;
      else if (adjacent.has(lang.id)) score += 2.2;

      const matchedStyles = chosenStyles.filter((styleId) => lang.styles.includes(styleId));
      score += matchedStyles.length * 2;
      score += lang.map.r / 45; // 轻微偏向生态体量

      return { lang, score, matchedStyles };
    })
      .filter((item) => item.score > 0)
      .sort(
        (a, b) =>
          b.score - a.score ||
          b.lang.map.r - a.lang.map.r ||
          a.lang.year - b.lang.year,
      );

    return scored.slice(0, 3);
  }

  function renderResult() {
    const goal = GOALS.find((g) => g.id === state.goal) || GOALS[0];
    const picks = recommend();
    const chosenStyles = [...state.styles];
    const styleLabels = chosenStyles
      .map((id) => STYLES.find((s) => s.id === id)?.label)
      .filter(Boolean);

    const sub = styleLabels.length
      ? `目标：<b>${goal.label}</b> · 气质：<b>${styleLabels.join(' + ')}</b>。已按匹配度为你排序。`
      : `目标：<b>${goal.label}</b> · 尚未选择气质——先看基础推荐，再选气质可进一步微调。`;

    result.innerHTML = `
      <div class="cr-head">
        <span class="cr-kicker"><i></i>YOUR COMPASS / 推荐结果</span>
        <button class="cr-reset" type="button" id="compassReset" aria-label="重置语言罗盘">重置 ↺</button>
      </div>
      <h3 class="cr-title">你的路线：<em>${goal.label}</em></h3>
      <p class="cr-sub">${sub}</p>
      <div class="cr-list">
        ${picks
          .map(({ lang, matchedStyles }, i) => {
            const cluster = CLUSTERS[lang.cluster];
            const reason = buildReason(lang, goal.id, matchedStyles);
            return `
              <button class="cr-item" type="button" data-lang="${lang.id}"
                style="--c:${cluster.color};--i:${i}" aria-label="推荐 ${i + 1}：${escapeHtml(lang.name)}，打开档案">
                <span class="cr-rank">0${i + 1}</span>
                <span class="cr-info">
                  <strong>${escapeHtml(lang.name)}<span class="year">${lang.year} · ${cluster.name}</span></strong>
                  <p>${escapeHtml(reason)}</p>
                </span>
                <span class="cr-arrow" aria-hidden="true">↗</span>
              </button>`;
          })
          .join('')}
      </div>
      <p class="cr-foot">排序是“目标 × 气质 × 生态体量”的轻量启发式，不是绝对结论。点击任意结果打开语言档案，查看它的框架与架构落点。</p>`;
  }

  /* ---- Events ---- */

  goalGrid.addEventListener('click', (event) => {
    const btn = event.target.closest('.goal-option');
    if (!btn) return;
    state.goal = btn.dataset.goal;
    paintGoals();
    renderResult();
  });

  goalGrid.addEventListener('keydown', (event) => {
    const btn = event.target.closest('.goal-option');
    if (!btn) return;
    const buttons = Array.from(goalGrid.querySelectorAll('.goal-option'));
    const index = buttons.indexOf(btn);
    let next = index;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (index + 1) % buttons.length;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (index - 1 + buttons.length) % buttons.length;
    else return;
    event.preventDefault();
    const target = buttons[next];
    state.goal = target.dataset.goal;
    paintGoals();
    renderResult();
    target.focus();
  });

  styleGrid.addEventListener('click', (event) => {
    const btn = event.target.closest('.style-option');
    if (!btn) return;
    const styleId = btn.dataset.style;
    if (state.styles.has(styleId)) state.styles.delete(styleId);
    else state.styles.add(styleId);
    paintStyles();
    renderResult();
  });

  result.addEventListener('click', (event) => {
    const resetBtn = event.target.closest('#compassReset');
    if (resetBtn) {
      state.goal = 'web';
      state.styles.clear();
      paintGoals();
      paintStyles();
      renderResult();
      return;
    }
    const item = event.target.closest('.cr-item');
    if (item) {
      const lang = LANG_MAP[item.dataset.lang];
      if (lang) onOpenLanguage?.(lang.id);
    }
  });

  paintGoals();
  paintStyles();
  renderResult();
}
