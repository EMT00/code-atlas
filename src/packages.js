// 包仓：31 门语言的包管理器、官方仓库、典型命令与官方链接

import { LANGUAGES, LANG_MAP, CLUSTERS } from './data/index.js';
import { $, escapeHtml, copyText, showToast, prefersReducedMotion } from './ui.js';

const CLUSTER_IDS = Object.keys(CLUSTERS);

function sortedLanguages() {
  return [...LANGUAGES]
    .filter((lang) => lang.pkg)
    .sort((a, b) => {
      const ca = CLUSTER_IDS.indexOf(a.cluster);
      const cb = CLUSTER_IDS.indexOf(b.cluster);
      return ca - cb || a.year - b.year || a.name.localeCompare(b.name);
    });
}

export function initPackages({ onOpenLanguage } = {}) {
  const section = $('#packages');
  const listEl = $('#pkgLangList');
  const panel = $('#pkgPanel');
  const searchEl = $('#pkgSearch');
  const statsEl = $('#pkgStats');
  const countEl = $('#pkgCount');
  if (!section || !listEl || !panel || !searchEl) return { select() {} };

  const ordered = sortedLanguages();
  let selected = LANG_MAP.python?.pkg ? 'python' : ordered[0]?.id;
  let copyTimer = 0;

  const toolCount = new Set(LANGUAGES.flatMap((lang) => lang.pkg?.managers || [])).size;
  const linkCount = LANGUAGES.reduce((sum, lang) => sum + (lang.pkg?.links?.length || 0), 0);
  if (statsEl) {
    statsEl.textContent = `${ordered.length} 门语言 · ${toolCount} 个工具 · ${linkCount} 条官方链接`;
  }

  function sourceLink(src) {
    return `<a class="ref-link" href="${escapeHtml(src.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(src.label)}<span aria-hidden="true">↗</span></a>`;
  }

  function matches(lang, tokens) {
    if (!tokens.length) return true;
    const pkg = lang.pkg;
    const hay = `${lang.name} ${lang.id} ${pkg.primary} ${pkg.managers.join(' ')} ${pkg.registry} ${pkg.setup}`.toLowerCase();
    return tokens.every((token) => hay.includes(token));
  }

  function panelHtml(lang) {
    const pkg = lang.pkg;
    const cluster = CLUSTERS[lang.cluster];
    const managers = pkg.managers
      .map((name, i) => `<span class="pkg-chip${i === 0 ? ' is-primary' : ''}">${escapeHtml(name)}</span>`)
      .join('');
    const links = pkg.links.map((src) => sourceLink(src)).join('');
    const command = pkg.command
      ? `
        <div class="pkg-term">
          <div class="pkg-term-bar">
            <span>COMMAND / 典型命令</span>
            <button class="pkg-copy" type="button" data-pkg-copy>复制命令</button>
          </div>
          <pre><code>${escapeHtml(pkg.command)}</code></pre>
        </div>`
      : `
        <div class="pkg-term is-empty">
          <div class="pkg-term-bar"><span>COMMAND / 典型命令</span></div>
          <p>此类语言主要在 IDE 包管理器内操作，没有统一的命令行示例；具体做法见下方说明。</p>
        </div>`;

    return `
      <article class="pkg-card" style="--c:${cluster.color};--c-soft:${cluster.soft}">
        <div class="pkg-card-head">
          <div>
            <span class="pkg-eyebrow"><i style="--dot:${cluster.color}"></i>${escapeHtml(cluster.name)} · ${lang.year}</span>
            <h3 class="pkg-title">${escapeHtml(lang.name)}<small>${escapeHtml(pkg.primary)}</small></h3>
          </div>
          <button class="pkg-open-lang" type="button" data-pkg-open="${lang.id}">打开语言档案 ↗</button>
        </div>

        <div class="pkg-facts">
          <div class="pkg-fact pkg-fact-primary">
            <span class="pkg-label">PRIMARY / 首选入口</span>
            <strong>${escapeHtml(pkg.primary)}</strong>
            ${pkg.managers.length > 1 ? `<div class="pkg-chips">${managers}</div>` : ''}
          </div>
          <div class="pkg-fact">
            <span class="pkg-label">REGISTRY / 官方仓库</span>
            ${pkg.registryUrl
              ? `<a class="pkg-registry" href="${escapeHtml(pkg.registryUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(pkg.registry)}<span aria-hidden="true">↗</span></a>`
              : `<strong>${escapeHtml(pkg.registry)}</strong>`}
          </div>
          <div class="pkg-fact">
            <span class="pkg-label">ISOLATION / 隔离与锁</span>
            <p class="pkg-setup">${escapeHtml(pkg.setup)}</p>
          </div>
        </div>

        ${command}
        <p class="pkg-note">${escapeHtml(pkg.note)}</p>

        <div class="pkg-links">
          <span class="pkg-label">OFFICIAL / 官方链接</span>
          <div class="pkg-link-row">${links}</div>
        </div>
      </article>`;
  }

  function renderPanel() {
    const lang = LANG_MAP[selected];
    if (!lang || !lang.pkg) {
      panel.innerHTML = '';
      return;
    }
    panel.innerHTML = panelHtml(lang);
  }

  function revealActive() {
    const btn = listEl.querySelector('.pkg-lang.is-active');
    if (!btn) return;
    const lr = listEl.getBoundingClientRect();
    const br = btn.getBoundingClientRect();
    if (br.left < lr.left || br.right > lr.right) {
      listEl.scrollLeft += br.left + br.width / 2 - (lr.left + lr.width / 2);
    }
    if (br.top < lr.top || br.bottom > lr.bottom) {
      listEl.scrollTop += br.top + br.height / 2 - (lr.top + lr.height / 2);
    }
  }

  function syncActive() {
    listEl.querySelectorAll('.pkg-lang').forEach((btn) => {
      const active = btn.dataset.pkgLang === selected;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });
  }

  function currentTokens() {
    return (searchEl?.value || '').trim().toLowerCase().split(/\s+/).filter(Boolean);
  }

  function renderList() {
    const tokens = currentTokens();
    const visible = ordered.filter((lang) => matches(lang, tokens));
    if (countEl) {
      countEl.textContent = tokens.length ? `匹配 ${visible.length} / ${ordered.length}` : `全部 ${ordered.length} 门`;
    }
    if (!visible.length) {
      listEl.innerHTML = `<p class="pkg-empty">没有匹配的语言；试试“pip”“仓库”或语言名。</p>`;
      return;
    }
    listEl.innerHTML = visible
      .map((lang) => {
        const cluster = CLUSTERS[lang.cluster];
        return `
          <button class="pkg-lang" type="button" data-pkg-lang="${lang.id}" aria-pressed="false" title="${escapeHtml(lang.pkg.primary)}">
            <i style="--dot:${cluster.color}"></i>
            <span class="pkg-lang-main">
              <strong>${escapeHtml(lang.name)}</strong>
              <small>${escapeHtml(lang.pkg.primary)}</small>
            </span>
            <span class="pkg-lang-go" aria-hidden="true">›</span>
          </button>`;
      })
      .join('');
    syncActive();
    revealActive();
  }

  function select(id, { scroll = false, notify = true } = {}) {
    if (!LANG_MAP[id]?.pkg) return;
    selected = id;
    window.clearTimeout(copyTimer);
    syncActive();
    renderPanel();
    revealActive();
    if (scroll) {
      section.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    }
    if (notify) {
      // 预留：外部如果需要监听选择变化可自行扩展；当前保持静默
    }
  }

  /* ---- Events ---- */

  listEl.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-pkg-lang]');
    if (!btn) return;
    select(btn.dataset.pkgLang);
  });

  panel.addEventListener('click', async (event) => {
    const copyBtn = event.target.closest('[data-pkg-copy]');
    if (copyBtn) {
      const command = LANG_MAP[selected]?.pkg?.command;
      if (!command) return;
      const ok = await copyText(command);
      if (ok) {
        copyBtn.classList.add('is-copied');
        copyBtn.textContent = '已复制';
        showToast(`已复制 ${LANG_MAP[selected].name} 的包管理命令`);
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          const current = panel.querySelector('[data-pkg-copy]');
          if (current) {
            current.classList.remove('is-copied');
            current.textContent = '复制命令';
          }
        }, 1800);
      } else {
        showToast('复制失败，请手动选择命令');
      }
      return;
    }
    const openBtn = event.target.closest('[data-pkg-open]');
    if (openBtn) onOpenLanguage?.(openBtn.dataset.pkgOpen);
  });

  searchEl?.addEventListener('input', renderList);

  window.addEventListener('atlas:goto-package', (event) => {
    const id = event.detail?.id;
    if (!id) return;
    // 若被搜索过滤掉，先清空搜索，再选中
    if (!matches(LANG_MAP[id], currentTokens())) {
      searchEl.value = '';
      renderList();
    }
    select(id, { scroll: true });
  });

  renderList();
  renderPanel();

  return { select };
}
