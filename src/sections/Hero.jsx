import { useEffect, useRef, useState } from 'react';
import {
  animate, motion, useAnimate, useAnimationFrame, useInView, useMotionValue, useMotionValueEvent, useReducedMotion,
} from 'framer-motion';
import Ring, { STEP } from '../components/Ring.jsx';
import SplitText from '../components/SplitText.jsx';
import { ArrowDown, Chevron } from '../components/Icons.jsx';
import useViewportWidth from '../hooks/useViewportWidth.js';
import { Link } from '../router.jsx';
import { LangSwitch } from '../i18n.jsx';
import { PROFILE, SCREEN_COUNT, useMobile } from '../data.js';

const N = SCREEN_COUNT;
const mod = (v, m) => ((v % m) + m) % m;

export default function Hero({ onExplore }) {
  const reduce = useReducedMotion();
  const { ITEMS, SECTIONS, SECTION_START, UI } = useMobile();
  const { w: vw, h: vh } = useViewportWidth();
  const narrow = vw < 760;
  const pw = Math.max(120, Math.min(narrow ? 150 : Math.max(170, Math.min(220, vw * 0.13)), vh * 0.34));
  const stageMin = Math.round((pw * 19.5) / 9 + 80);
  const R = Math.round((N * (pw + (narrow ? 18 : 34))) / (2 * Math.PI));

  const heroRef = useRef(null);
  const visible = useInView(heroRef);
  const rot = useMotionValue(reduce ? 0 : 120);
  const [front, setFront] = useState(() => mod(Math.round(-rot.get() / STEP), N));
  const [dragging, setDragging] = useState(false);
  const controls = useRef(null);
  const busy = useRef(false);
  const idleUntil = useRef(0);

  useMotionValueEvent(rot, 'change', (v) => {
    const f = mod(Math.round(-v / STEP), N);
    setFront((p) => (p === f ? p : f));
  });

  const run = (anim) => {
    controls.current?.stop();
    busy.current = true;
    controls.current = anim;
    anim.then(() => {
      busy.current = false;
      idleUntil.current = performance.now() + 4000;
    });
  };

  useEffect(() => {
    idleUntil.current = performance.now() + 2600;
    if (!reduce) run(animate(rot, 0, { duration: 2.2, ease: [0.2, 0.9, 0.2, 1] }));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Tự xoay khi đứng yên; tạm dừng khi hero đã cuộn khỏi màn hình.
  useAnimationFrame((_, delta) => {
    if (reduce || !visible || busy.current || performance.now() < idleUntil.current) return;
    rot.set(rot.get() - 0.003 * delta);
  });

  const goTo = (idx) => {
    const cur = -rot.get() / STEP;
    const d = mod(idx - cur + N / 2, N) - N / 2;
    run(animate(rot, -(cur + d) * STEP, { type: 'spring', stiffness: 70, damping: 18 }));
  };

  const k = (360 / (2 * Math.PI * R)) * 1.1;
  const onPanStart = () => { controls.current?.stop(); busy.current = true; setDragging(true); };
  const onPan = (_, info) => rot.set(rot.get() + info.delta.x * k);
  const onPanEnd = (_, info) => {
    setDragging(false);
    run(animate(rot, rot.get(), {
      type: 'inertia', velocity: info.velocity.x * k, power: 0.35, timeConstant: 350,
      modifyTarget: (t) => Math.round(t / STEP) * STEP,
    }));
  };
  const onKey = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(mod(front - 1, N)); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(mod(front + 1, N)); }
  };

  const item = ITEMS[front];

  // Tiêu đề + mô tả phần chỉ đổi khi sang phần khác: chạy exit, xong mới thay nội dung (tương đương
  // AnimatePresence mode="wait"). Tự làm bằng useAnimate vì AnimatePresence bị kẹt ở bản cũ khi key
  // đổi nhiều lần trong một lần exit (vòng xoay intro lướt qua 7 màn trong vài trăm ms).
  const [shownSi, setShownSi] = useState(item.si);
  const [bodyScope, animateBody] = useAnimate();
  useEffect(() => {
    if (!bodyScope.current) return undefined;
    if (item.si === shownSi) {
      animateBody(bodyScope.current, { opacity: 1, y: 0 }, { duration: 0.18 });
      return undefined;
    }
    let live = true;
    animateBody(bodyScope.current, { opacity: 0, y: -10 }, { duration: 0.18 }).then(() => {
      if (live) setShownSi(item.si);
    });
    return () => { live = false; };
  }, [item.si, shownSi, animateBody, bodyScope]);
  const sec = SECTIONS[shownSi];

  return (
    <section ref={heroRef} className="page" aria-label="CloudHub Mobile">
      <header className="top">
        <img src="/logo.png" alt="CloudHub" className="logo" />
        <div className="top-end">
          <Link to="/#du-an" className="who" aria-label={`${PROFILE.name}: ${UI.back}`}>
            <strong>{PROFILE.name}</strong>
            <span>← Portfolio · {PROFILE.year}</span>
          </Link>
          <LangSwitch />
        </div>
      </header>

      <div className="intro">
        <SplitText as="h1" text="CloudHub Mobile" accentFrom={9} delay={0.1} />
        <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.8 }}>
          {UI.intro}
        </motion.p>
      </div>

      <motion.div
        className={dragging ? 'stage dragging' : 'stage'}
        style={{ '--R': `${R}px`, '--pw': `${pw}px`, minHeight: `max(${narrow ? '440px' : '52vh'}, ${stageMin}px)`, perspective: narrow ? 1100 : 1800 }}
        onPanStart={onPanStart} onPan={onPan} onPanEnd={onPanEnd}
        onKeyDown={onKey} tabIndex={0} role="region"
        aria-label={UI.stage}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4, duration: 1 }}
      >
        <div className="floor" style={{ width: R * 1.6 }} />
        <Ring rot={rot} />
      </motion.div>

      <div className="caption">
        <div className="caption-head" aria-live="polite">
          <motion.span key={front} className="caption-meta" initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.2 }}>
            {SECTIONS[item.si].n} · {item.name}
          </motion.span>
          <div className="caption-body" ref={bodyScope}>
            <motion.div key={shownSi} className="caption-body-inner">
              <SplitText as="h2" text={sec.title} stagger={0.022} />
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.5 }}>
                {sec.desc}
              </motion.p>
            </motion.div>
          </div>
        </div>

        <nav className="chips" aria-label={UI.chips}>
          {SECTIONS.map((s, si) => {
            const on = si === item.si;
            return (
              <button key={s.n} className={on ? 'chip on' : 'chip'} onClick={() => goTo(SECTION_START[si])} aria-current={on ? 'true' : undefined}>
                {on && <motion.span layoutId="chip-bg" className="chip-bg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span className="chip-n">{s.n}</span>
                <span className="chip-t">{s.short}</span>
              </button>
            );
          })}
        </nav>

        <div className="pager">
          <button onClick={() => goTo(mod(front - 1, N))} aria-label={UI.prev}><Chevron dir="left" /></button>
          <span>{String(front + 1).padStart(2, '0')} / {N}</span>
          <button onClick={() => goTo(mod(front + 1, N))} aria-label={UI.next}><Chevron /></button>
        </div>

        <button className="cue" onClick={onExplore}>
          {UI.cue}
          <motion.span
            className="cue-arrow"
            animate={reduce ? undefined : { y: [-3, 3, -3] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown />
          </motion.span>
        </button>
      </div>
    </section>
  );
}
