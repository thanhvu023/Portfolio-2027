import { Fragment } from 'react';
import { Link, usePage } from '../router.jsx';
import { PROFILE } from '../data.js';
import { LangSwitch, useT } from '../i18n.jsx';
import {
  BACKEND_STACK, BANK_STEPS, BRANCHES, CH_UI, CLIENTS, FRONTEND_STACK, MAIN_STACK, MONEY_NOTES, ORDER_STEPS, PIPELINE,
  PRINCIPLES, PROBLEMS, PUZZLES, ROLES, SCREENS, STATS, STORES, TENANCY, TIERS, TOC,
} from '../content/cloudhub.js';
import '../styles/cloudhub.css';

const CONTENT = {
  BANK_STEPS, BRANCHES, CLIENTS, MONEY_NOTES, ORDER_STEPS, PRINCIPLES, PROBLEMS, PUZZLES, ROLES, SCREENS, STATS, STORES, TENANCY, TIERS, TOC,
  UI: CH_UI,
};

const pad = (n) => String(n).padStart(2, '0');
const bare = (url) => url.replace(/^https?:\/\//, '');
const C = ({ children }) => <code className="ch-code">{children}</code>;
const B = ({ children }) => <strong className="ch-strong">{children}</strong>;

// Định dạng tối giản trong chuỗi nội dung: `code`, **đậm**, *nghiêng*.
const TOKEN = /(`[^`]+`|\*\*[^*]+\*\*|\*[^*]+\*)/g;
function Rich({ text }) {
  return text.split(TOKEN).map((part, i) => {
    if (part.startsWith('`')) return <C key={i}>{part.slice(1, -1)}</C>;
    if (part.startsWith('**')) return <B key={i}>{part.slice(2, -2)}</B>;
    if (part.startsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

function Head({ n, label, title, lede }) {
  return (
    <div className="ch-head">
      <div className="ch-eyebrow">{n} — {label}</div>
      <h2 className="ch-h2">{title}</h2>
      {lede && <p className="ch-lede"><Rich text={lede} /></p>}
    </div>
  );
}

const Chips = ({ items }) => <div className="ch-chips">{items.map((x) => <span key={x}>{x}</span>)}</div>;

function Steps({ items, label = (i) => pad(i + 1) }) {
  return (
    <div className="ch-steps">
      {items.map(([title, d, hot], i) => (
        <Fragment key={i}>
          {i > 0 && <span className="ch-step-sep" aria-hidden="true">›</span>}
          <div className={hot ? 'ch-step hot' : 'ch-step'}>
            <div className="ch-step-n">{label(i)}</div>
            <div className="ch-step-t">{title}</div>
            <div className="ch-step-d">{d}</div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

/* ---------- 01 · Bìa & tổng quan ---------- */
function Cover({ t }) {
  const { UI } = t;
  return (
    <section id="bia" className="ch-sec ch-cover">
      <div className="ch-wrap ch-gap-56">
        <div className="ch-top">
          <div className="ch-brand">
            <div className="ch-logo" aria-hidden="true">CH</div>
            <div><div className="ch-brand-name">CloudHub</div><div className="ch-brand-sub">Agency Platform</div></div>
          </div>
          <div className="ch-top-end">
            <Link to="/#p1" className="ch-back">{UI.back}</Link>
            <LangSwitch />
          </div>
        </div>

        <div className="ch-hero">
          <div className="ch-live"><span aria-hidden="true" />{UI.live}</div>
          <h1 className="ch-h1">{UI.h1[0]}<br />{UI.h1[1]}</h1>
          <p className="ch-hero-p">{UI.heroP}</p>
        </div>

        <div className="ch-grid3">
          {t.TIERS.map((x) => (
            <div key={x.tone} className="ch-card ch-card-white">
              <div className={`ch-tier tone-${x.tone}`}>{x.k}</div>
              <div className="ch-card-t">{x.t}</div>
              <p className="ch-card-p">{x.d}</p>
            </div>
          ))}
        </div>

        <div className="ch-dark">
          <div className="ch-dark-k">{UI.statsK}</div>
          <div className="ch-stats">
            {t.STATS.map(([v, l]) => (
              <div key={v}><div className="ch-stat-v">{v}</div><div className="ch-stat-l">{l}</div></div>
            ))}
          </div>
        </div>

        <div className="ch-split">
          <div className="ch-split-col">
            <div className="ch-k">{UI.roleK}</div>
            <div className="ch-role">{UI.role}</div>
            <div className="ch-small">{UI.roleSmall}</div>
          </div>
          <div className="ch-split-col">
            <div className="ch-k">{UI.stackK}</div>
            <Chips items={MAIN_STACK} />
          </div>
        </div>

        <nav className="ch-toc" aria-label={UI.tocLabel}>
          {t.TOC.map((s) => (
            <a key={s.id} href={`#${s.id}`} className="ch-toc-item">
              <div className={`ch-toc-n tone-${s.tone}`}>{s.n}</div>
              <div className="ch-toc-t">{s.t}</div>
            </a>
          ))}
        </nav>
      </div>
    </section>
  );
}

/* ---------- 02 · Bối cảnh & ba vai trò ---------- */
function Context({ t }) {
  const { UI } = t;
  return (
    <section id="boi-canh" className="ch-sec">
      <div className="ch-wrap ch-gap-56">
        <Head n="02" label={UI.ctxLabel} title={UI.ctxTitle} lede={UI.ctxLede} />

        <div className="ch-grid3">
          {t.PROBLEMS.map(([title, d], i) => (
            <div key={i} className="ch-card ch-card-soft"><div className="ch-card-t">{title}</div><p className="ch-card-p">{d}</p></div>
          ))}
        </div>

        <hr className="ch-rule" />

        <div className="ch-col ch-gap-28">
          <div className="ch-subhead">
            <div className="ch-eyebrow tone-blue">{UI.rolesK}</div>
            <h3 className="ch-h3">{UI.rolesTitle}</h3>
          </div>
          <div className="ch-col ch-gap-16">
            {t.ROLES.map((r) => (
              <div key={r.tone} className={`ch-role-card edge-${r.tone}`}>
                <div className="ch-role-name">
                  <div className="ch-role-t">{r.t}</div>
                  <div className="ch-role-sub">{r.sub}{r.route && <> <C>{r.route}</C></>}</div>
                </div>
                <div className="ch-role-body">
                  <p className="ch-card-p ch-lh-16">{r.d}</p>
                  <div className="ch-badges">{r.tags.map((x) => <span key={x} className={`badge-${r.tone}`}>{x}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <hr className="ch-rule" />

        <div className="ch-col ch-gap-24">
          <h3 className="ch-h3">{UI.orderTitle}</h3>
          <p className="ch-body"><Rich text={UI.orderP} /></p>
          <Steps items={t.ORDER_STEPS} label={(i) => `${UI.step} ${i + 1}`} />
        </div>
      </div>
    </section>
  );
}

/* ---------- 03 · Kiến trúc ---------- */
function Architecture({ t }) {
  const { UI } = t;
  return (
    <section id="kien-truc" className="ch-sec">
      <div className="ch-wrap ch-gap-52">
        <Head n="03" label={UI.archLabel} title={UI.archTitle} lede={UI.archLede} />

        <div className="ch-diagram" role="group" aria-label={UI.diagram}>
          <div className="ch-row-wrap">
            {t.CLIENTS.map((c) => (
              <div key={c.code} className="ch-node ch-node-320">
                <div className={`ch-node-k tone-${c.tone}`}>{c.k}</div>
                <div className="ch-node-t">{c.t} · <C>{c.code}</C></div>
                <div className="ch-node-d">{c.d}</div>
              </div>
            ))}
          </div>
          <div className="ch-down" aria-hidden="true">↓</div>
          <div className="ch-node ch-node-auth">
            <div>
              <div className="ch-node-t">{UI.authT}</div>
              <div className="ch-node-d ch-fs-13">{UI.authD}</div>
            </div>
            <div className="ch-badges">
              {['ApiAgencyMiddleware', 'X-Agency-Code', 'DataAgency'].map((x) => <span key={x} className="badge-blue ch-mono">{x}</span>)}
            </div>
          </div>
          <div className="ch-down" aria-hidden="true">↓</div>
          <div className="ch-backend">
            <div className="ch-dark-k">{UI.backendK}</div>
            <div className="ch-pipe">
              {PIPELINE.map((p, i) => (
                <Fragment key={p}>
                  {i > 0 && <span className="ch-pipe-arrow" aria-hidden="true">→</span>}
                  <span className="ch-pipe-step">{p}</span>
                </Fragment>
              ))}
            </div>
            <div className="ch-backend-p"><Rich text={UI.backendP} /></div>
          </div>
          <div className="ch-down" aria-hidden="true">↓</div>
          <div className="ch-row-wrap">
            {t.STORES.map(([title, d], i) => (
              <div key={i} className="ch-node ch-node-240">
                <div className="ch-node-t ch-fs-14">{title}</div>
                <div className="ch-node-d ch-lh-15"><Rich text={d} /></div>
              </div>
            ))}
          </div>
        </div>

        <div className="ch-col ch-gap-22">
          <h3 className="ch-h3">{UI.tenancyTitle}</h3>
          <div className="ch-grid2">
            {t.TENANCY.map(([title, d], i) => (
              <div key={i} className="ch-card"><div className="ch-card-t">{title}</div><p className="ch-card-p ch-lh-16"><Rich text={d} /></p></div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 04 · Màn hình thật ---------- */
function Screens({ t }) {
  const { UI } = t;
  return (
    <section id="man-hinh" className="ch-sec">
      <div className="ch-wrap ch-gap-44">
        <Head n="04" label={UI.screensLabel} title={UI.screensTitle} lede={UI.screensLede} />
        {t.SCREENS.map((s, i) => (
          <figure key={s.src} className="ch-shot">
            <div className="ch-shot-head">
              <span className={`ch-mono ch-fs-12 tone-${s.tone}`}>{pad(i + 1)}</span>
              <h3 className="ch-shot-t">{s.t}</h3>
            </div>
            <figcaption className="ch-body ch-mw-900">{s.d}</figcaption>
            <img src={s.src} alt={s.alt} loading="lazy" />
          </figure>
        ))}
      </div>
    </section>
  );
}

/* ---------- 05 · Dòng tiền ---------- */
function Money({ t }) {
  const { UI } = t;
  return (
    <section id="dong-tien" className="ch-sec">
      <div className="ch-wrap ch-gap-52">
        <Head n="05" label={UI.moneyLabel} title={UI.moneyTitle} lede={UI.moneyLede} />

        <div className="ch-grid2">
          {t.BRANCHES.map((b) => (
            <div key={b.tone} className={`ch-branch branch-${b.tone}`}>
              <div className="ch-branch-k">{b.k}</div>
              <div className="ch-branch-t">{b.t}</div>
              <p><Rich text={b.d} /></p>
            </div>
          ))}
        </div>

        <div className="ch-col ch-gap-24">
          <h3 className="ch-h3">{UI.bankTitle}</h3>
          <Steps items={t.BANK_STEPS} />
        </div>

        <div className="ch-grid2">
          {t.MONEY_NOTES.map(([title, d], i) => (
            <div key={i} className="ch-card"><div className="ch-card-t">{title}</div><p className="ch-card-p ch-lh-16">{d}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- 06 · Bài toán kỹ thuật ---------- */
function Engineering({ t }) {
  const { UI } = t;
  return (
    <section id="ky-thuat" className="ch-sec">
      <div className="ch-wrap ch-gap-48">
        <Head n="06" label={UI.engLabel} title={UI.engTitle} lede={UI.engLede} />
        <div className="ch-col ch-gap-18">
          {t.PUZZLES.map((p, i) => (
            <article key={i} className="ch-puzzle">
              <div className={`ch-puzzle-n tone-${p.tone}`}>{pad(i + 1)}</div>
              <div className="ch-puzzle-body">
                <h3 className="ch-puzzle-t">{p.t}</h3>
                <p><Rich text={p.d} /></p>
              </div>
            </article>
          ))}
        </div>
        <div className="ch-card ch-card-soft ch-honest">
          <div className="ch-card-t">{UI.honestT}</div>
          <p className="ch-card-p ch-lh-165">{UI.honestP}</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- 07 · Công nghệ & kết quả ---------- */
function Stack({ t }) {
  const { UI } = t;
  return (
    <section id="cong-nghe" className="ch-sec ch-end">
      <div className="ch-wrap ch-gap-48">
        <Head n="07" label={UI.stackLabel} title={UI.stackTitle} />
        <div className="ch-grid2">
          <div className="ch-card ch-card-white ch-pad-26">
            <div className="ch-card-t ch-fs-17">Backend</div>
            <Chips items={BACKEND_STACK} />
            <p className="ch-card-p ch-lh-16">{UI.backendCard}</p>
          </div>
          <div className="ch-card ch-card-white ch-pad-26">
            <div className="ch-card-t ch-fs-17">Frontend</div>
            <Chips items={FRONTEND_STACK} />
            <p className="ch-card-p ch-lh-16">{UI.frontendCard}</p>
          </div>
        </div>

        <div className="ch-card ch-card-white ch-pad-26">
          <div className="ch-card-t ch-fs-17">{UI.principlesT}</div>
          <div className="ch-principles">
            {t.PRINCIPLES.map(([b, x]) => <div key={b}><B>{b}</B> {x}</div>)}
          </div>
        </div>

        <div className="ch-dark ch-summary">
          <div className="ch-summary-main">
            <div className="ch-dark-k">{UI.summaryK}</div>
            <p>{UI.summaryP}</p>
          </div>
          <div className="ch-summary-side">
            <div className="ch-fs-13 ch-c-soft">{UI.contact}</div>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">{bare(PROFILE.github)}</a>
            <div className="ch-fs-13 ch-c-soft ch-lh-16">{UI.summaryRole[0]}<br />{UI.summaryRole[1]}</div>
          </div>
        </div>

        <div className="ch-pager">
          <a href="#bia">{UI.toTop}</a>
          <Link to="/#p1">{UI.toPortfolio}</Link>
          <Link to="/mobile">02 · CloudHub Mobile →</Link>
        </div>
      </div>
    </section>
  );
}

export default function CloudHubCase() {
  const t = useT(CONTENT);
  usePage(t.UI.title, '#FFFFFF');
  return (
    <main className="ch">
      <Cover t={t} />
      <Context t={t} />
      <Architecture t={t} />
      <Screens t={t} />
      <Money t={t} />
      <Engineering t={t} />
      <Stack t={t} />
    </main>
  );
}
