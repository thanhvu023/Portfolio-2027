import { useEffect, useSyncExternalStore } from 'react';

// Router tối giản bằng History API: vài trang tĩnh, không cần thêm thư viện.
const subscribe = (cb) => {
  window.addEventListener('popstate', cb);
  return () => window.removeEventListener('popstate', cb);
};
const getPath = () => window.location.pathname.replace(/\/+$/, '') || '/';

export const usePath = () => useSyncExternalStore(subscribe, getPath, () => '/');

export const navigate = (to) => {
  const [path, hash] = to.split('#');
  if ((path || '/') !== getPath()) {
    window.history.pushState(null, '', to);
    window.dispatchEvent(new PopStateEvent('popstate'));
    // Đợi trang mới render rồi mới cuộn tới anchor (hoặc lên đầu).
    requestAnimationFrame(() => {
      const el = hash && document.getElementById(hash);
      // Đổi trang thì nhảy thẳng (không animate) — chỉ anchor trong cùng trang mới cuộn mượt.
      if (el) el.scrollIntoView({ behavior: 'instant' });
      else window.scrollTo({ top: 0, behavior: 'instant' });
    });
  } else if (hash) {
    window.history.pushState(null, '', to);
    document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth' });
  }
};

// <a> thật (giữ Ctrl/Cmd+click, mở tab mới), chỉ chặn click thường.
export function Link({ to, onClick, ...rest }) {
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    navigate(to);
  };
  return <a href={to} onClick={handle} {...rest} />;
}

// Mỗi trang tự đặt tiêu đề tab và màu nền body (để phần cuộn quá đà cùng màu trang).
export function usePage(title, background) {
  useEffect(() => {
    document.title = title;
    document.body.style.background = background;
  }, [title, background]);
}
