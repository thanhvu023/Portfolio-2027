import { useState } from 'react';
import { Link, usePage } from '../router.jsx';
import { PROFILE } from '../data.js';
import { LangSwitch, useT } from '../i18n.jsx';
import { ITCC_COLORS, ITCC_COMPONENTS, ITCC_COURSES, ITCC_SCREENS, ITCC_TYPE, ITCC_UI } from '../content/itcc.js';
import '../styles/itcc.css';

const pad = (n) => String(n).padStart(2, '0');
const bare = (url) => url.replace(/^https?:\/\//, '');
const CONTENT = { SCREENS: ITCC_SCREENS, COURSES: ITCC_COURSES, COLORS: ITCC_COLORS, TYPE: ITCC_TYPE, COMPONENTS: ITCC_COMPONENTS, UI: ITCC_UI };
const COVER_IDS = ['onboarding-1', 'home', 'cooking-done'];

function Cover({ t }) {
  const cover = COVER_IDS.map((id) => t.SCREENS.find((s) => s.id === id));
  return (
    <section className="tc-cover" aria-label={t.UI.coverLabel}>
      <span className="tc-eyebrow">Portfolio UI/UX · I.T. Can Cook</span>
      <h1 className="tc-title">I.T. Can Cook</h1>
      <div className="tc-double" aria-hidden="true" />
      <p className="tc-lede">{t.UI.lede}</p>
      <div className="tc-fan">
        {cover.map((s, i) => (
          <div key={s.id} className={`tc-fan-phone tc-fan-${i}`}>
            <img src={s.src} alt={s.name} />
          </div>
        ))}
      </div>
    </section>
  );
}

function Menu({ t }) {
  const { SCREENS: ITCC_SCREENS, COURSES: ITCC_COURSES, UI } = t;
  const [active, setActive] = useState(7);
  const cur = ITCC_SCREENS[active];
  const go = (i) => () => { if (i !== active) setActive(i); };

  return (
    <section className="tc-menu" aria-label={UI.menu}>
      <div className="tc-plate">
        <div className="tc-phone">
          <div className="tc-screen">
            {ITCC_SCREENS.map((s, i) => (
              <img
                key={s.id}
                src={s.src}
                alt={i === active ? s.name : ''}
                aria-hidden={i !== active}
                className={i === active ? 'on' : undefined}
                loading={i === active ? 'eager' : 'lazy'}
              />
            ))}
          </div>
        </div>
        <div className="tc-now" aria-live="polite">
          <span className="tc-now-no">No. {pad(active + 1)}</span>
          <span className="tc-now-name">{cur.name}</span>
          <span className="tc-now-ch">{ITCC_COURSES[cur.ch].t}</span>
        </div>
      </div>

      <div className="tc-list">
        <div className="tc-list-head">
          <h2 className="tc-h2">{UI.menu}</h2>
          <p className="tc-note">{UI.menuNote}</p>
        </div>
        {ITCC_COURSES.map((c, ci) => (
          <div key={c.t} className="tc-course">
            <div className="tc-course-head">
              <h3>{c.t}</h3>
              <span className="tc-tag">{pad(ci + 1)} · {c.c}</span>
            </div>
            <p className="tc-course-d">{c.d}</p>
            <div className="tc-items">
              {ITCC_SCREENS.map((s, i) => (s.ch === ci ? (
                <button
                  key={s.id}
                  type="button"
                  className={i === active ? 'tc-item on' : 'tc-item'}
                  aria-pressed={i === active}
                  onMouseEnter={go(i)}
                  onFocus={go(i)}
                  onClick={go(i)}
                >
                  <span className="tc-item-no">{pad(i + 1)}</span>
                  <span>{s.name}</span>
                  <span className="tc-leader" aria-hidden="true" />
                  <span className="tc-item-file">{s.file}</span>
                </button>
              ) : null))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Ingredients({ t }) {
  const { COLORS: ITCC_COLORS, TYPE: ITCC_TYPE, COMPONENTS: ITCC_COMPONENTS, UI } = t;
  return (
    <section className="tc-ingr" aria-label={UI.ingredients}>
      <div className="tc-list-head">
        <h2 className="tc-h2">{UI.ingredients}</h2>
        <p className="tc-note">{UI.ingredientsNote}</p>
      </div>
      <div className="tc-boxes">
        <div className="tc-box">
          <span className="tc-box-t">{UI.colors}</span>
          {ITCC_COLORS.map(([hex, name]) => (
            <div key={hex} className="tc-swatch">
              <span className="tc-chip" style={{ background: hex }} aria-hidden="true" />
              <span className="tc-grow">{name}</span>
              <span className="tc-hex">{hex}</span>
            </div>
          ))}
        </div>
        <div className="tc-box">
          <span className="tc-box-t">{UI.type}</span>
          <span className="tc-aa" aria-hidden="true">Aa</span>
          <span className="tc-box-note">{UI.typeNote}</span>
          {ITCC_TYPE.map(([size, w, use]) => (
            <div key={size} className="tc-type">
              <span className="tc-type-size">{size}px</span>
              <span className="tc-grow" style={{ fontSize: size, fontWeight: w }}>{use}</span>
            </div>
          ))}
        </div>
        <div className="tc-box">
          <span className="tc-box-t">{UI.components}</span>
          {ITCC_COMPONENTS.map(([n, v]) => (
            <div key={n} className="tc-comp">
              <span>{n}</span>
              <span className="tc-leader" aria-hidden="true" />
              <span className="tc-comp-v">{v}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ItccCase() {
  const t = useT(CONTENT);
  usePage(t.UI.title, '#F3EBDD');
  return (
    <div className="tc">
      <header className="tc-head">
        <Link to="/#p3">← I.T. Can Cook</Link>
        <span className="tc-head-mid">{t.UI.menuTitle}</span>
        <div className="tc-head-end"><span>{PROFILE.name} · 2023</span><LangSwitch /></div>
      </header>
      <main>
        <Cover t={t} />
        <Menu t={t} />
        <Ingredients t={t} />
      </main>
      <footer className="tc-foot">
        <h2 className="tc-thanks">{t.UI.thanks}</h2>
        <div className="tc-links">
          <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
          <a href={PROFILE.github} target="_blank" rel="noreferrer">{bare(PROFILE.github)}</a>
          <a href={PROFILE.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <Link to="/#du-an">{t.UI.back}</Link>
        </div>
        <span className="tc-copy">© {PROFILE.year} {PROFILE.name} · I.T. Can Cook, EXE101 &amp; EXE102</span>
      </footer>
    </div>
  );
}
