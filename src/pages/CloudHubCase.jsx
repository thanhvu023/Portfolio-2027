import { Fragment } from 'react';
import { Link, usePage } from '../router.jsx';
import { PROFILE } from '../data.js';
import {
  BACKEND_STACK, BANK_STEPS, CLIENTS, FRONTEND_STACK, MAIN_STACK, MONEY_NOTES, ORDER_STEPS, PIPELINE,
  PRINCIPLES, PROBLEMS, ROLES, RULES, SCREENS, STATS, STORES, TIERS, TOC,
} from '../content/cloudhub.js';
import '../styles/cloudhub.css';

const pad = (n) => String(n).padStart(2, '0');
const bare = (url) => url.replace(/^https?:\/\//, '');
const C = ({ children }) => <code className="ch-code">{children}</code>;
const B = ({ children }) => <strong className="ch-strong">{children}</strong>;

function Head({ n, label, title, children }) {
  return (
    <div className="ch-head">
      <div className="ch-eyebrow">{n} — {label}</div>
      <h2 className="ch-h2">{title}</h2>
      {children && <p className="ch-lede">{children}</p>}
    </div>
  );
}

const Chips = ({ items }) => <div className="ch-chips">{items.map((t) => <span key={t}>{t}</span>)}</div>;

function Steps({ items, label = (i) => pad(i + 1) }) {
  return (
    <div className="ch-steps">
      {items.map(([t, d, hot], i) => (
        <Fragment key={t}>
          {i > 0 && <span className="ch-step-sep" aria-hidden="true">›</span>}
          <div className={hot ? 'ch-step hot' : 'ch-step'}>
            <div className="ch-step-n">{label(i)}</div>
            <div className="ch-step-t">{t}</div>
            <div className="ch-step-d">{d}</div>
          </div>
        </Fragment>
      ))}
    </div>
  );
}

/* ---------- 01 · Bìa & tổng quan ---------- */
function Cover() {
  return (
    <section id="bia" className="ch-sec ch-cover">
      <div className="ch-wrap ch-gap-56">
        <div className="ch-top">
          <div className="ch-brand">
            <div className="ch-logo" aria-hidden="true">CH</div>
            <div><div className="ch-brand-name">CloudHub</div><div className="ch-brand-sub">Agency Platform</div></div>
          </div>
          <Link to="/#p1" className="ch-back">← {PROFILE.name} · Portfolio</Link>
        </div>

        <div className="ch-hero">
          <div className="ch-live"><span aria-hidden="true" />Sản phẩm đang vận hành </div>
          <h1 className="ch-h1">Nền tảng bán và vận hành VPS<br />theo mô hình đại lý ba tầng</h1>
          <p className="ch-hero-p">CloudHub cho phép một đại lý mở shop bán VPS white-label mà không cần đội kỹ thuật: cửa hàng cho khách, cấp phát máy chủ tự động, dòng tiền khép kín (nạp — trừ — hoàn), email và thông báo theo thương hiệu riêng, cùng bảng điều khiển vận hành cho chủ shop.</p>
        </div>

        <div className="ch-grid3">
          {TIERS.map((t) => (
            <div key={t.k} className="ch-card ch-card-white">
              <div className={`ch-tier tone-${t.tone}`}>{t.k}</div>
              <div className="ch-card-t">{t.t}</div>
              <p className="ch-card-p">{t.d}</p>
            </div>
          ))}
        </div>

        <div className="ch-dark">
          <div className="ch-dark-k">Quy mô mã nguồn (đếm trực tiếp trong hai repo)</div>
          <div className="ch-stats">
            {STATS.map(([v, l]) => (
              <div key={l}><div className="ch-stat-v">{v}</div><div className="ch-stat-l">{l}</div></div>
            ))}
          </div>
        </div>

        <div className="ch-split">
          <div className="ch-split-col">
            <div className="ch-k">Vai trò trong dự án</div>
            <div className="ch-role">Full-stack developer — làm cả backend Laravel và frontend React, từ nghiệp vụ dòng tiền ở tầng repository tới giao diện khách và giao diện đại lý.</div>
            <div className="ch-small">2026 – nay · Đội 3 người: 2 full-stack và 1 lead</div>
          </div>
          <div className="ch-split-col">
            <div className="ch-k">Công nghệ chính</div>
            <Chips items={MAIN_STACK} />
          </div>
        </div>

        <nav className="ch-toc" aria-label="Các phần của case study">
          {TOC.map((s) => (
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
function Context() {
  return (
    <section id="boi-canh" className="ch-sec">
      <div className="ch-wrap ch-gap-56">
        <Head n="02" label="BỐI CẢNH" title="Một người bán lại VPS không nên phải tự viết phần mềm">
          Thị trường VPS Việt Nam có rất nhiều đại lý nhỏ: họ mua tài nguyên sỉ rồi bán lẻ cho khách. Trước CloudHub, mỗi người phải tự dựng website, tự đối soát sao kê ngân hàng, tự gửi IP và mật khẩu qua chat, tự nhớ ai sắp hết hạn. CloudHub gom toàn bộ phần đó thành một nền tảng dùng chung, nhưng mỗi đại lý vẫn giữ nguyên thương hiệu, giá bán và dữ liệu khách của riêng mình.
        </Head>

        <div className="ch-grid3">
          {PROBLEMS.map(([t, d]) => (
            <div key={t} className="ch-card ch-card-soft"><div className="ch-card-t">{t}</div><p className="ch-card-p">{d}</p></div>
          ))}
        </div>

        <hr className="ch-rule" />

        <div className="ch-col ch-gap-28">
          <div className="ch-subhead">
            <div className="ch-eyebrow tone-blue">BA VAI TRÒ, BA GIAO DIỆN</div>
            <h3 className="ch-h3">Cùng một hệ thống, quyền hạn lồng nhau</h3>
          </div>
          <div className="ch-col ch-gap-16">
            {ROLES.map((r) => (
              <div key={r.t} className={`ch-role-card edge-${r.tone}`}>
                <div className="ch-role-name">
                  <div className="ch-role-t">{r.t}</div>
                  <div className="ch-role-sub">{r.sub}{r.route && <> <C>{r.route}</C></>}</div>
                </div>
                <div className="ch-role-body">
                  <p className="ch-card-p ch-lh-16">{r.d}</p>
                  <div className="ch-badges">{r.tags.map((t) => <span key={t} className={`badge-${r.tone}`}>{t}</span>)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <hr className="ch-rule" />

        <div className="ch-col ch-gap-24">
          <h3 className="ch-h3">Vòng đời một đơn hàng</h3>
          <p className="ch-body">Mỗi bước đều sinh ra bản ghi trong <C>log_activities</C>, một thông báo trong ứng dụng, và một email gửi qua hàng đợi bằng SMTP của chính đại lý.</p>
          <Steps items={ORDER_STEPS} label={(i) => `BƯỚC ${i + 1}`} />
        </div>
      </div>
    </section>
  );
}

/* ---------- 03 · Kiến trúc ---------- */
function Architecture() {
  return (
    <section id="kien-truc" className="ch-sec">
      <div className="ch-wrap ch-gap-52">
        <Head n="03" label="KIẾN TRÚC" title="Hai repo, một hợp đồng API, nhiều đại lý trên cùng một cơ sở dữ liệu">
          Backend Laravel phục vụ cả ba vai trò qua một bộ API thống nhất. Frontend React là một ứng dụng duy nhất, tách giao diện khách và giao diện đại lý theo route. Mọi phản hồi đều có dạng <C>{'{ error, message, data }'}</C> và frontend dựa vào <C>error === 0</C>, không dựa HTTP status.
        </Head>

        <div className="ch-diagram" role="group" aria-label="Sơ đồ kiến trúc: trình duyệt, lớp xác thực, backend Laravel, lưu trữ và dịch vụ ngoài">
          <div className="ch-row-wrap">
            {CLIENTS.map((c) => (
              <div key={c.k} className="ch-node ch-node-320">
                <div className={`ch-node-k tone-${c.tone}`}>{c.k}</div>
                <div className="ch-node-t">{c.t} · <C>{c.code}</C></div>
                <div className="ch-node-d">{c.d}</div>
              </div>
            ))}
          </div>
          <div className="ch-down" aria-hidden="true">↓</div>
          <div className="ch-node ch-node-auth">
            <div>
              <div className="ch-node-t">Lớp xác thực &amp; định tuyến tenant</div>
              <div className="ch-node-d ch-fs-13">JWT cho SPA · session cho khu SA · rate-limit tách bucket theo nhóm route</div>
            </div>
            <div className="ch-badges">
              {['ApiAgencyMiddleware', 'X-Agency-Code', 'DataAgency'].map((t) => <span key={t} className="badge-blue ch-mono">{t}</span>)}
            </div>
          </div>
          <div className="ch-down" aria-hidden="true">↓</div>
          <div className="ch-backend">
            <div className="ch-dark-k">BACKEND LARAVEL — LUỒNG CHUẨN</div>
            <div className="ch-pipe">
              {PIPELINE.map((p, i) => (
                <Fragment key={p}>
                  {i > 0 && <span className="ch-pipe-arrow" aria-hidden="true">→</span>}
                  <span className="ch-pipe-step">{p}</span>
                </Fragment>
              ))}
            </div>
            <div className="ch-backend-p">Controller tách theo vai trò — <C>Customer/</C>, <C>AgencyAdmin/</C>, <C>SuperAdmin/</C> — nhưng dùng chung tầng repository, nên một quy tắc nghiệp vụ chỉ được viết một lần.</div>
          </div>
          <div className="ch-down" aria-hidden="true">↓</div>
          <div className="ch-row-wrap">
            {STORES.map(([t, d]) => (
              <div key={t} className="ch-node ch-node-240">
                <div className="ch-node-t ch-fs-14">{t}</div>
                <div className="ch-node-d ch-lh-15">{t === 'MySQL' ? <>68 model · 115 migration · mọi bảng nghiệp vụ mang <C>agency_id</C></> : d}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="ch-col ch-gap-22">
          <h3 className="ch-h3">Multi-tenant: cô lập bằng kỷ luật truy vấn</h3>
          <div className="ch-grid2">
            <div className="ch-card"><div className="ch-card-t">Một cơ sở dữ liệu, nhiều shop</div><p className="ch-card-p ch-lh-16">Middleware xác định đại lý từ header rồi gắn vào request; gần như mọi truy vấn phải lọc theo <C>agency_id</C>. Tra cứu cấu hình dùng chung — ngân hàng, SMTP, VietQR — nếu quên lọc tenant sẽ bốc trúng cấu hình của đại lý khác và sinh mã QR sai số tài khoản.</p></div>
            <div className="ch-card"><div className="ch-card-t">Hai cách nhận diện đại lý</div><p className="ch-card-p ch-lh-16">Web gửi header <C>DataAgency</C> chứa bộ credential; client di động dùng <C>X-Agency-Code</C> là mã công khai và chỉ chấp nhận đại lý đang hoạt động. Có cả hai thì credential thắng, và không có đường lùi âm thầm khi credential sai.</p></div>
            <div className="ch-card"><div className="ch-card-t">Kế thừa thay vì nhân bản</div><p className="ch-card-p ch-lh-16">Đại lý mới kế thừa mẫu email hệ thống của Super Admin và chỉ tạo bản riêng khi bấm &quot;Tùy chỉnh&quot;. Trước đây mỗi đại lý được clone một bộ mẫu, sửa lỗi chính tả ở mẫu gốc không bao giờ lan tới các shop đã tạo.</p></div>
            <div className="ch-card"><div className="ch-card-t">Nhật ký là công dân hạng nhất</div><p className="ch-card-p ch-lh-16">Mọi hành động đi qua một service ghi log duy nhất với quy ước ba cột: ai thực hiện, loại đối tượng nào bị tác động, hành động cụ thể là gì. Nhờ đó giao diện lọc được nhật ký mà không cần mỗi màn hình tự quy ước riêng.</p></div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- 04 · Màn hình thật ---------- */
function Screens() {
  return (
    <section id="man-hinh" className="ch-sec">
      <div className="ch-wrap ch-gap-44">
        <Head n="04" label="GIAO DIỆN" title="Sáu màn hình, ba tầng quyền hạn">
          Ảnh chụp từ hệ thống đang chạy. Toàn bộ giao diện tiếng Việt, tiền một định dạng duy nhất, và mỗi con số chỉ có một nguồn tính.
        </Head>
        {SCREENS.map((s, i) => (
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
function Money() {
  return (
    <section id="dong-tien" className="ch-sec">
      <div className="ch-wrap ch-gap-52">
        <Head n="05" label="DÒNG TIỀN" title="Hai cái ví, một sổ cái, không có số dư âm">
          Đây là vùng nhạy cảm nhất của hệ thống. Tiền chảy theo hai nhánh song song — khách nạp vào ví của mình tại shop, đại lý nạp credit cho nền tảng — và hai nhánh này không bao giờ được cộng nhầm sang nhau.
        </Head>

        <div className="ch-grid2">
          <div className="ch-branch branch-pink">
            <div className="ch-branch-k">NHÁNH A</div>
            <div className="ch-branch-t">Khách → ví khách tại shop</div>
            <p>Khách chuyển khoản theo mã QR sinh từ cấu hình ngân hàng của chính đại lý. Webhook ngân hàng bóc mã giao dịch, tìm khoản chờ duyệt tương ứng và cộng vào ví khách; phần còn lại đại lý xác nhận tay.</p>
          </div>
          <div className="ch-branch branch-blue">
            <div className="ch-branch-k">NHÁNH B</div>
            <div className="ch-branch-t">Đại lý → credit nền tảng</div>
            <p>Đại lý nạp credit để mua tài nguyên gốc. Cùng một webhook, nhưng định tuyến theo <em>loại khoản thanh toán</em> chứ không theo cấu hình tài khoản — token chỉ là cửa xác thực, không phải thứ quyết định tiền vào ví nào.</p>
          </div>
        </div>

        <div className="ch-col ch-gap-24">
          <h3 className="ch-h3">Auto-banking: từ tin nhắn ngân hàng đến số dư</h3>
          <Steps items={BANK_STEPS} />
        </div>

        <div className="ch-grid2">
          {MONEY_NOTES.map(([t, d]) => (
            <div key={t} className="ch-card"><div className="ch-card-t">{t}</div><p className="ch-card-p ch-lh-16">{d}</p></div>
          ))}
        </div>

      
      </div>
    </section>
  );
}

/* ---------- 06 · Bài toán kỹ thuật ---------- */
const PUZZLES = [
  { tone: 'pink', t: 'Super Admin đăng nhập hộ đại lý mà không để lọt danh tính', d: <>Khu quản trị nền tảng dùng session, giao diện đại lý dùng JWT ở tên miền khác. Bàn giao phiên bằng <B>vé một lần</B>: băm trước khi lưu, sống 180 giây, khóa dòng khi tiêu thụ, và truyền qua fragment của URL chứ không phải query — query sẽ đi vào access log của đại lý và header giới thiệu của mọi tài nguyên bên thứ ba trên trang đó. Phiên hỗ trợ không được cấp refresh token (nếu không nó sẽ hóa thành phiên đăng nhập thật kéo dài bảy ngày), không được cấp vé realtime (đó là danh tính sống của đại lý trong chat), và khi thoát thì token bị vô hiệu ngay chứ không chỉ ghi một dòng nhật ký.</> },
  { tone: 'pink', t: 'Một dịch vụ ngoài chết làm treo cả trang đăng nhập', d: <>Lời gọi sang dịch vụ realtime nằm thẳng trong request đăng nhập và duyệt thanh toán. Bản cũ đặt timeout 30 giây mà không đặt timeout kết nối, nên mỗi lần đăng nhập treo đúng 30 giây khi dịch vụ đó chết. Lời giải gồm ba lớp: thoát ngay khi chưa cấu hình, hạ timeout kết nối xuống 2 giây, và một <B>circuit breaker</B> bật cờ trong 60 giây khi gặp lỗi kết nối để các request tiếp theo bỏ qua tức thì. Chỉ lỗi kết nối mới bật cờ — lỗi 4xx/5xx nghĩa là máy chủ vẫn sống và vẫn trả lời nhanh. Có test khóa hành vi này lại.</> },
  { tone: 'blue', t: 'Nghìn truy vấn cho một danh sách', d: <>Dựng danh sách VPS sinh truy vấn tra cứu tài nguyên bổ sung cho từng máy: <B>1.036 truy vấn cho 195 máy</B>. Ghi nhớ kết quả tra cứu theo từng lần dựng danh sách đưa con số về 116. Bộ nhớ đệm cố ý gắn với đối tượng chứ không phải biến tĩnh hay cache ngoài — biến tĩnh sống dai qua các job trong worker hàng đợi, còn cache ngoài kéo theo bài toán vô hiệu hóa. Song song đó là thêm index cho các cột lọc trên bảng lớn và thay việc nạp quan hệ chỉ để đếm bằng đếm trực tiếp.</> },
  { tone: 'blue', t: 'Mẫu email do người dùng nhập, nhưng không được chạy code', d: <>Đại lý tự soạn mẫu email bằng trình soạn thảo giàu định dạng. Dùng engine template của framework để render nghĩa là cho phép chạy mã trên máy chủ. Hệ thống cố ý dùng <B>placeholder phẳng</B> và thay chuỗi thuần. Kèm theo là một lệnh chuyển đổi dữ liệu cũ sang dạng mới — khó ở chỗ trình soạn thảo chèn thẻ HTML vào giữa biểu thức, nên tìm-thay chuỗi thông thường không ăn.</> },
  { tone: 'gold', t: 'Thông báo Telegram mà không có bot dùng chung', d: <>Vì lý do thương hiệu, tin nhắn phải đến từ bot của chính đại lý: mỗi người tự tạo bot rồi dán token, hệ thống tự xác thực và đăng ký webhook với một khóa bí mật riêng cho bot đó. Token không bao giờ hiển thị lại. Nghiệp vụ chỉ báo &quot;vừa xảy ra chuyện gì&quot; cho <B>một lớp điều phối trung tâm</B>; lớp này quyết định gửi đi đâu và không bao giờ ném lỗi ngược lên — Telegram hỏng không được phép kéo đổ một giao dịch thanh toán. Tùy chọn lưu dạng danh sách <em>bị tắt</em>, nên thêm loại thông báo mới là mọi đại lý tự động nhận.</> },
  { tone: 'gold', t: 'Realtime chưa sẵn sàng thì polling phải tự hiệu chỉnh', d: <>Hạ tầng socket có nhưng chưa bật ở môi trường thật, nên giao diện chạy bằng polling. Nhịp poll <B>tự điều chỉnh theo thực tế</B>: nhanh khi socket im lặng, thưa hẳn khi socket đã chứng minh có đẩy tin về. Thông báo và số dư gộp chung một endpoint duy nhất, poll 60 giây và giãn thành 5 phút khi tab bị ẩn — vì đây là request chạy cho mọi người đăng nhập, ở mọi trang.</> },
];

function Engineering() {
  return (
    <section id="ky-thuat" className="ch-sec">
      <div className="ch-wrap ch-gap-48">
        <Head n="06" label="KỸ THUẬT" title="Sáu bài toán khó và cách giải">
          Một số vấn đề đã gặp thật trong vận hành.
        </Head>
        <div className="ch-col ch-gap-18">
          {PUZZLES.map((p, i) => (
            <article key={p.t} className="ch-puzzle">
              <div className={`ch-puzzle-n tone-${p.tone}`}>{pad(i + 1)}</div>
              <div className="ch-puzzle-body">
                <h3 className="ch-puzzle-t">{p.t}</h3>
                <p>{p.d}</p>
              </div>
            </article>
          ))}
        </div>
        <div className="ch-card ch-card-soft ch-honest">
          <div className="ch-card-t">Những gì còn dang dở</div>
          <p className="ch-card-p ch-lh-165">Realtime qua socket chưa bật ở môi trường thật. Hoàn tiền mới hỗ trợ hoàn toàn phần, chưa hoàn một phần. Một số luồng hoàn tiền chưa có test riêng. Màu chữ phụ ở cỡ 10–11px mới đạt khoảng 2.85:1, chưa đạt chuẩn tương phản WCAG AA. Frontend chưa có test runner, hiện dùng bước biên dịch kiểu làm cửa kiểm tra bắt buộc.</p>
        </div>
      </div>
    </section>
  );
}

/* ---------- 07 · Công nghệ & kết quả ---------- */
function Stack() {
  return (
    <section id="cong-nghe" className="ch-sec ch-end">
      <div className="ch-wrap ch-gap-48">
        <Head n="07" label="CÔNG NGHỆ" title=" Các công nghệ và cách làm việc" />
        <div className="ch-grid2">
          <div className="ch-card ch-card-white ch-pad-26">
            <div className="ch-card-t ch-fs-17">Backend</div>
            <Chips items={BACKEND_STACK} />
            <p className="ch-card-p ch-lh-16">Kiến trúc Controller → Factory → Repository, tách controller theo ba vai trò nhưng dùng chung tầng nghiệp vụ. Test chạy trên SQLite in-memory, nên mọi câu SQL thô phải hợp lệ với cả MySQL lẫn SQLite.</p>
          </div>
          <div className="ch-card ch-card-white ch-pad-26">
            <div className="ch-card-t ch-fs-17">Frontend</div>
            <Chips items={FRONTEND_STACK} />
            <p className="ch-card-p ch-lh-16">Một ứng dụng phục vụ cả hai giao diện, chia theo route. State tách đôi: Redux giữ phiên và cấu hình, React Query giữ dữ liệu máy chủ. Mỗi dữ kiện nghiệp vụ chỉ có một hàm tính duy nhất, dùng chung giữa các trang.</p>
          </div>
        </div>

        <div className="ch-card ch-card-white ch-pad-26">
          <div className="ch-card-t ch-fs-17">Nguyên tắc làm việc trong dự án</div>
          <div className="ch-principles">
            {PRINCIPLES.map(([b, t]) => <div key={b}><B>{b}</B> {t}</div>)}
          </div>
        </div>

        <div className="ch-dark ch-summary">
          <div className="ch-summary-main">
            <div className="ch-dark-k">Hệ thống này</div>
            <p>Là một nền tảng SaaS ba tầng, xử lý tiền thật và máy chủ thật, với white-label là ràng buộc cứng chứ không phải tùy chọn.</p>
          </div>
          <div className="ch-summary-side">
            <div className="ch-fs-13 ch-c-soft">Liên hệ</div>
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={PROFILE.github} target="_blank" rel="noreferrer">{bare(PROFILE.github)}</a>
            <div className="ch-fs-13 ch-c-soft ch-lh-16">Full-stack developer · Laravel &amp; React<br />Đội 3 người · 2026 – nay</div>
          </div>
        </div>

        <div className="ch-pager">
          <a href="#bia">↑ Về đầu case study</a>
          <Link to="/#p1">← Về portfolio</Link>
          <Link to="/mobile">02 · CloudHub Mobile →</Link>
        </div>
      </div>
    </section>
  );
}

export default function CloudHubCase() {
  usePage('CloudHub — Portfolio hệ thống quản lý VPS đa cấp · Huynh Thanh Vu', '#FFFFFF');
  return (
    <main className="ch">
      <Cover />
      <Context />
      <Architecture />
      <Screens />
      <Money />
      <Engineering />
      <Stack />
    </main>
  );
}
