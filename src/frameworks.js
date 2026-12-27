// 框架雷达：214 个框架与生态的可搜索索引

import {
  FRAMEWORKS,
  FRAMEWORK_COUNT,
  FRAMEWORK_CATS,
  FRAMEWORK_LANGS,
  FRAMEWORK_STATUS,
  CAT_LABEL,
  CLUSTERS,
} from './data/index.js';
import { $, escapeHtml, debounce } from './ui.js';

const PAGE_SIZE = 18;
const getPageSize = () => (window.innerWidth <= 720 ? 9 : PAGE_SIZE);

// 默认顺序：先展示每门语言最常用的框架，再按语言轮换，避免首页被单一语言占满
const LANG_PRIORITY = [
  'javascript', 'python', 'java', 'typescript', 'csharp', 'go', 'rust', 'c', 'cpp',
  'php', 'ruby', 'kotlin', 'swift', 'dart', 'elixir', 'scala', 'sql', 'julia', 'r',
  'lua', 'perl', 'haskell', 'clojure', 'erlang', 'zig', 'gleam', 'mojo', 'solidity',
  'pascal', 'objective-c', 'smalltalk',
];
const LANG_RANK = new Map(LANG_PRIORITY.map((id, i) => [id, i]));
const ORDERED_FRAMEWORKS = (() => {
  const counters = {};
  const withPos = FRAMEWORKS.map((fw) => {
    const pos = counters[fw.langId] || 0;
    counters[fw.langId] = pos + 1;
    return { fw, pos };
  });
  withPos.sort(
    (a, b) =>
      a.pos - b.pos ||
      (LANG_RANK.get(a.fw.langId) ?? 99) - (LANG_RANK.get(b.fw.langId) ?? 99),
  );
  return withPos.map((item) => item.fw);
})();

