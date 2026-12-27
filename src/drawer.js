// 语言档案抽屉：完整档案、复制代码、前后导航与焦点管理

import {
  LANGUAGES,
  LANG_MAP,
  CLUSTERS,
  FILTERS,
  ARCH_MAP,
  FRAMEWORK_STATUS,
  getInfluenceEdges,
  CAT_LABEL,
  VERIFIED_AT,
} from './data/index.js';
import { highlightCode } from './highlight.js';
import { $, $$, escapeHtml, copyText, showToast, prefersReducedMotion, ICONS } from './ui.js';

export function initDrawer({ onChange, onClose } = {}) {
  const drawer = $('#langDrawer');
  const scrollEl = $('#drawerContent');
  const backdrop = $('#drawerBackdrop');
  const closeBtn = $('#drawerClose');
  if (!drawer || !scrollEl || !backdrop || !closeBtn) {
    return { open() {}, close() {}, isOpen: () => false };
  }

  let isOpen = false;
  let currentId = null;
  let lastFocus = null;
  let closeTimer = null;
  let copyTimer = null;
  let openFrame = 0;
  let renderedId = null;

  const ordered = [...LANGUAGES].sort((a, b) => a.year - b.year || a.name.localeCompare(b.name));

  function clusterDot(id) {
    const lang = LANG_MAP[id];
    if (!lang) return '';
    return `<i style="--dot:${CLUSTERS[lang.cluster].color}"></i>`;
  }

  function refLink(src, className = 'ref-link') {
    return `<a class="${className}" href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(src.label)}<span aria-hidden="true">↗</span></a>`;
  }

  function dedupeSources(sources) {
    const seen = new Set();
    return sources.filter((src) => {
      if (!src?.url || seen.has(src.url)) return false;
      seen.add(src.url);
      return true;
    });
  }

  function influenceColumn(edges, direction, emptyText) {
    if (!edges.length) return `<p class="di-empty">${emptyText}</p>`;
    return `<div class="di-edges">${edges
      .map((edge) => {
        const otherId = direction === 'in' ? edge.from : edge.to;
        const other = LANG_MAP[otherId];
        if (!other) return '';
        return `
          <div class="d-edge">
            <div class="d-edge-head">
              <button class="di-chip" type="button" data-go="${other.id}">${clusterDot(other.id)}${escapeHtml(other.name)}</button>
              <span class="d-edge-kind">${escapeHtml(edge.kindLabel || '启发 / 影响')}</span>
            </div>
            <p class="d-edge-note">${escapeHtml(edge.note || '')}</p>
            <div class="d-edge-sources">${(edge.sources || []).map((src) => refLink(src, 'd-edge-src')).join('')}</div>
          </div>`;
      })
      .join('')}</div>`;
  }

  function renderLanguage(id, { notify = true } = {}) {
    const lang = LANG_MAP[id];
    if (!lang) return;
    currentId = id;

    // 重复打开同一门语言：内容仍在 DOM 中，直接复用，避免重复解析/重排
    if (renderedId === id && scrollEl.firstElementChild) {
      scrollEl.scrollTop = 0;
      if (notify) onChange?.(id);
      return;
    }
    renderedId = id;

    const cluster = CLUSTERS[lang.cluster];
    const index = ordered.findIndex((l) => l.id === id);
    const prev = ordered[index - 1];
    const next = ordered[index + 1];
    const { inspired, inspiredBy } = getInfluenceEdges(id);
    const refs = lang.refs || {};
    const latest = refs.latest || null;
    const refSources = [...(refs.sources || [])];
    if (latest?.source && !refSources.some((src) => src.url === latest.source)) {
      refSources.unshift({ label: '版本来源', url: latest.source });
    }
    const pkg = lang.pkg || null;
    const pkgLinks = pkg?.links || [];
    const edgeSources = dedupeSources([...inspiredBy, ...inspired].flatMap((edge) => edge.sources || []));
    const allSources = dedupeSources([...refSources, ...pkgLinks, ...edgeSources]);
    const filterLabels = lang.filters
      .map((f) => FILTERS.find((item) => item.id === f)?.label)
      .filter(Boolean);

    const milestones = lang.milestones
      .map((item) => {
        const splitAt = item.indexOf(' · ');
        if (splitAt === -1) return `<li class="d-milestone"><span>${escapeHtml(item)}</span></li>`;
        return `<li class="d-milestone"><strong>${escapeHtml(item.slice(0, splitAt))}</strong><span>${escapeHtml(item.slice(splitAt + 3))}</span></li>`;
      })
      .join('');

    const archHtml = lang.archs
      .map((arch) => {
        const meta = ARCH_MAP[arch.id];
        const archSources = (meta?.sources || []).map((src) => refLink(src, 'd-arch-src')).join('');
        return `
          <div class="d-arch">
            <span class="d-arch-no">${meta?.no || 'A'}</span>
            <div>
              <strong>${escapeHtml(meta?.name || arch.id)}</strong>
              <p>${escapeHtml(arch.note)}</p>
              <div class="d-arch-refs">${archSources}</div>
            </div>
          </div>`;
      })
      .join('');

    const fwHtml = lang.frameworks
      .map((fw) => {
        const status = FRAMEWORK_STATUS[fw.status] || FRAMEWORK_STATUS.active;
        const links = (fw.links || []).map((link) => refLink(link, 'd-fw-link')).join('');
        return `
          <div class="d-fw">
            <div class="d-fw-left">
              <div class="d-fw-head">
                <span class="d-fw-name">${escapeHtml(fw.name)}</span>
                <span class="fw-status is-${status.tone}">${status.label}</span>
              </div>
              <span class="d-fw-cat">${CAT_LABEL[fw.cat] || fw.cat}</span>
            </div>
            <div class="d-fw-body">
              <p>${escapeHtml(fw.desc)}</p>
              ${fw.statusNote ? `<p class="d-fw-note">${escapeHtml(fw.statusNote)}</p>` : ''}
              <div class="d-fw-links">${links || '<span class="d-fw-link is-missing">暂无官方链接</span>'}</div>
            </div>
          </div>`;
      })
      .join('');

    const pkgHtml = pkg
      ? `
        <div class="d-pkg">
          <div class="d-pkg-head">
            <div>
              <span class="d-pkg-eyebrow">PACKAGES / 包与仓库</span>
              <strong class="d-pkg-primary">${escapeHtml(pkg.primary)}</strong>
            </div>
            <a class="d-pkg-jump" href="#packages" data-goto-pkg="${lang.id}">在包仓中查看 ↗</a>
          </div>
          ${pkg.managers.length > 1
            ? `<div class="d-pkg-chips">${pkg.managers
                .map((name, i) => `<span class="pkg-chip${i === 0 ? ' is-primary' : ''}">${escapeHtml(name)}</span>`)
                .join('')}</div>`
            : ''}
          <div class="d-pkg-meta">
            <span class="d-pkg-reg">仓库：${
              pkg.registryUrl
                ? `<a href="${escapeHtml(pkg.registryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pkg.registry)} ↗</a>`
                : escapeHtml(pkg.registry)
            }</span>
            ${
              pkg.command
                ? `<code class="d-pkg-cmd">${escapeHtml(pkg.command)}</code>`
                : `<span class="d-pkg-setup">${escapeHtml(pkg.setup)}</span>`
            }
          </div>
        </div>`
      : '';

    scrollEl.innerHTML = `
      <div class="drawer-hero" style="--c:${cluster.color};--c-soft:${cluster.soft}"
        data-watermark="${escapeHtml(lang.name)}">
        <div class="drawer-kicker">
          <span class="pill cluster">${cluster.name}</span>
          <span class="pill year">${lang.year}${lang.yearNote ? ` · ${escapeHtml(lang.yearNote)}` : ''}</span>
        </div>
        <div class="drawer-name-row">
          <h2 class="drawer-name" id="drawerTitle">${escapeHtml(lang.name)}</h2>
          <span class="drawer-index">#${String(index + 1).padStart(2, '0')} / ${ordered.length}</span>
        </div>
        <p class="drawer-creator">${escapeHtml(lang.creator)}</p>
        <p class="drawer-tagline">${escapeHtml(lang.tagline)}</p>
        <p class="drawer-summary">${escapeHtml(lang.summary)}</p>
        <div class="drawer-tags">
          ${filterLabels.map((label) => `<span class="pill tag">${label}</span>`).join('')}
          <span class="pill tag">${lang.era}</span>
        </div>
      </div>

      <div class="drawer-body">
        <div class="verify-card">
          <div class="verify-head">
            <span class="verify-badge"><i></i>版本核验 · ${VERIFIED_AT}</span>
            <a class="verify-catalog" href="./sources.html#lang-${lang.id}" target="_blank" rel="noopener noreferrer">引用目录 ↗</a>
          </div>
          <p class="verify-latest">
            <span class="verify-label">最新版本</span>
            <strong>${escapeHtml(latest?.label || '暂无版本记录')}</strong>
            ${latest?.released ? `<span class="verify-date">${escapeHtml(latest.released)}</span>` : ''}
          </p>
          ${latest?.note ? `<p class="verify-note">${escapeHtml(latest.note)}</p>` : ''}
          <p class="verify-foot">版本出处：${latest?.source ? `<a href="${escapeHtml(latest.source)}" target="_blank" rel="noopener noreferrer">${escapeHtml(latest.source.replace(/^https?:\/\//, '').replace(/\/$/, ''))} ↗</a>` : '—'}</p>
        </div>

        <div class="drawer-columns">
          <div class="drawer-col drawer-col-main">
        <section class="d-section">
          <div class="d-section-head">
            <span class="d-no">01</span>
            <h3 class="d-title">设计初衷</h3>
            <span class="d-title-en">WHY IT EXISTED</span>
          </div>
          <blockquote class="d-idea">
            <span class="quote-mark" aria-hidden="true">“</span>
            <p>${escapeHtml(lang.idea)}</p>
          </blockquote>
          <p class="d-subhead">适合方向 / USE CASES</p>
          <div class="d-use">
            ${lang.useCases.map((use) => `<span>${escapeHtml(use)}</span>`).join('')}
          </div>
        </section>

        <section class="d-section">
          <div class="d-section-head">
            <span class="d-no">02</span>
            <h3 class="d-title">代码初览</h3>
            <span class="d-title-en">HELLO, WORLD</span>
          </div>
          <div class="d-code-wrap">
            <button class="copy-code" type="button" data-copy-code>
              ${ICONS.copy.replace('<svg', '<svg width="12" height="12"')}
              <span>复制代码</span>
            </button>
            <pre class="code-block" tabindex="0" aria-label="${escapeHtml(lang.name)} 示例代码"><code>${highlightCode(lang.code, lang.id)}</code></pre>
          </div>
        </section>

        <section class="d-section">
          <div class="d-section-head">
            <span class="d-no">03</span>
            <h3 class="d-title">关键节点</h3>
            <span class="d-title-en">MILESTONES</span>
          </div>
          <ol class="d-milestones">${milestones}</ol>
        </section>

        <section class="d-section">
          <div class="d-section-head">
            <span class="d-no">04</span>
            <h3 class="d-title">主流架构落点</h3>
            <span class="d-title-en">ARCHITECTURES</span>
          </div>
          <div class="d-archs">${archHtml}</div>
        </section>
          </div>

          <div class="drawer-col drawer-col-side">
        <section class="d-section">
          <div class="d-section-head">
            <span class="d-no">05</span>
            <h3 class="d-title">框架与生态</h3>
            <span class="d-title-en">${lang.frameworks.length} ITEMS</span>
          </div>
          ${pkgHtml}
          <div class="d-frameworks">${fwHtml}</div>
        </section>

        <section class="d-section">
          <div class="d-section-head">
            <span class="d-no">06</span>
            <h3 class="d-title">影响脉络</h3>
            <span class="d-title-en">LINEAGE</span>
          </div>
          <div class="d-influence">
            <div class="di-col">
              <h4>受谁启发 / INCOMING</h4>
              ${influenceColumn(inspiredBy, 'in', '— 在本星图中暂无已核验的入边；它可能受本图之外的语言或范式影响。')}
            </div>
            <div class="di-col">
              <h4>影响了谁 / OUTGOING</h4>
              ${influenceColumn(inspired, 'out', '— 在本星图中暂无已核验的出边；它的影响可能主要体现在范式与生态。')}
            </div>
          </div>
          <p class="d-influence-note">星图只保留能追溯到官方文档、语言参考或维护者说明的边；“语言谱系”“平台血缘”“工具链”三类依据分别标注。未找到可靠出处的旧版连线已移除。</p>
        </section>

        <section class="d-section">
          <div class="d-section-head">
            <span class="d-no">07</span>
            <h3 class="d-title">参考来源</h3>
            <span class="d-title-en">${allSources.length} LINKS</span>
          </div>
          <ol class="d-source-list">
            ${allSources
              .map(
                (src, i) => `<li><span class="d-source-no">${String(i + 1).padStart(2, '0')}</span>${refLink(src, 'ref-link')}</li>`,
              )
              .join('')}
          </ol>
          <p class="d-source-note">链接于 ${VERIFIED_AT} 核验；个别官方站点可能因反爬或网络策略在自动检查中返回 403/超时，仍保留其官方地址。完整引用目录见 <a href="./sources.html#lang-${lang.id}" target="_blank" rel="noopener noreferrer">sources.html ↗</a>。</p>
        </section>
          </div>
        </div>

        <div class="d-bottom">
          <div class="d-nav">
            <button type="button" data-nav="prev" ${prev ? '' : 'disabled'}>
              <span class="dn-dir">← 上一门</span>
              <strong>${prev ? escapeHtml(prev.name) : '已是起点'}</strong>
            </button>
            <button type="button" data-nav="next" ${next ? '' : 'disabled'}>
              <span class="dn-dir">下一门 →</span>
              <strong>${next ? escapeHtml(next.name) : '已到最新'}</strong>
            </button>
          </div>
          <p class="d-disclaimer">SOURCE / RUN · 来源与版本核验于 ${VERIFIED_AT} · 框架与架构为代表性示例，并非穷尽</p>
        </div>
      </div>`;

    scrollEl.scrollTop = 0;
    if (notify) onChange?.(id);
  }

  function reveal() {
    openFrame = 0;
    if (!isOpen) return;
    backdrop.classList.add('is-open');
    drawer.classList.add('is-open');
    window.setTimeout(() => {
      if (isOpen) closeBtn.focus({ preventScroll: true });
    }, prefersReducedMotion() ? 0 : 60);
  }

  function scheduleReveal() {
    if (openFrame) return;
    if (prefersReducedMotion()) {
      reveal();
      return;
    }
    // 等两帧：先让内容完成布局/绘制，再启动位移与淡入，避免过渡第一帧掉帧
    openFrame = requestAnimationFrame(() => {
      openFrame = requestAnimationFrame(reveal);
    });
  }

  function open(id) {
    if (!LANG_MAP[id]) return;
    window.clearTimeout(closeTimer);
    if (!isOpen) {
      lastFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      backdrop.hidden = false;
      document.body.classList.add('no-scroll');
      drawer.removeAttribute('inert');
      drawer.setAttribute('aria-hidden', 'false');
      isOpen = true;
      // 先渲染内容，再强制一次布局，最后才开始动画
      renderLanguage(id);
      void drawer.offsetWidth;
      scheduleReveal();
    } else {
      renderLanguage(id);
      if (!drawer.classList.contains('is-open')) scheduleReveal();
    }
  }

  function close({ restoreFocus = true } = {}) {
    if (!isOpen) return;
    isOpen = false;
    if (openFrame) {
      cancelAnimationFrame(openFrame);
      openFrame = 0;
    }
    drawer.classList.remove('is-open');
    backdrop.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    drawer.setAttribute('inert', '');
    document.body.classList.remove('no-scroll');
    currentId = null;
    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      backdrop.hidden = true;
    }, prefersReducedMotion() ? 0 : 380);
    if (restoreFocus && lastFocus && document.contains(lastFocus)) {
      lastFocus.focus({ preventScroll: true });
    }
    lastFocus = null;
    onClose?.();
  }

  function switchLanguage(id) {
    const previousFocus = document.activeElement;
    renderLanguage(id);
    if (previousFocus && !drawer.contains(document.activeElement)) {
      closeBtn.focus({ preventScroll: true });
    }
    if (!isOpen) open(id);
  }

  /* ---- Events ---- */

  closeBtn.addEventListener('click', () => close());
  backdrop.addEventListener('click', () => close());

  scrollEl.addEventListener('click', async (event) => {
    const pkgJump = event.target.closest('[data-goto-pkg]');
    if (pkgJump) {
      event.preventDefault();
      const targetId = pkgJump.dataset.gotoPkg;
      close({ restoreFocus: false });
      window.setTimeout(
        () => window.dispatchEvent(new CustomEvent('atlas:goto-package', { detail: { id: targetId } })),
        prefersReducedMotion() ? 0 : 60,
      );
      return;
    }

    const copyBtn = event.target.closest('[data-copy-code]');
    if (copyBtn && currentId) {
      const lang = LANG_MAP[currentId];
      const ok = await copyText(lang.code);
      if (ok) {
        copyBtn.classList.add('is-copied');
        copyBtn.innerHTML = `${ICONS.check.replace('<svg', '<svg width="12" height="12"')}<span>已复制</span>`;
        showToast(`已复制 ${lang.name} 的示例代码`);
        window.clearTimeout(copyTimer);
        const copiedId = currentId;
        copyTimer = window.setTimeout(() => {
          const btn = scrollEl.querySelector('[data-copy-code]');
          if (btn) {
            btn.classList.remove('is-copied');
            btn.innerHTML = `${ICONS.copy.replace('<svg', '<svg width="12" height="12"')}<span>复制代码</span>`;
          }
        }, 1900);
      } else {
        showToast('复制失败，请手动选择代码');
      }
      return;
    }

    const navBtn = event.target.closest('[data-nav]');
    if (navBtn && currentId) {
      const index = ordered.findIndex((l) => l.id === currentId);
      const target = navBtn.dataset.nav === 'prev' ? ordered[index - 1] : ordered[index + 1];
      if (target) switchLanguage(target.id);
      return;
    }

    const goBtn = event.target.closest('[data-go]');
    if (goBtn && LANG_MAP[goBtn.dataset.go]) {
      switchLanguage(goBtn.dataset.go);
    }
  });

  document.addEventListener('keydown', (event) => {
    if (!isOpen) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    // 不按 getClientRects 过滤：content-visibility:auto 的离屏链接在按下 Tab 后会被浏览器滚动并按需渲染
    const focusables = $$(
      'button:not(:disabled), [href], input:not(:disabled), [tabindex]:not([tabindex="-1"])',
      drawer,
    );
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (event.shiftKey && (document.activeElement === first || !drawer.contains(document.activeElement))) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !drawer.contains(document.activeElement))) {
      event.preventDefault();
      first.focus();
    }
  });

  return {
    open,
    close,
    isOpen: () => isOpen,
  };
}
