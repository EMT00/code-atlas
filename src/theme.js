// 主题切换：夜间天文台（默认） ↔ 鲸蓝构成（构成主义蓝白主题）

const STORAGE_KEY = 'atlas-theme';

const THEMES = {
  atlas: { label: '夜间天文台', next: '鲸蓝构成', color: '#0b0f12' },
  whale: { label: '鲸蓝构成', next: '夜间天文台', color: '#06132e' },
};

export function initTheme() {
  const root = document.documentElement;
  const btn = document.getElementById('themeToggle');
  const label = document.getElementById('themeToggleLabel');
  const mobileBtn = document.getElementById('mobileThemeBtn');
  const mobileName = document.getElementById('mobileThemeName');
  const meta =
    document.getElementById('themeColorMeta') || document.querySelector('meta[name="theme-color"]');

  const current = () => (root.dataset.theme === 'whale' ? 'whale' : 'atlas');

  function apply(theme, { persist = true } = {}) {
    const key = theme === 'whale' ? 'whale' : 'atlas';
    const info = THEMES[key];
    if (key === 'whale') root.dataset.theme = 'whale';
    else delete root.dataset.theme;

    if (meta) meta.setAttribute('content', info.color);
    if (label) label.textContent = info.label;
    if (mobileName) mobileName.textContent = info.label;

    if (btn) {
      btn.setAttribute('aria-pressed', String(key === 'whale'));
      btn.setAttribute('aria-label', `切换主题（当前：${info.label}；点击切换到${info.next}）`);
      btn.title = `切换主题 → ${info.next}`;
    }
    if (mobileBtn) {
      mobileBtn.setAttribute('aria-label', `切换主题（当前：${info.label}；点击切换到${info.next}）`);
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, key);
      } catch (e) {
        /* 隐身模式 / 嵌入式环境不可写时忽略 */
      }
    }
    window.dispatchEvent(new CustomEvent('atlas:themechange', { detail: { theme: key } }));
  }

  function toggle() {
    apply(current() === 'whale' ? 'atlas' : 'whale');
  }

  btn?.addEventListener('click', toggle);
  mobileBtn?.addEventListener('click', toggle);

  apply(current(), { persist: false });
  return { toggle, apply, current };
}
