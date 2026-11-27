import { useEffect } from 'react';
import { Link, usePage } from '../router.jsx';
import { PROFILE } from '../data.js';
import { LangSwitch, useT } from '../i18n.jsx';
import { EXPERIENCE, HOME, HOME_UI, PROJECTS, SKILLS } from '../content/home.js';
import '../styles/home.css';

const CONTENT = { EXPERIENCE, HOME, UI: HOME_UI, PROJECTS, SKILLS };
const bare = (url) => url.replace(/^https?:\/\//, '');

function Header({ t }) {
  const { UI } = t;
  return (
    <header className="hv-head">
      <a href="#top" className="hv-brand">{PROFILE.name}</a>
      <nav className="hv-nav" aria-label={UI.navLabel}>
        <a href="#du-an">{UI.nav.projects}</a>
        <a href="#kinh-nghiem">{UI.nav.experience}</a>
        <a href="#ky-nang">{UI.nav.skills}</a>
        <a href="#lien-he">{UI.nav.contact}</a>
        <a href={t.HOME.cv} download className="hv-cv">{UI.cv}</a>
        <LangSwitch />
      </nav>
    </header>
  );
}

function Hero({ t }) {
  const { HOME } = t;
  return (
    <section id="top" className="hv-hero">
      <div className="hv-status"><span className="hv-dot" aria-hidden="true" />{HOME.status}</div>
      <h1 className="hv-name">Huynh<br />Thanh Vu</h1>
      <div className="hv-hero-foot">
        <p className="hv-lede">{HOME.lede}</p>
        <dl className="hv-facts">
          {HOME.facts.map(([k, v]) => (
            <div key={k} className="hv-fact"><dt>{k}</dt><dd>{v}</dd></div>
          ))}
          <div className="hv-fact"><dt>Email</dt><dd><a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></dd></div>
        </dl>
      </div>
    </section>
  );
}

function Index({ t }) {
  const { PROJECTS, UI } = t;
  return (
    <section id="du-an" className="hv-index" aria-label={UI.indexHead}>
      <div className="hv-index-head"><span>{UI.indexHead}</span><span>{String(PROJECTS.length).padStart(2, '0')}</span></div>
      {PROJECTS.map((p) => (
        <a key={p.id} href={`#${p.id}`} className="hv-row" style={{ '--hover': p.hover }}>
          <span className="hv-row-n">{p.n}</span>
          <span className="hv-row-name">{p.name}</span>
          <span className="hv-row-meta">{p.meta}</span>
        </a>
      ))}
    </section>
  );
}

function BrowserVisual({ p }) {
  const [main, ...rest] = p.shots;
  return (
    <div className="hv-vis hv-vis-dark">
      <div className="hv-browser">
        <div className="hv-browser-bar">
          <span /><span /><span />
          <em>{p.url}</em>
        </div>
        <img src={main.src} alt={main.alt} className="hv-browser-shot" loading="lazy" />
      </div>
      <div className="hv-thumbs">
        {rest.map((s) => <img key={s.src} src={s.src} alt={s.alt} loading="lazy" />)}
      </div>
    </div>
  );
}

function PhonesVisual({ p }) {
  return (
    <div className={`hv-vis hv-vis-${p.tone}`}>
      {p.shots.map((s, i) => (
        <div key={s.src} className={i === 1 ? 'hv-phone' : 'hv-phone hv-phone-low'} style={{ aspectRatio: p.ratio }}>
          <img src={s.src} alt={s.alt} loading="lazy" />
        </div>
      ))}
    </div>
  );
}

function BannerVisual({ p }) {
  const [shot] = p.shots;
  return (
    <div className="hv-vis hv-vis-banner">
      <img src={shot.src} alt={shot.alt} style={{ aspectRatio: p.ratio }} loading="lazy" />
    </div>
  );
}

const VISUALS = { browser: BrowserVisual, banner: BannerVisual, phones: PhonesVisual };

function Project({ p }) {
  const Visual = VISUALS[p.visual] ?? PhonesVisual;
  return (
    <section id={p.id} className="hv-project" aria-labelledby={`${p.id}-t`}>
      <div className="hv-project-text">
        <span className="hv-kicker" style={{ color: p.kickerColor }}>{p.kicker}</span>
        <h2 id={`${p.id}-t`} className="hv-h2">{p.name}</h2>
        <p className="hv-desc">{p.desc}</p>
        <ul className="hv-points">
          {p.points.map((x, i) => <li key={x}><span>{'abc'[i]}</span>{x}</li>)}
        </ul>
        {p.tags.length > 0 && (
          <div className="hv-tags">{p.tags.map((x) => <span key={x}>{x}</span>)}</div>
        )}
        {/* Nhan rieng tung du an: 01 la case study, 02 va 03 la thu vien man hinh. */}
        <Link to={p.to} className="hv-case" aria-label={`${p.cta}: ${p.name}`}>{p.cta} →</Link>
      </div>
      <Visual p={p} />
    </section>
  );
}

function Experience({ t }) {
  return (
    <section id="kinh-nghiem" className="hv-exp">
      <h2 className="hv-h2">{t.UI.experience}</h2>
      <div className="hv-exp-list">
        {t.EXPERIENCE.map((e) => (
          <div key={e.org} className="hv-exp-row">
            <span className="hv-exp-when">{e.when}</span>
            <div className="hv-exp-body">
              <span className="hv-exp-org">{e.org}</span>
              <span className="hv-exp-role">{e.role}</span>
              {e.text && <p>{e.text}</p>}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Skills({ t }) {
  return (
    <section id="ky-nang" className="hv-skills">
      <h2 className="hv-h2">{t.UI.skills}</h2>
      <div className="hv-skill-grid">
        {t.SKILLS.map(([k, v]) => (
          <div key={k} className="hv-skill"><span>{k}</span><p>{v}</p></div>
        ))}
      </div>
    </section>
  );
}

function Contact({ t }) {
  return (
    <footer id="lien-he" className="hv-foot">
      <h2 className="hv-bye">{t.UI.bye}</h2>
      <div className="hv-pills">
        <a href={`mailto:${PROFILE.email}`} className="hv-pill hv-pill-solid">{PROFILE.email}</a>
        <a href={`tel:${t.HOME.tel}`} className="hv-pill">{t.HOME.phone}</a>
        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hv-pill" aria-label={`GitHub: ${bare(PROFILE.github)}`}>GitHub</a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hv-pill">LinkedIn</a>
      </div>
      <div className="hv-copy"><span>© {PROFILE.year} {PROFILE.name}</span><span>{t.UI.langName}</span></div>
    </footer>
  );
}

export default function Home() {
  const t = useT(CONTENT);
  usePage(t.UI.title, '#F3F1EC');

  // Khi vào thẳng /#p2… thì cuộn tới đúng mục sau khi render.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div className="hv">
      <Header t={t} />
      <main>
        <Hero t={t} />
        <Index t={t} />
        {t.PROJECTS.map((p) => <Project key={p.id} p={p} />)}
        <Experience t={t} />
        <Skills t={t} />
      </main>
      <Contact t={t} />
    </div>
  );
}
