import { useEffect, useState } from 'react';

/** Gõ dần `text` khi `start` chuyển sang true, khoảng `cps` ký tự mỗi giây. */
export default function useTypewriter(text, { start = false, cps = 32, disabled = false } = {}) {
  const [n, setN] = useState(disabled ? text.length : 0);

  useEffect(() => {
    if (disabled) { setN(text.length); return undefined; }
    if (!start) return undefined;
    let raf;
    const t0 = performance.now();
    const tick = (t) => {
      const k = Math.min(text.length, Math.max(0, Math.floor(((t - t0) / 1000) * cps)));
      setN(k);
      if (k < text.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, text, cps, disabled]);

  return text.slice(0, n);
}
