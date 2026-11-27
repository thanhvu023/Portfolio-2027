import { useEffect } from 'react';
import { Link, usePage } from '../router.jsx';
import { PROFILE } from '../data.js';
import { EXPERIENCE, HOME, PROJECTS, SKILLS } from '../content/home.js';
import '../styles/home.css';

const bare = (url) => url.replace(/^https?:\/\//, '');

function Header() {
  return (
    <header className="hv-head">
      <a href="#top" className="hv-brand">{PROFILE.name}</a>
      <nav className="hv-nav" aria-label="Mục chính">
        <a href="#du-an">Dự án</a>
        <a href="#kinh-nghiem">Kinh nghiệm</a>
        <a href="#ky-nang">Kỹ năng</a>
        <a href="#lien-he">Liên hệ</a>
        <a href={HOME.cv} download className="hv-cv">Tải CV ↓</a>
      </nav>
    </header>
  );
}

function Hero() {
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

function Index() {
  return (
    <section id="du-an" className="hv-index" aria-label="Dự án chọn lọc">
      <div className="hv-index-head"><span>Dự án chọn lọc</span><span>{String(PROJECTS.length).padStart(2, '0')}</span></div>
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
          {p.points.map((t, i) => <li key={t}><span>{'abc'[i]}</span>{t}</li>)}
        </ul>
        {p.tags.length > 0 && (
          <div className="hv-tags">{p.tags.map((t) => <span key={t}>{t}</span>)}</div>
        )}
        {/* Nhan rieng tung du an: 01 la case study, 02 va 03 la thu vien man hinh. */}
        <Link to={p.to} className="hv-case" aria-label={`${p.cta}: ${p.name}`}>{p.cta} →</Link>
      </div>
      <Visual p={p} />
    </section>
  );
}

function Experience() {
  return (
    <section id="kinh-nghiem" className="hv-exp">
      <h2 className="hv-h2">Kinh nghiệm</h2>
      <div className="hv-exp-list">
        {EXPERIENCE.map((e) => (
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

function Skills() {
  return (
    <section id="ky-nang" className="hv-skills">
      <h2 className="hv-h2">Kỹ năng</h2>
      <div className="hv-skill-grid">
        {SKILLS.map(([t, v]) => (
          <div key={t} className="hv-skill"><span>{t}</span><p>{v}</p></div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer id="lien-he" className="hv-foot">
      <h2 className="hv-bye">Cùng làm việc nhé.</h2>
      <div className="hv-pills">
        <a href={`mailto:${PROFILE.email}`} className="hv-pill hv-pill-solid">{PROFILE.email}</a>
        <a href={`tel:${HOME.tel}`} className="hv-pill">{HOME.phone}</a>
        <a href={PROFILE.github} target="_blank" rel="noreferrer" className="hv-pill" aria-label={`GitHub: ${bare(PROFILE.github)}`}>GitHub</a>
        <a href={PROFILE.linkedin} target="_blank" rel="noreferrer" className="hv-pill">LinkedIn</a>
      </div>
      <div className="hv-copy"><span>© {PROFILE.year} {PROFILE.name}</span><span>Tiếng Việt</span></div>
    </footer>
  );
}

export default function Home() {
  usePage(`${PROFILE.name} · ${PROFILE.role}`, '#F3F1EC');

  // Khi vào thẳng /#p2… thì cuộn tới đúng mục sau khi render.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  return (
    <div className="hv">
      <Header />
      <main>
        <Hero />
        <Index />
        {PROJECTS.map((p) => <Project key={p.id} p={p} />)}
        <Experience />
        <Skills />
      </main>
      <Contact />
    </div>
  );
}
