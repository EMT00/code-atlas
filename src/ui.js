// 通用 UI 工具与图标

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

export function escapeHtml(value) {
  return String(value ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

export function hexToRgba(hex, alpha = 1) {
  if (!hex || hex[0] !== '#') return `rgba(255,255,255,${alpha})`;
  const raw = hex.slice(1);
  const full = raw.length === 3 ? raw.split('').map((c) => c + c).join('') : raw;
  const num = Number.parseInt(full, 16);
  const r = (num >> 16) & 255;
  const g = (num >> 8) & 255;
  const b = num & 255;
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

export function debounce(fn, wait = 140) {
  let timer = null;
  return (...args) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => fn(...args), wait);
  };
}

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

let toastTimer = null;

export function showToast(message, duration = 2200) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = message;
  el.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => el.classList.remove('is-visible'), duration);
}

export async function copyText(text) {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // fall through to legacy path
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    ta.style.top = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

export const ICONS = {
  window:
    '<svg viewBox="0 0 24 24" fill="none"><rect x="3" y="4.5" width="18" height="15" rx="2.5" stroke="currentColor" stroke-width="1.7"/><path d="M3 9h18M7 6.8h.01M9.6 6.8h.01" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  server:
    '<svg viewBox="0 0 24 24" fill="none"><rect x="3.5" y="4" width="17" height="6.5" rx="2" stroke="currentColor" stroke-width="1.7"/><rect x="3.5" y="13.5" width="17" height="6.5" rx="2" stroke="currentColor" stroke-width="1.7"/><path d="M7 7.25h.01M7 16.75h.01M11 7.25h5M11 16.75h5" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  phone:
    '<svg viewBox="0 0 24 24" fill="none"><rect x="6.5" y="2.8" width="11" height="18.4" rx="2.8" stroke="currentColor" stroke-width="1.7"/><path d="M10.2 18.4h3.6M9.2 5.8h5.6" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  spark:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.8l1.65 5.1 5.1 1.65-5.1 1.65L12 16.3l-1.65-5.1-5.1-1.65 5.1-1.65L12 2.8Z" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round"/><path d="M18.6 15.2l.75 2.25 2.25.75-2.25.75-.75 2.25-.75-2.25-2.25-.75 2.25-.75.75-2.25Z" stroke="currentColor" stroke-width="1.55" stroke-linejoin="round"/></svg>',
  chip:
    '<svg viewBox="0 0 24 24" fill="none"><rect x="6.5" y="6.5" width="11" height="11" rx="2" stroke="currentColor" stroke-width="1.7"/><rect x="9.6" y="9.6" width="4.8" height="4.8" rx="1" stroke="currentColor" stroke-width="1.5"/><path d="M9 3.5v3M15 3.5v3M9 17.5v3M15 17.5v3M3.5 9h3M3.5 15h3M17.5 9h3M17.5 15h3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
  hex:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M12 2.8l7.8 4.5v9.4L12 21.2l-7.8-4.5V7.3L12 2.8Z" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/><path d="M12 7.4l3.8 2.2v4.8L12 16.6l-3.8-2.2V9.6L12 7.4Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/></svg>',
  arrowUpRight:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M7 17 17 7M8.5 7H17v8.5" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" fill="none"><path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  shuffle:
    '<svg viewBox="0 0 24 24" fill="none"><path d="M3.5 7h3.2c4.3 0 6.3 10 10.6 10h3.2M17 14l3.5 3-3.5 3M3.5 17h3.2c1.2 0 2.2-.8 3.2-2M14.5 8.8c.8-.9 1.7-1.8 2.8-1.8h3.2M17 4l3.5 3-3.5 3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  copy:
    '<svg viewBox="0 0 24 24" fill="none"><rect x="8.5" y="8.5" width="11" height="11" rx="2.2" stroke="currentColor" stroke-width="1.7"/><path d="M15.5 8.5V6.2A1.7 1.7 0 0 0 13.8 4.5H6.2a1.7 1.7 0 0 0-1.7 1.7v7.6a1.7 1.7 0 0 0 1.7 1.7h2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>',
};
