import { useEffect, useState } from 'react';

const GLYPHS = '█▓▒░<>/\\#$%01';
const NBSP = ' ';

const scramble = (chars, k, tick) =>
  chars.map((ch, i) => (ch === ' ' || i < k ? ch : GLYPHS[(i * 7 + tick) % GLYPHS.length])).join('');

/**
 * Hiệu ứng giải mã: khi `start` bật, ký tự chưa tới lượt hiện ký tự ngẫu nhiên (đổi mỗi 60ms);
 * số ký tự thật tăng tuyến tính trong `duration` giây, bắt đầu sau `delay` giây. Giữ nguyên dấu cách.
 * Trước khi bắt đầu trả về một dấu cách không ngắt để giữ chiều cao dòng.
 */
export default function useScramble(text, { start = false, duration = 0.9, delay = 0, disabled = false } = {}) {
  const [out, setOut] = useState(disabled ? text : NBSP);

  useEffect(() => {
    if (disabled) { setOut(text); return undefined; }
    if (!start) { setOut(NBSP); return undefined; }
    let raf;
    const t0 = performance.now();
    const chars = [...text];
    const tick = (t) => {
      const p = Math.min(1, Math.max(0, ((t - t0) / 1000 - delay) / duration));
      if (p >= 1) { setOut(text); return; }
      setOut(scramble(chars, Math.floor(p * chars.length), Math.floor(t / 60)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [start, text, duration, delay, disabled]);

  return out;
}