export function initFrameworks({ onOpenLanguage }) {
  const grid = $('#fwGrid');
  const empty = $('#fwEmpty');
  const countEl = $('#fwCount');
  const moreBtn = $('#fwMore');
  const moreWrap = moreBtn?.closest('.fw-more-wrap');
  const moreCount = $('#fwMoreCount');
  const catsEl = $('#fwCats');
  const langSelect = $('#fwLang');
  const searchInput = $('#fwSearch');
  const resetBtn = $('#fwReset');
  const emptyReset = $('#fwEmptyReset');
  if (!grid || !catsEl) return;

  const state = {
    query: '',
    cat: 'all',
    lang: 'all',
    visible: getPageSize(),
  };

  /* ---- Build controls ---- */

  const catCounts = { all: FRAMEWORKS.length };
  FRAMEWORK_CATS.forEach((cat) => {
    if (cat.id !== 'all') catCounts[cat.id] = FRAMEWORKS.filter((fw) => fw.cat === cat.id).length;
  });

  catsEl.innerHTML = FRAMEWORK_CATS.map(
    (cat) => `<button class="fw-chip${cat.id === 'all' ? ' is-active' : ''}" type="button"
      data-cat="${cat.id}" aria-pressed="${cat.id === 'all'}">${cat.label}<span>${catCounts[cat.id] ?? 0}</span></button>`,
  ).join('');

  if (langSelect) {
    const sorted = [...FRAMEWORK_LANGS].sort((a, b) => a.name.localeCompare(b.name, 'en'));
    langSelect.innerHTML =
      `<option value="all">全部语言 · ${FRAMEWORK_LANGS.length}</option>` +
      sorted.map((lang) => `<option value="${lang.id}">${escapeHtml(lang.name)}</option>`).join('');
  }

  /* ---- Filtering ---- */

  function getFiltered() {
    const tokens = state.query.toLowerCase().split(/\s+/).filter(Boolean);
    return ORDERED_FRAMEWORKS.filter((fw) => {
      if (state.cat !== 'all' && fw.cat !== state.cat) return false;
      if (state.lang !== 'all' && fw.langId !== state.lang) return false;
      if (!tokens.length) return true;
      const hay = `${fw.name} ${fw.desc} ${fw.langName} ${fw.langYear} ${CAT_LABEL[fw.cat] || ''}`.toLowerCase();
      return tokens.every((token) => hay.includes(token));
    });
  }

  function cardHtml(fw, i) {
    const cluster = CLUSTERS[fw.cluster];
    const status = FRAMEWORK_STATUS[fw.status] || FRAMEWORK_STATUS.active;
    return `
      <button class="fw-card" type="button" data-lang="${fw.langId}"
        style="--c:${cluster.color};--i:${i % 9}"
        aria-label="框架 ${escapeHtml(fw.name)}，状态${status.label}，属于 ${escapeHtml(fw.langName)}，打开语言档案">
        <span class="fw-top">
          <span class="fw-lang"><i></i>${escapeHtml(fw.langName)}</span>
          <span class="fw-badges">
            <span class="fw-status is-${status.tone}">${status.label}</span>
            <span class="fw-cat-label">${CAT_LABEL[fw.cat] || fw.cat}</span>
          </span>
        </span>
        <span class="fw-name">${escapeHtml(fw.name)}</span>
        <span class="fw-desc">${escapeHtml(fw.desc)}</span>
        <span class="fw-foot">
          <span>${fw.langYear} · ${(fw.links || []).length} 条官方引用</span>
          <span>档案与来源 ↗</span>
        </span>
      </button>`;
  }

  function render() {
    const filtered = getFiltered();
    const shown = filtered.slice(0, state.visible);
    const isFiltered = state.query.trim() !== '' || state.cat !== 'all' || state.lang !== 'all';

    if (countEl) {
      countEl.textContent = isFiltered
        ? `匹配 ${filtered.length} / ${FRAMEWORK_COUNT} 个`
        : `全部 ${FRAMEWORK_COUNT} 个框架与生态`;
    }
    if (resetBtn) resetBtn.hidden = !isFiltered;

    if (!filtered.length) {
      grid.innerHTML = '';
      grid.hidden = true;
      if (empty) empty.hidden = false;
      if (moreWrap) moreWrap.hidden = true;
      return;
    }

    grid.hidden = false;
    if (empty) empty.hidden = true;
    grid.innerHTML = shown.map((fw, i) => cardHtml(fw, i)).join('');

    const remaining = filtered.length - shown.length;
    if (moreWrap) moreWrap.hidden = remaining <= 0;
    if (moreCount) moreCount.textContent = remaining > 0 ? `（还有 ${remaining} 个）` : '';
  }

  function reset() {
    state.query = '';
    state.cat = 'all';
    state.lang = 'all';
    state.visible = getPageSize();
    if (searchInput) searchInput.value = '';
    if (langSelect) langSelect.value = 'all';
    catsEl.querySelectorAll('.fw-chip').forEach((btn) => {
      const active = btn.dataset.cat === 'all';
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
    render();
  }

  /* ---- Events ---- */

  catsEl.addEventListener('click', (event) => {
    const btn = event.target.closest('.fw-chip');
    if (!btn) return;
    state.cat = btn.dataset.cat;
    state.visible = getPageSize();
    catsEl.querySelectorAll('.fw-chip').forEach((chip) => {
      const active = chip === btn;
      chip.classList.toggle('is-active', active);
      chip.setAttribute('aria-pressed', String(active));
    });
    render();
  });

  langSelect?.addEventListener('change', () => {
    state.lang = langSelect.value;
    state.visible = getPageSize();
    render();
  });

  const onSearch = debounce(() => {
    state.query = searchInput.value.trim();
    state.visible = getPageSize();
    render();
  }, 110);

  searchInput?.addEventListener('input', onSearch);
  searchInput?.addEventListener('search', onSearch);
  searchInput?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && searchInput.value) {
      searchInput.value = '';
      state.query = '';
      state.visible = getPageSize();
      render();
    }
  });

  resetBtn?.addEventListener('click', reset);
  emptyReset?.addEventListener('click', reset);

  moreBtn?.addEventListener('click', () => {
    state.visible += getPageSize();
    render();
  });

  grid.addEventListener('click', (event) => {
    const card = event.target.closest('.fw-card');
    if (card) onOpenLanguage?.(card.dataset.lang);
  });

  render();
}
