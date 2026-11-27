import { forwardRef, useEffect, useRef } from 'react';
import {
  motion, useAnimationFrame, useInView, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform,
} from 'framer-motion';
import ScanCard from '../components/ScanCard.jsx';
import { PlatformIcon } from '../components/Icons.jsx';
import useScramble from '../hooks/useScramble.js';
import useTypewriter from '../hooks/useTypewriter.js';
import { PROFILE, useMobile } from '../data.js';

const CMD = 'ls ./features --detail';
const REVEAL = [0.2, 0.9, 0.2, 1];
const bare = (url) => url.replace(/^https?:\/\//, '');

/* ---------- Intro: dòng lệnh tự gõ + tiêu đề giải mã ---------- */
function Intro({ start, reduce }) {
  const { UI } = useMobile();
  const TITLE = UI.sheetTitle;
  const typed = useTypewriter(CMD, { start, cps: 32, disabled: reduce });
  const title = useScramble(TITLE, { start, delay: 0.6, duration: 1.2, disabled: reduce });
  return (
    <div className="ds-intro">
      <div className="ds-cmd">
        <span className="ds-prompt">~/screens $</span>
        <span className="ds-typed">{typed}</span>
        <span className={reduce ? 'ds-caret' : 'ds-caret blink'} aria-hidden="true" />
      </div>
      <h2 className="ds-title" aria-label={TITLE}><span aria-hidden="true">{title}</span></h2>
      <p className="ds-lede">{UI.sheetLede}</p>
    </div>
  );
}

/* ---------- Marquee: chạy trái, tăng tốc theo tốc độ cuộn ---------- */
function Marquee({ reduce }) {
  const { MARQUEE } = useMobile();
  const track = useRef(null);
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const last = useRef(null);
  const svel = useRef(0);

  useAnimationFrame((_, delta) => {
    const sy = scrollY.get();
    if (last.current != null) svel.current = svel.current * 0.9 + (sy - last.current) * 0.1;
    last.current = sy;
    if (reduce || !track.current) return;
    const f = Math.min(delta, 50) / (1000 / 60); // chuẩn hoá về "mỗi frame" 60Hz
    let v = x.get() - (0.6 + Math.abs(svel.current) * 0.25) * f;
    const half = track.current.scrollWidth / 2;
    if (half > 0 && -v >= half) v += half;
    x.set(v);
  });

  const list = [...MARQUEE, ...MARQUEE];
  return (
    <div className="ds-marquee" aria-hidden="true">
      <motion.div ref={track} className="ds-marquee-track" style={{ x }}>
        {list.map((t, i) => (
          <span key={i} className="ds-mq-item"><span>{t}</span><span className="ds-mq-sep">/</span></span>
        ))}
      </motion.div>
    </div>
  );
}

/* ---------- Một nhóm tính năng ---------- */
function Feature({ sec, reduce }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -22% 0px' });
  const show = inView || false;
  const title = useScramble(sec.title, { start: show, duration: 0.9, disabled: reduce });

  const hid = reduce ? { opacity: 0 } : { opacity: 0, y: 24, filter: 'blur(8px)' };
  const vis = reduce ? { opacity: 1 } : { opacity: 1, y: 0, filter: 'blur(0px)' };

  return (
    <section ref={ref} className="ds-sec" aria-labelledby={`sec-${sec.n}`}>
      <div className="ds-left">
        <motion.span
          className="ds-label"
          initial={hid} animate={show ? vis : hid}
          transition={{ opacity: { duration: 0.6 }, default: { duration: 0.8, ease: REVEAL } }}
        >
          [{sec.n}] {sec.slug}
        </motion.span>
        <h2 id={`sec-${sec.n}`} className="ds-sec-title" aria-label={sec.title}><span aria-hidden="true">{title}</span></h2>
        <motion.p
          className="ds-desc"
          initial={hid} animate={show ? vis : hid}
          transition={{ opacity: { duration: 0.8, delay: 0.2 }, filter: { duration: 0.8, delay: 0.2 }, default: { duration: 0.9, ease: REVEAL, delay: 0.2 } }}
        >
          {sec.desc}
        </motion.p>
        <ul className="ds-files">
          {sec.screens.map((sc, j) => (
            <motion.li
              key={sc.id}
              initial={{ opacity: 0 }} animate={{ opacity: show ? 1 : 0 }}
              transition={{ duration: 0.6, delay: 0.2 + j * 0.13 }}
            >
              <span className="ds-file">{sc.file}</span>
              <span className="ds-file-name">{sc.name}</span>
              <PlatformIcon os={sc.os} />
            </motion.li>
          ))}
        </ul>
      </div>
      <div className="ds-grid">
        {sec.screens.map((sc, j) => (
          <ScanCard key={sc.id} screen={sc} index={j} show={show} reduce={reduce} />
        ))}
      </div>
    </section>
  );
}

/* ---------- Footer dạng terminal ---------- */
function Footer() {
  const P = () => <span className="ds-prompt">$</span>;
  return (
    <footer className="ds-foot">
      <div className="term">
        <div className="term-bar">
          <span className="dot" /><span className="dot" /><span className="dot on" />
          <span className="term-name">contact.sh</span>
        </div>
        <div className="term-body">
          <span><P /> whoami</span>
          <span className="out">{PROFILE.name} — {PROFILE.role} · {PROFILE.stack}</span>
          <span><P /> cat contact.txt</span>
          <a className="out" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <a className="link" href={PROFILE.github} target="_blank" rel="noreferrer">{bare(PROFILE.github)}</a>
          <a className="link" href={PROFILE.linkedin} target="_blank" rel="noreferrer">{bare(PROFILE.linkedin)}</a>
          <span><P /> echo $PROJECT</span>
          <span className="out">CloudHub Mobile · Android &amp; iOS · {PROFILE.year}</span>
        </div>
      </div>
      <span className="ds-copy">© {PROFILE.year} {PROFILE.name} · React + Framer Motion</span>
    </footer>
  );
}

/* ---------- Tấm nền tối ---------- */
const DarkSheet = forwardRef(function DarkSheet(_, outerRef) {
  const { FEATURES } = useMobile();
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const setRef = (el) => {
    ref.current = el;
    if (typeof outerRef === 'function') outerRef(el);
    else if (outerRef) outerRef.current = el;
  };

  // Trượt lên: progress 0 khi đỉnh tấm nền ở đáy viewport, 1 khi chạm đỉnh.
  // top = vh*(1-p) ⇒ clamp((top-.35vh)/.65vh) = clamp((.65-p)/.65) ⇒ y: [0 → .65] ↦ [80 → 0].
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start start'] });
  const y = useTransform(scrollYProgress, [0, 0.65], [80, 0]);

  // Lệnh bắt đầu gõ khi đỉnh tấm nền vào tới 70% chiều cao viewport.
  const started = useInView(ref, { once: true, margin: '0px 0px -30% 0px' });

  // Vệt sáng theo chuột (toạ độ tương đối với tấm nền), làm mượt bằng spring.
  const mx = useMotionValue(typeof window === 'undefined' ? 640 : window.innerWidth / 2);
  const my = useMotionValue(400);
  const sx = useSpring(mx, { stiffness: 90, damping: 24, mass: 1 });
  const sy = useSpring(my, { stiffness: 90, damping: 24, mass: 1 });
  const pointer = useRef(null);

  const track = () => {
    const el = ref.current;
    const p = pointer.current;
    if (!el || !p) return;
    const r = el.getBoundingClientRect();
    mx.set(p.x - r.left);
    my.set(p.y - r.top);
  };
  const onMouseMove = (e) => { pointer.current = { x: e.clientX, y: e.clientY }; track(); };

  // Khi cuộn mà không rê chuột, vệt sáng vẫn bám đúng vị trí con trỏ.
  useEffect(() => {
    window.addEventListener('scroll', track, { passive: true });
    return () => window.removeEventListener('scroll', track);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      ref={setRef}
      id="features"
      className="dark"
      style={reduce ? undefined : { y }}
      onMouseMove={onMouseMove}
    >
      <div className="ds-dots" aria-hidden="true" />
      <motion.div className="ds-spot" aria-hidden="true" style={{ x: sx, y: sy }} />

      <Intro start={started} reduce={reduce} />
      <Marquee reduce={reduce} />
      {FEATURES.map((sec) => <Feature key={sec.n} sec={sec} reduce={reduce} />)}
      <Footer />
    </motion.div>
  );
});

export default DarkSheet;
