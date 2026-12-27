// 语言星图：SVG 关系图 + 筛选 + 平移缩放 + 侧栏联动

import {
  LANGUAGES,
  LANG_MAP,
  CLUSTERS,
  FILTERS,
  MAP_LABELS,
  EDGES,
  NEIGHBORS,
  getInfluenceStats,
} from './data/index.js';
import { $, $$, escapeHtml, debounce, clamp, prefersReducedMotion } from './ui.js';

const MAP_W = 1240;
const MAP_H = 860;
const SVG_NS = 'http://www.w3.org/2000/svg';

export function initMap({ onOpenLanguage }) {
  const stage = $('#mapStage');
  const svg = $('#languageMap');
  const tip = $('#mapTip');
  const aside = $('#mapAside');
  const filtersEl = $('#mapFilters');
  const focusChip = $('#mapFocusChip');
  const searchInput = $('#mapSearch');
  const searchResults = $('#mapSearchResults');
  if (!stage || !svg || !aside) return;

  const state = {
    filter: 'all',
    selected: 'c',
    hoverId: null,
    matches: new Set(LANGUAGES.map((lang) => lang.id)),
    view: { x: 0, y: 0, w: MAP_W, h: MAP_H },
    animId: 0,
    dragged: false,
  };

  const nodeRefs = new Map();
  const edgeRefs = [];

  /* ---------------- Build SVG once ---------------- */

  function buildSvg() {
    const edgesGroup = document.createElementNS(SVG_NS, 'g');
    edgesGroup.setAttribute('class', 'map-edges');
    edgesGroup.setAttribute('aria-hidden', 'true');

    EDGES.forEach((edge, index) => {
      const from = LANG_MAP[edge.from];
      const to = LANG_MAP[edge.to];
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('d', getEdgePath(from.map, to.map, index));
      path.setAttribute('class', 'map-edge');
      path.dataset.from = edge.from;
      path.dataset.to = edge.to;
      path.style.setProperty('--edge-color', CLUSTERS[from.cluster].color);
      edgesGroup.appendChild(path);
      edgeRefs.push(path);
    });

    const labelsGroup = document.createElementNS(SVG_NS, 'g');
    labelsGroup.setAttribute('class', 'map-labels');
    labelsGroup.setAttribute('aria-hidden', 'true');
    MAP_LABELS.forEach((label) => {
      const g = document.createElementNS(SVG_NS, 'g');
      g.setAttribute('class', 'map-cluster-label');
      g.setAttribute('transform', `translate(${label.x}, ${label.y})`);
      g.style.setProperty('--cluster-color', CLUSTERS[label.cluster].color);

      const zh = document.createElementNS(SVG_NS, 'text');
      zh.setAttribute('class', 'mcl-zh');
      zh.setAttribute('text-anchor', label.anchor);
      zh.textContent = label.zh;

      const en = document.createElementNS(SVG_NS, 'text');
      en.setAttribute('class', 'mcl-en');
      en.setAttribute('text-anchor', label.anchor);
      en.setAttribute('y', '14');
      en.textContent = label.en;

      g.append(zh, en);
      labelsGroup.appendChild(g);
    });

    const nodesGroup = document.createElementNS(SVG_NS, 'g');
    nodesGroup.setAttribute('class', 'map-nodes');

    [...LANGUAGES]
      .sort((a, b) => a.year - b.year || a.name.localeCompare(b.name))
      .forEach((lang) => {
        const cluster = CLUSTERS[lang.cluster];
        const g = document.createElementNS(SVG_NS, 'g');
        g.setAttribute('class', 'map-node');
        g.setAttribute('transform', `translate(${lang.map.x}, ${lang.map.y})`);
        g.setAttribute('tabindex', '0');
        g.setAttribute('role', 'button');
        g.setAttribute('aria-label', `${lang.name}，${lang.year} 年，${cluster.name}；单击聚焦速览，双击或按 Enter 打开完整档案`);
        g.dataset.id = lang.id;
        g.style.setProperty('--node-color', cluster.color);
        g.style.setProperty('--node-soft', cluster.soft);

        const halo = document.createElementNS(SVG_NS, 'circle');
        halo.setAttribute('class', 'node-halo');
        halo.setAttribute('r', String(lang.map.r + 8));

        const core = document.createElementNS(SVG_NS, 'circle');
        core.setAttribute('class', 'node-core');
        core.setAttribute('r', String(lang.map.r));

        const dot = document.createElementNS(SVG_NS, 'circle');
        dot.setAttribute('class', 'node-dot');
        dot.setAttribute('r', String(Math.max(3, Math.round(lang.map.r * 0.2))));

        const label = document.createElementNS(SVG_NS, 'text');
        label.setAttribute('class', 'node-label');
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('y', String(lang.map.r + 22));
        label.textContent = lang.name;

        const year = document.createElementNS(SVG_NS, 'text');
        year.setAttribute('class', 'node-year');
        year.setAttribute('text-anchor', 'middle');
        year.setAttribute('y', String(lang.map.r + 38));
        year.textContent = String(lang.year);

        g.append(halo, core, dot, label, year);
        nodesGroup.appendChild(g);
        nodeRefs.set(lang.id, g);
      });

    svg.append(edgesGroup, labelsGroup, nodesGroup);
  }

  function getEdgePath(a, b, index) {
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;
    const sign = index % 2 === 0 ? 1 : -1;
    const bend = Math.min(46, Math.max(9, len * 0.075)) * sign;
    const mx = (a.x + b.x) / 2 + nx * bend;
    const my = (a.y + b.y) / 2 + ny * bend;
    return `M ${a.x} ${a.y} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${b.x} ${b.y}`;
  }

  /* ---------------- View maths ---------------- */

  function stageAspect() {
    const w = stage.clientWidth || 1000;
    const h = stage.clientHeight || 670;
    return w / h;
  }

  function applyView(view) {
    state.view = view;
    svg.setAttribute('viewBox', `${view.x.toFixed(2)} ${view.y.toFixed(2)} ${view.w.toFixed(2)} ${view.h.toFixed(2)}`);
  }

  function clampView(view) {
    const aspect = stageAspect();
    const maxW = MAP_W * 1.28;
    const minW = 350;
    let w = clamp(view.w, minW, maxW);
    let h = w / aspect;
    let cx = view.x + view.w / 2;
    let cy = view.y + view.h / 2;

    // 不在垂直方向无限缩小（避免 1.28 倍宽在窄屏上高度过大）
    const maxH = MAP_H * 2.5;
    if (h > maxH) {
      h = maxH;
      w = h * aspect;
    }

    let x = cx - w / 2;
    let y = cy - h / 2;

    const marginX = 70;
    const marginY = 50;
    const minX = -marginX;
    const maxX = Math.max(minX, MAP_W - w + marginX);
    const minY = -marginY;
    const maxY = Math.max(minY, MAP_H - h + marginY);

    x = clamp(x, minX, maxX);
    y = clamp(y, minY, maxY);

    return { x, y, w, h };
  }

  function containRect(rect, padding = 70) {
    const aspect = stageAspect();
    const bw = rect.maxX - rect.minX + padding * 2;
    const bh = rect.maxY - rect.minY + padding * 2;
    let w;
    let h;
    if (bw / bh > aspect) {
      w = bw;
      h = bw / aspect;
    } else {
      h = bh;
      w = bh * aspect;
    }
    const cx = (rect.minX + rect.maxX) / 2;
    const cy = (rect.minY + rect.maxY) / 2;
    return clampView({ x: cx - w / 2, y: cy - h / 2, w, h });
  }

  function getFullRect() {
    return { minX: 24, maxX: MAP_W - 24, minY: 18, maxY: MAP_H - 16 };
  }

  function getNodesRect(ids) {
    let minX = Infinity;
    let minY = Infinity;
    let maxX = -Infinity;
    let maxY = -Infinity;
    ids.forEach((id) => {
      const lang = LANG_MAP[id];
      if (!lang) return;
      const r = lang.map.r + 4;
      minX = Math.min(minX, lang.map.x - r - 14);
      maxX = Math.max(maxX, lang.map.x + r + 14);
      minY = Math.min(minY, lang.map.y - r - 14);
      maxY = Math.max(maxY, lang.map.y + r + 40);
    });
    if (!Number.isFinite(minX)) return getFullRect();
    return { minX, minY, maxX, maxY };
  }

  function getHomeView() {
    const aspect = stageAspect();
    if (aspect >= 0.95) {
      return containRect(getFullRect(), 16);
    }
    // 手机竖屏：先聚焦星图左半区（C、Python、JS、Java 等），其余靠拖拽探索
    const w = 660;
    const h = w / aspect;
    return clampView({ x: 360 - w / 2, y: 372 - h / 2, w, h });
  }

  function getTargetViewForRect(rect, isAll = false) {
    const aspect = stageAspect();
    if (isAll) return getHomeView();
    let view = containRect(rect, 76);
    // 窄屏下限制最大纵向范围，保证标签仍然可读
    const maxH = aspect < 0.95 ? 1120 : 1500;
    if (view.h > maxH) {
      const h = maxH;
      const w = h * aspect;
      const cx = view.x + view.w / 2;
      const cy = view.y + view.h / 2;
      view = clampView({ x: cx - w / 2, y: cy - h / 2, w, h });
    }
    return view;
  }

  function stopAnimation() {
    if (state.animId) {
      cancelAnimationFrame(state.animId);
      state.animId = 0;
    }
  }

  function animateViewTo(target, duration = 620) {
    stopAnimation();
    const from = { ...state.view };
    const to = clampView(target);
    if (prefersReducedMotion() || duration <= 0) {
      applyView(to);
      return;
    }
    const start = performance.now();
    const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      const k = ease(t);
      applyView({
        x: from.x + (to.x - from.x) * k,
        y: from.y + (to.y - from.y) * k,
        w: from.w + (to.w - from.w) * k,
        h: from.h + (to.h - from.h) * k,
      });
      if (t < 1) {
        state.animId = requestAnimationFrame(step);
      } else {
        state.animId = 0;
        applyView(to);
      }
    }
    state.animId = requestAnimationFrame(step);
  }

  function fitCurrentMode(duration = 620) {
    hideTip();
    if (state.filter === 'all') {
      animateViewTo(getHomeView(), duration);
    } else {
      animateViewTo(getTargetViewForRect(getNodesRect([...state.matches]), false), duration);
    }
  }

  function ensureNodeVisible(lang) {
    const { x, y, w, h } = state.view;
    const margin = Math.max(46, Math.min(w, h) * 0.12);
    const px = lang.map.x;
    const py = lang.map.y;
    const inView = px > x + margin && px < x + w - margin && py > y + margin && py < y + h - margin;
    if (inView) return;
    animateViewTo({ x: px - w / 2, y: py - h / 2, w, h }, 520);
  }

  function zoomAt(clientX, clientY, factor, animate = false) {
    const rect = stage.getBoundingClientRect();
    const fx = clamp((clientX - rect.left) / rect.width, 0, 1);
    const fy = clamp((clientY - rect.top) / rect.height, 0, 1);
    const { x, y, w, h } = state.view;
    const mapX = x + fx * w;
    const mapY = y + fy * h;
    const aspect = rect.width / rect.height;
    const newW = clamp(w / factor, 350, MAP_W * 1.28);
    let newH = newW / aspect;
    if (newH > MAP_H * 2.5) {
      newH = MAP_H * 2.5;
    }
    const targetW = newH * aspect;
    const target = clampView({
      x: mapX - fx * targetW,
      y: mapY - fy * newH,
      w: targetW,
      h: newH,
    });
    if (animate) animateViewTo(target, 300);
    else {
      stopAnimation();
      applyView(target);
    }
  }

  function zoomByButton(factor) {
    const rect = stage.getBoundingClientRect();
    const targetW = clamp(state.view.w / factor, 350, MAP_W * 1.28);
    const targetH = targetW / stageAspect();
    const cx = state.view.x + state.view.w / 2;
    const cy = state.view.y + state.view.h / 2;
    void rect;
    animateViewTo({ x: cx - targetW / 2, y: cy - targetH / 2, w: targetW, h: targetH }, 320);
  }

  /* ---------------- Filters ---------------- */

  function buildFilters() {
    const counts = { all: LANGUAGES.length };
    FILTERS.forEach((f) => {
      if (f.id === 'all') return;
      counts[f.id] = LANGUAGES.filter((lang) => lang.filters.includes(f.id)).length;
    });
    filtersEl.innerHTML = FILTERS.map(
      (f) => `<button class="filter-chip${f.id === 'all' ? ' is-active' : ''}" type="button"
        data-filter="${f.id}" aria-pressed="${f.id === 'all'}">${f.label}<span>${counts[f.id] ?? 0}</span></button>`,
    ).join('');
  }

  function setFilter(filterId, { animate = true, silent = false } = {}) {
    const filter = FILTERS.find((f) => f.id === filterId) || FILTERS[0];
    state.filter = filter.id;
    if (filter.id === 'all') {
      state.matches = new Set(LANGUAGES.map((lang) => lang.id));
      focusChip.hidden = true;
    } else {
      state.matches = new Set(
        LANGUAGES.filter((lang) => lang.filters.includes(filter.id)).map((lang) => lang.id),
      );
      focusChip.hidden = false;
      focusChip.textContent = `聚焦：${filter.label} · ${state.matches.size} 门语言`;
    }

    $$('.filter-chip', filtersEl).forEach((btn) => {
      const active = btn.dataset.filter === filter.id;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    if (!state.matches.has(state.selected)) {
      const first = LANGUAGES.filter((lang) => state.matches.has(lang.id)).sort(
        (a, b) => a.year - b.year,
      )[0];
      if (first) state.selected = first.id;
    }

    hideTip();
    updateGraph();
    updateAside();
    if (animate && !silent) fitCurrentMode(620);
    else if (!silent) applyView(getTargetViewForRect(state.filter === 'all' ? getFullRect() : getNodesRect([...state.matches]), state.filter === 'all'));
  }

  filtersEl.addEventListener('click', (event) => {
    const btn = event.target.closest('.filter-chip');
    if (btn) setFilter(btn.dataset.filter);
  });

  /* ---------------- Selection & highlighting ---------------- */

  function selectLanguage(id, { open = false, focus = false } = {}) {
    if (!LANG_MAP[id]) return;
    // 若当前筛选隐藏了目标语言，先恢复全量视图
    if (state.filter !== 'all' && !state.matches.has(id)) {
      setFilter('all', { silent: true });
    }
    state.selected = id;

    if (focus) {
      const aspect = stageAspect();
      const targetW = aspect >= 0.95 ? 660 : 620;
      const width = Math.min(state.view.w, targetW);
      const height = width / aspect;
      hideTip();
      animateViewTo(
        { x: LANG_MAP[id].map.x - width / 2, y: LANG_MAP[id].map.y - height / 2, w: width, h: height },
        620,
      );
    } else if (state.filter === 'all') {
      // no-op: keep current view; avoids jumping while browsing
    }

    if (open) {
      resetHover();
    }
    updateGraph();
    updateAside();
    if (open) onOpenLanguage?.(id);
  }

  function updateGraph() {
    const selected = state.selected;
    const hover = state.hoverId;
    const selectedNeighbors = new Set(NEIGHBORS[selected] || []);
    const hoverNeighbors = hover ? new Set(NEIGHBORS[hover] || []) : new Set();
    const filterActive = state.filter !== 'all';

    nodeRefs.forEach((node, id) => {
      const dim = filterActive && !state.matches.has(id);
      const active = id === selected;
      const neighbor =
        !active &&
        !dim &&
        (selectedNeighbors.has(id) || (hover && (hover === id || hoverNeighbors.has(id))));
      node.classList.toggle('is-dim', dim);
      node.classList.toggle('is-active', active);
      node.classList.toggle('is-neighbor', Boolean(neighbor));
    });

    edgeRefs.forEach((edge) => {
      const { from, to } = edge.dataset;
      const endpointsMatch = state.matches.has(from) && state.matches.has(to);
      const dim = filterActive && !endpointsMatch;
      const active = !dim && (from === selected || to === selected);
      const neighbor =
        !dim &&
        !active &&
        Boolean(hover) &&
        (from === hover || to === hover || hoverNeighbors.has(from) || hoverNeighbors.has(to));
      edge.classList.toggle('is-dim', dim);
      edge.classList.toggle('is-active', Boolean(active));
      edge.classList.toggle('is-neighbor', Boolean(neighbor));
    });
  }

  /* ---------------- Aside ---------------- */

  function relationChips(ids) {
    if (!ids.length) return '';
    return ids
      .map((id) => {
        const lang = LANG_MAP[id];
        if (!lang) return '';
        return `<button class="aside-chip" type="button" data-aside-go="${lang.id}" style="--dot:${CLUSTERS[lang.cluster].color}">
          <i></i>${escapeHtml(lang.name)}</button>`;
      })
      .join('');
  }

  function updateAside() {
    const lang = LANG_MAP[state.selected];
    if (!lang) return;
    const cluster = CLUSTERS[lang.cluster];
    const { inspired, inspiredBy } = getInfluenceStats(lang.id);
    const index = LANGUAGES.findIndex((l) => l.id === lang.id) + 1;
    const relIds = [...new Set([...inspiredBy, ...inspired])].slice(0, 6);
    const archCount = lang.archs.length;

    aside.innerHTML = `
      <div class="aside-kicker">
        <span>当前聚焦 / FOCUS</span>
        <span>${String(index).padStart(2, '0')} / ${LANGUAGES.length}</span>
      </div>
      <div class="aside-card" style="--c:${cluster.color}">
        <div class="aside-top">
          <span class="aside-cluster"><i></i>${cluster.name}</span>
          <span class="aside-year">${lang.year}${lang.yearNote ? ` · ${lang.yearNote}` : ''}</span>
        </div>
        <h3 class="aside-name">${escapeHtml(lang.name)}</h3>
        <p class="aside-creator">${escapeHtml(lang.creator)}</p>
        <p class="aside-tagline">${escapeHtml(lang.tagline)}</p>
        <p class="aside-summary">${escapeHtml(lang.summary)}</p>
        <div class="aside-grid">
          <div class="aside-cell">
            <strong>${lang.frameworks.length}</strong>
            <span>框架与生态</span>
          </div>
          <div class="aside-cell">
            <strong>${archCount}</strong>
            <span>主流架构落点</span>
          </div>
        </div>
        <p class="aside-rel-label">影响 / 被影响</p>
        <div class="aside-chips">
          ${relationChips(relIds)}
          ${!relIds.length ? '<span class="aside-chip is-more">独立的源头</span>' : ''}
        </div>
        <div class="aside-actions">
          <button class="btn btn-primary aside-open" type="button" data-aside-open="${lang.id}">
            <span>打开完整档案</span>
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>
          </button>
          <button class="aside-random" type="button" data-aside-random="true">随机看一门语言 ↻</button>
        </div>
      </div>`;
  }

  aside.addEventListener('click', (event) => {
    const openBtn = event.target.closest('[data-aside-open]');
    if (openBtn) {
      onOpenLanguage?.(openBtn.dataset.asideOpen);
      return;
    }
    const goBtn = event.target.closest('[data-aside-go]');
    if (goBtn) {
      const id = goBtn.dataset.asideGo;
      selectLanguage(id, { focus: true });
      return;
    }
    const randomBtn = event.target.closest('[data-aside-random]');
    if (randomBtn) {
      const pool = LANGUAGES.filter((lang) => state.matches.has(lang.id) && lang.id !== state.selected);
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) selectLanguage(pick.id, { focus: true });
    }
  });

  /* ---------------- Node events & tooltip ---------------- */

  function showTip(lang) {
    if (!tip) return;
    const cluster = CLUSTERS[lang.cluster];
    tip.innerHTML = `<strong>${escapeHtml(lang.name)} · ${lang.year}</strong><small>${cluster.name} · 单击聚焦 · 双击打开档案</small>`;
    tip.hidden = false;
    positionTip(lang);
  }

  function positionTip(lang) {
    if (!tip || tip.hidden) return;
    const rect = stage.getBoundingClientRect();
    const { x, y, w, h } = state.view;
    const px = ((lang.map.x - x) / w) * rect.width;
    const topEdge = ((lang.map.y - lang.map.r - y) / h) * rect.height;
    const bottomEdge = ((lang.map.y + lang.map.r - y) / h) * rect.height;
    // 靠近星图上沿的节点：提示框翻到节点下方，避免被舞台裁切
    const below = topEdge < 70;
    tip.classList.toggle('is-below', below);
    tip.style.left = `${px}px`;
    tip.style.top = `${below ? bottomEdge : topEdge}px`;
  }

  function hideTip() {
    if (tip) tip.hidden = true;
  }

  function resetHover() {
    hideTip();
    if (state.hoverId) {
      state.hoverId = null;
      updateGraph();
    }
  }

  function bindNodeEvents() {
    nodeRefs.forEach((node, id) => {
      const lang = LANG_MAP[id];
      node.addEventListener('mouseenter', () => {
        state.hoverId = id;
        showTip(lang);
        updateGraph();
      });
      node.addEventListener('mouseleave', () => {
        if (state.hoverId === id) state.hoverId = null;
        hideTip();
        updateGraph();
      });
      node.addEventListener('click', (event) => {
        event.stopPropagation();
        // 桌面指针：单击只做“聚焦 + 侧栏速览”；双击才打开完整档案。
        // 触屏 / 无悬浮能力的设备：保留单击直接打开，避免要求难以发现的双击。
        const touchLike =
          Boolean(event.sourceCapabilities?.firesTouchEvents) ||
          !window.matchMedia('(hover: hover) and (pointer: fine)').matches;
        selectLanguage(id, { open: touchLike });
      });
      node.addEventListener('dblclick', (event) => {
        event.preventDefault();
        event.stopPropagation();
        selectLanguage(id, { open: true });
      });
      node.addEventListener('keydown', (event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectLanguage(id, { open: true });
        }
      });
      node.addEventListener('focus', () => {
        if (node.matches(':focus-visible')) {
          state.hoverId = id;
          updateGraph();
        }
      });
      node.addEventListener('blur', () => {
        if (state.hoverId === id) {
          state.hoverId = null;
          updateGraph();
        }
      });
    });
  }

  /* ---------------- Pan / pinch / wheel ---------------- */

  const pointers = new Map();
  let dragState = null;
  let pinchState = null;

  function startPan(event) {
    if (event.pointerType === 'mouse' && event.button !== 0) return;
    if (event.target.closest('.map-node')) return;
    stopAnimation();
    resetHover();
    stage.setPointerCapture?.(event.pointerId);
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });

    if (pointers.size === 1) {
      dragState = {
        startX: event.clientX,
        startY: event.clientY,
        view: { ...state.view },
        moved: false,
      };
      pinchState = null;
    } else if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const rect = stage.getBoundingClientRect();
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const fx = (mid.x - rect.left) / rect.width;
      const fy = (mid.y - rect.top) / rect.height;
      pinchState = {
        distance: Math.hypot(a.x - b.x, a.y - b.y) || 1,
        view: { ...state.view },
        mapX: state.view.x + fx * state.view.w,
        mapY: state.view.y + fy * state.view.h,
        aspect: rect.width / rect.height,
      };
      dragState = null;
    }
  }

  function movePan(event) {
    if (!pointers.has(event.pointerId)) return;
    pointers.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const rect = stage.getBoundingClientRect();

    if (pointers.size === 2 && pinchState) {
      const [a, b] = [...pointers.values()];
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      const dist = Math.hypot(a.x - b.x, a.y - b.y) || 1;
      const scale = dist / pinchState.distance;
      const newW = clamp(pinchState.view.w / scale, 350, MAP_W * 1.28);
      let newH = newW / pinchState.aspect;
      if (newH > MAP_H * 2.5) newH = MAP_H * 2.5;
      const finalW = newH * pinchState.aspect;
      const fx = (mid.x - rect.left) / rect.width;
      const fy = (mid.y - rect.top) / rect.height;
      applyView(
        clampView({
          x: pinchState.mapX - fx * finalW,
          y: pinchState.mapY - fy * newH,
          w: finalW,
          h: newH,
        }),
      );
      return;
    }

    if (!dragState) return;
    const dx = event.clientX - dragState.startX;
    const dy = event.clientY - dragState.startY;
    if (!dragState.moved && Math.hypot(dx, dy) > 4) {
      dragState.moved = true;
      stage.classList.add('is-dragging');
    }
    if (!dragState.moved) return;
    const { view } = dragState;
    const nx = view.x - (dx * view.w) / rect.width;
    const ny = view.y - (dy * view.h) / rect.height;
    applyView(clampView({ x: nx, y: ny, w: view.w, h: view.h }));
  }

  function endPan(event) {
    if (!pointers.has(event.pointerId)) return;
    pointers.delete(event.pointerId);
    try {
      if (event.pointerId != null) stage.releasePointerCapture?.(event.pointerId);
    } catch {
      /* noop */
    }
    if (pointers.size < 2) pinchState = null;
    if (pointers.size === 1) {
      const [p] = [...pointers.values()];
      dragState = {
        startX: p.x,
        startY: p.y,
        view: { ...state.view },
        moved: true,
      };
      return;
    }
    if (pointers.size === 0) {
      stage.classList.remove('is-dragging');
      if (dragState?.moved) state.dragged = true;
      dragState = null;
      window.setTimeout(() => {
        state.dragged = false;
      }, 60);
    }
  }

  stage.addEventListener('pointerdown', startPan);
  stage.addEventListener('pointermove', movePan);
  stage.addEventListener('pointerup', endPan);
  stage.addEventListener('pointercancel', endPan);

  stage.addEventListener(
    'wheel',
    (event) => {
      if (!(event.ctrlKey || event.metaKey)) return;
      event.preventDefault();
      resetHover();
      const factor = Math.exp(-event.deltaY * 0.0022);
      zoomAt(event.clientX, event.clientY, factor, false);
    },
    { passive: false },
  );

  stage.addEventListener('dblclick', (event) => {
    if (event.target.closest('.map-node')) return;
    resetHover();
    zoomAt(event.clientX, event.clientY, 1.4, true);
  });

  $$('[data-map-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.mapAction;
      if (action === 'zoom-in') zoomByButton(1.26);
      if (action === 'zoom-out') zoomByButton(0.8);
      if (action === 'fit') {
        hideTip();
        if (state.filter === 'all') animateViewTo(getHomeView(), 420);
        else animateViewTo(getTargetViewForRect(getNodesRect([...state.matches]), false), 420);
      }
    });
  });

  /* ---------------- Map search ---------------- */

  function closeSearchResults() {
    if (!searchResults) return;
    searchResults.hidden = true;
    searchInput?.setAttribute('aria-expanded', 'false');
  }

  function renderSearchResults(query) {
    if (!searchInput || !searchResults) return;
    const q = query.trim().toLowerCase();
    if (!q) {
      closeSearchResults();
      return;
    }
    const hits = LANGUAGES.filter((lang) => {
      const hay = `${lang.name} ${lang.id} ${lang.creator} ${lang.tagline} ${lang.year} ${lang.era}`.toLowerCase();
      return hay.includes(q);
    })
      .sort((a, b) => {
        const an = a.name.toLowerCase().startsWith(q) ? 0 : 1;
        const bn = b.name.toLowerCase().startsWith(q) ? 0 : 1;
        return an - bn || a.year - b.year;
      })
      .slice(0, 7);

    if (!hits.length) {
      searchResults.innerHTML = '<div class="map-result-empty">没有找到匹配的语言</div>';
    } else {
      searchResults.innerHTML = hits
        .map((lang) => {
          const cluster = CLUSTERS[lang.cluster];
          return `<button class="map-result" type="button" data-result-id="${lang.id}" style="--c:${cluster.color}">
            <span class="map-result-dot"></span>
            <strong>${escapeHtml(lang.name)}</strong>
            <small>${lang.year} · ${cluster.name}</small>
          </button>`;
        })
        .join('');
    }
    searchResults.hidden = false;
    searchInput.setAttribute('aria-expanded', 'true');
  }

  searchInput?.addEventListener('input', () => renderSearchResults(searchInput.value));
  searchInput?.addEventListener('focus', () => {
    if (searchInput.value.trim()) renderSearchResults(searchInput.value);
  });
  searchInput?.setAttribute('aria-expanded', 'false');
  searchInput?.setAttribute('aria-controls', 'mapSearchResults');
  searchInput?.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      closeSearchResults();
      searchInput.blur();
    } else if (event.key === 'Enter') {
      const first = searchResults?.querySelector('.map-result');
      if (first) {
        event.preventDefault();
        const id = first.dataset.resultId;
        searchInput.value = '';
        closeSearchResults();
        searchInput.blur();
        selectLanguage(id, { focus: true, open: true });
      }
    } else if (event.key === 'ArrowDown') {
      const first = searchResults?.querySelector('.map-result');
      if (first) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  searchResults?.addEventListener('click', (event) => {
    const btn = event.target.closest('.map-result');
    if (!btn) return;
    const id = btn.dataset.resultId;
    if (searchInput) searchInput.value = '';
    closeSearchResults();
    searchInput?.blur();
    selectLanguage(id, { focus: true, open: true });
  });

  document.addEventListener('pointerdown', (event) => {
    if (!event.target.closest('.map-search')) closeSearchResults();
  });

  /* ---------------- Resize handling ---------------- */

  const handleResize = debounce(() => {
    const aspect = stageAspect();
    const centerX = state.view.x + state.view.w / 2;
    const centerY = state.view.y + state.view.h / 2;
    if (state.filter === 'all') {
      applyView(getHomeView());
    } else {
      const w = state.view.w;
      const h = w / aspect;
      applyView(clampView({ x: centerX - w / 2, y: centerY - h / 2, w, h }));
    }
  }, 180);

  if (typeof ResizeObserver !== 'undefined') {
    let lastW = stage.clientWidth;
    let lastH = stage.clientHeight;
    const ro = new ResizeObserver(() => {
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      if (!w || !h) return;
      if (Math.abs(w - lastW) > 2 || Math.abs(h - lastH) > 2) {
        lastW = w;
        lastH = h;
        handleResize();
      }
    });
    ro.observe(stage);
  } else {
    window.addEventListener('resize', handleResize);
  }

  /* ---------------- Init ---------------- */

  buildSvg();
  bindNodeEvents();
  buildFilters();
  applyView(getHomeView());
  updateGraph();
  updateAside();

  // 首屏 resize 完成后再校准一次
  window.requestAnimationFrame(() => {
    applyView(getHomeView());
  });

  return {
    select(id) {
      if (LANG_MAP[id]) selectLanguage(id, { focus: false });
    },
    focus(id) {
      if (LANG_MAP[id]) selectLanguage(id, { focus: true });
    },
    setFilter,
  };
}
