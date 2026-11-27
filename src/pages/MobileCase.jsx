import { useRef } from 'react';
import { useReducedMotion } from 'framer-motion';
import Hero from '../sections/Hero.jsx';
import DarkSheet from '../sections/DarkSheet.jsx';
import { usePage } from '../router.jsx';
import { useMobile } from '../data.js';

// Vị trí layout (bỏ qua transform trượt lên) để cuộn tới đúng đỉnh tấm nền.
const pageTop = (el) => {
  let y = 0;
  for (let n = el; n; n = n.offsetParent) y += n.offsetTop;
  return y;
};

export default function MobileCase() {
  usePage(useMobile().UI.title, '#0A0A0A');
  const reduce = useReducedMotion();
  const sheet = useRef(null);

  const explore = () => {
    if (!sheet.current) return;
    window.scrollTo({ top: pageTop(sheet.current), behavior: reduce ? 'auto' : 'smooth' });
  };

  return (
    <main className="app">
      <Hero onExplore={explore} />
      <DarkSheet ref={sheet} />
    </main>
  );
}
