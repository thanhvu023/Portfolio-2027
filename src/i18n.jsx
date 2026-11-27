import { useMemo, useSyncExternalStore } from 'react';

// Song ngữ Việt / Anh, không thêm thư viện.
// - Nội dung viết dạng L('tiếng Việt', 'English') ngay cạnh dữ liệu chung (ảnh, màu, id…).
// - useT(data) trả về bản đã chọn ngôn ngữ, giữ nguyên cấu trúc mảng / object.
// - Ngôn ngữ: ?lang=vi|en trên URL > lựa chọn đã lưu > ngôn ngữ trình duyệt.
export const LANGS = ['vi', 'en'];
const KEY = 'lang';
const MARK = Symbol('i18n');

export const L = (vi, en) => ({ [MARK]: true, vi, en });

const valid = (v) => (LANGS.includes(v) ? v : null);

function detect() {
  if (typeof window === 'undefined') return 'vi';
  let saved = null;
  try {
    const q = valid(new URLSearchParams(window.location.search).get('lang'));
    if (q) localStorage.setItem(KEY, q);
    saved = q ?? valid(localStorage.getItem(KEY));
  } catch { /* localStorage bị chặn: dùng ngôn ngữ trình duyệt */ }
  return saved ?? (navigator.language?.toLowerCase().startsWith('vi') ? 'vi' : 'en');
}

let current = detect();
const listeners = new Set();
const applyHtmlLang = () => { if (typeof document !== 'undefined') document.documentElement.lang = current; };
applyHtmlLang();

export function setLang(next) {
  if (!valid(next) || next === current) return;
  current = next;
  try { localStorage.setItem(KEY, next); } catch { /* bỏ qua */ }
  applyHtmlLang();
  listeners.forEach((cb) => cb());
}

const subscribe = (cb) => { listeners.add(cb); return () => listeners.delete(cb); };
export const useLang = () => useSyncExternalStore(subscribe, () => current, () => 'vi');

const isPlain = (v) => v !== null && typeof v === 'object' && Object.getPrototypeOf(v) === Object.prototype && !v.$$typeof;

export function localize(v, lang) {
  if (Array.isArray(v)) return v.map((x) => localize(x, lang));
  if (v && v[MARK]) return v[lang];
  if (isPlain(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, localize(x, lang)]));
  return v;
}

// Dữ liệu nội dung là hằng số, nên chỉ dịch một lần cho mỗi cặp (data, lang).
const cache = new WeakMap();
const localized = (data, lang) => {
  let byLang = cache.get(data);
  if (!byLang) cache.set(data, (byLang = {}));
  return (byLang[lang] ??= localize(data, lang));
};

export function useT(data) {
  const lang = useLang();
  return useMemo(() => localized(data, lang), [data, lang]);
}

/** Nút chuyển VI / EN. Màu lấy từ biến CSS --lang-fg / --lang-on / --lang-on-fg của từng trang. */
export function LangSwitch({ className }) {
  const lang = useLang();
  return (
    <div className={className ? `lang ${className}` : 'lang'} role="group" aria-label="Ngôn ngữ / Language">
      {LANGS.map((l) => (
        <button key={l} type="button" lang={l} aria-pressed={lang === l} onClick={() => setLang(l)}
          aria-label={l === 'vi' ? 'Tiếng Việt' : 'English'}>
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}
