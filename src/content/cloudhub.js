// Nội dung case study "CloudHub — Portfolio hệ thống quản lý VPS đa cấp". L(vi, en): chuỗi song ngữ.
// tone: blue = Super Admin, gold = Đại lý, pink = Khách hàng.
// Chuỗi có định dạng (render bằng <Rich>): `code`, **đậm**, *nghiêng*.
import { L } from '../i18n.jsx';

export const TOC = [
  { id: 'boi-canh', n: '02', t: L('Bối cảnh & ba vai trò', 'Context & three roles'), tone: 'blue' },
  { id: 'kien-truc', n: '03', t: L('Kiến trúc hệ thống', 'System architecture'), tone: 'blue' },
  { id: 'man-hinh', n: '04', t: L('Màn hình thật', 'Real screens'), tone: 'blue' },
  { id: 'dong-tien', n: '05', t: L('Dòng tiền & auto-banking', 'Money flow & auto-banking'), tone: 'pink' },
  { id: 'ky-thuat', n: '06', t: L('Bài toán kỹ thuật', 'Engineering problems'), tone: 'pink' },
  { id: 'cong-nghe', n: '07', t: L('Công nghệ & kết quả', 'Stack & outcome'), tone: 'pink' },
];

export const TIERS = [
  { tone: 'blue', k: L('Tầng 1 · Super Admin', 'Tier 1 · Super Admin'), t: L('Chủ hạ tầng', 'Infrastructure owner'), d: L(
    'Quản lý đại lý, gói gốc, kho VPS, duyệt nạp credit cho đại lý, mẫu email hệ thống, đăng nhập hộ đại lý để hỗ trợ.',
    'Manages agencies, base plans and the VPS inventory, approves agency credit top-ups, owns system email templates and can sign in as an agency to help.',
  ) },
  { tone: 'gold', k: L('Tầng 2 · Đại lý', 'Tier 2 · Agency'), t: L('Chủ shop bán lại', 'Reseller shop owner'), d: L(
    'Đặt giá sản phẩm riêng, quản lý khách và đơn, xác nhận nạp tiền, cấu hình ngân hàng — email — Telegram — thương hiệu của chính mình.',
    'Sets their own prices, manages customers and orders, confirms top-ups, and configures their own bank, email, Telegram and branding.',
  ) },
  { tone: 'pink', k: L('Tầng 3 · Khách hàng', 'Tier 3 · Customer'), t: L('Người thuê VPS', 'VPS tenant'), d: L(
    'Mua gói, nạp tiền qua chuyển khoản, nhận IP và mật khẩu tự động, gia hạn, theo dõi tài nguyên, mở ticket hỗ trợ.',
    'Buys plans, tops up by bank transfer, receives IP and password automatically, renews, tracks resources and opens support tickets.',
  ) },
];

export const STATS = [
  ['280+', L('route API cho cả ba vai trò', 'API routes across all three roles')],
  ['68', L('Eloquent model · 115 migration', 'Eloquent models · 115 migrations')],
  ['47', L('repository qua Factory pattern', 'repositories via the Factory pattern')],
  ['80', L('lớp test PHPUnit (SQLite in-memory)', 'PHPUnit test classes (in-memory SQLite)')],
  ['370', L('file TypeScript/TSX ở frontend', 'TypeScript/TSX files in the frontend')],
  ['24', L('service nền + 12 queue job', 'background services + 12 queue jobs')],
];

export const MAIN_STACK = ['Laravel 12', 'PHP 8.2', 'JWT Auth', 'MySQL', 'Redis', 'React 19', 'TypeScript', 'Tailwind v4', 'React Query', 'Socket.IO'];

export const PROBLEMS = [
  [L('Vấn đề 1 · Đối soát thủ công', 'Problem 1 · Manual reconciliation'), L(
    'Khách chuyển khoản xong phải nhắn tin báo, đại lý mở app ngân hàng kiểm tra rồi cộng tiền bằng tay. Sai sót và chậm trễ là chuyện thường ngày.',
    'After a transfer the customer had to message the shop, and the agency opened its banking app to check and credit the balance by hand. Mistakes and delays happened every day.',
  )],
  [L('Vấn đề 2 · Cấp máy bằng tay', 'Problem 2 · Manual provisioning'), L(
    'Mỗi đơn mới là một lần đăng nhập vào trang nhà cung cấp, tạo máy, chép IP và mật khẩu, rồi gửi cho khách qua Zalo.',
    'Every new order meant logging into the provider’s site, creating the machine, copying IP and password, then sending them to the customer over Zalo.',
  )],
  [L('Vấn đề 3 · Không có sổ sách', 'Problem 3 · No ledger'), L(
    'Tiền vào, tiền ra, ai gia hạn, ai được hoàn — tất cả nằm trong trí nhớ và lịch sử chat. Không tra được, không đối chiếu được.',
    'Money in, money out, who renewed, who was refunded — all of it lived in memory and chat history. Nothing could be looked up or reconciled.',
  )],
];

export const ROLES = [
  { tone: 'blue', t: 'Super Admin', sub: L('Giao diện Blade trong Laravel', 'Blade views inside Laravel'), d: L(
    'Sở hữu hạ tầng và danh mục gói gốc. Tạo đại lý, nạp credit cho đại lý, quản lý toàn bộ kho VPS, duyệt thanh toán cấp đại lý, soạn 16 loại mẫu email hệ thống, và đăng nhập hộ đại lý bằng vé một lần khi cần hỗ trợ.',
    'Owns the infrastructure and the base plan catalogue. Creates agencies, tops up their credit, manages the whole VPS inventory, approves agency-level payments, writes 16 kinds of system email templates, and signs in as an agency with a one-time ticket when support is needed.',
  ), tags: [L('16 controller', '16 controllers'), L('Duyệt nạp credit', 'Credit approval'), 'Impersonate'] },
  { tone: 'gold', t: L('Đại lý (Agency Admin)', 'Agency (Agency Admin)'), sub: L('React SPA, route', 'React SPA, route'), route: '/admin', d: L(
    'Vận hành trọn vẹn một shop: khách hàng và nhóm khách, sản phẩm và bảng giá riêng, đơn hàng, kho VPS, gói tài nguyên, xác nhận nạp tiền, auto-banking, email, ticket, chat, popup quảng cáo, mã khuyến mãi, blog hướng dẫn, nhật ký hoạt động.',
    'Runs a whole shop: customers and customer groups, products and their own price list, orders, VPS inventory, resource packs, top-up confirmation, auto-banking, email, tickets, chat, promo popups, discount codes, a how-to blog and an activity log.',
  ), tags: [L('20 controller', '20 controllers'), 'White-label', L('Bot Telegram riêng', 'Own Telegram bot')] },
  { tone: 'pink', t: L('Khách hàng', 'Customer'), sub: L('React SPA, route', 'React SPA, route'), route: '/customer', d: L(
    'Mua và tự phục vụ: trang chủ shop, danh sách gói, đặt hàng, hóa đơn, nạp tiền bằng QR ngân hàng, dịch vụ của tôi, chi tiết VPS (bật/tắt/khởi động lại/đổi hệ điều hành), gia hạn và tự động gia hạn, gói tài nguyên dùng chung, lịch sử giao dịch, ticket và chat.',
    'Buys and self-serves: shop home, plan list, checkout, invoices, top-up by bank QR, My services, VPS detail (start/stop/reboot/reinstall OS), renewal and auto-renewal, shared resource packs, transaction history, tickets and chat.',
  ), tags: [L('13 controller', '13 controllers'), L('Tự phục vụ 100%', '100% self-service'), L('Thương hiệu đại lý', 'Agency branding')] },
];

export const ORDER_STEPS = [
  [L('Chọn gói', 'Pick a plan'), L('Giá do đại lý đặt trên gói gốc', 'Price set by the agency on top of a base plan')],
  [L('Tạo đơn', 'Create order'), L('Tổng tiền do server tính, không tin client', 'Total computed on the server, never trusted from the client')],
  [L('Trừ số dư', 'Debit balance'), L('Transaction + khóa dòng, ghi payment log', 'Transaction + row lock, written to the payment log'), true],
  [L('Cấp VPS', 'Provision VPS'), L('Queue job gọi nhà cung cấp, cấp fail thì hoàn tiền', 'A queue job calls the provider; refund if provisioning fails')],
  [L('Gửi thông tin', 'Send details'), L('Email IP + mật khẩu, thông báo, Telegram', 'Email with IP + password, notification, Telegram')],
  [L('Gia hạn', 'Renew'), L('Cron nhắc hạn, tự động gia hạn trước 1 ngày', 'Cron reminders, auto-renew one day ahead')],
];

export const CLIENTS = [
  { tone: 'pink', k: L('TRÌNH DUYỆT KHÁCH', 'CUSTOMER BROWSER'), t: 'React SPA', code: '/customer', d: L('Shop theo thương hiệu đại lý', 'Shop under the agency’s brand') },
  { tone: 'gold', k: L('TRÌNH DUYỆT ĐẠI LÝ', 'AGENCY BROWSER'), t: 'React SPA', code: '/admin', d: L('Bảng điều khiển vận hành shop', 'Shop operations dashboard') },
  { tone: 'blue', k: L('TRÌNH DUYỆT SUPER ADMIN', 'SUPER ADMIN BROWSER'), t: 'Blade · session', code: 'web', d: L('Khu quản trị nền tảng', 'Platform admin area') },
];

export const PIPELINE = ['routes/api.php', 'Controller', 'Factory', 'Repository', 'Model'];

export const STORES = [
  ['MySQL', L('68 model · 115 migration · mọi bảng nghiệp vụ mang `agency_id`', '68 models · 115 migrations · every business table carries `agency_id`')],
  ['Redis + Queue worker', L('12 job: cấp VPS, gia hạn, nâng cấp, kiểm tra sức khỏe máy, gửi mail, gửi Telegram', '12 jobs: provision, renew, upgrade, machine health checks, mail, Telegram')],
  ['Cron', L('Nhắc hết hạn, tự động gia hạn, hủy đơn treo, dọn bảng chống brute-force', 'Expiry reminders, auto-renewal, cancelling stuck orders, clearing the brute-force table')],
  [L('Dịch vụ ngoài', 'External services'), L('API nhà cung cấp VPS · webhook ngân hàng Pay2S · VietQR · Telegram Bot API · SMTP riêng từng đại lý', 'VPS provider API · Pay2S bank webhook · VietQR · Telegram Bot API · per-agency SMTP')],
];

export const TENANCY = [
  [L('Một cơ sở dữ liệu, nhiều shop', 'One database, many shops'), L(
    'Middleware xác định đại lý từ header rồi gắn vào request; gần như mọi truy vấn phải lọc theo `agency_id`. Tra cứu cấu hình dùng chung — ngân hàng, SMTP, VietQR — nếu quên lọc tenant sẽ bốc trúng cấu hình của đại lý khác và sinh mã QR sai số tài khoản.',
    'Middleware resolves the agency from a header and attaches it to the request; almost every query must filter by `agency_id`. Lookups of shared config — bank, SMTP, VietQR — that forget the tenant filter pick up another agency’s settings and generate a QR code for the wrong account.',
  )],
  [L('Hai cách nhận diện đại lý', 'Two ways to identify an agency'), L(
    'Web gửi header `DataAgency` chứa bộ credential; client di động dùng `X-Agency-Code` là mã công khai và chỉ chấp nhận đại lý đang hoạt động. Có cả hai thì credential thắng, và không có đường lùi âm thầm khi credential sai.',
    'The web app sends a `DataAgency` header with credentials; the mobile client uses `X-Agency-Code`, a public code that only resolves active agencies. When both are present the credentials win, and there is no silent fallback when they are wrong.',
  )],
  [L('Kế thừa thay vì nhân bản', 'Inherit, don’t copy'), L(
    'Đại lý mới kế thừa mẫu email hệ thống của Super Admin và chỉ tạo bản riêng khi bấm "Tùy chỉnh". Trước đây mỗi đại lý được clone một bộ mẫu, sửa lỗi chính tả ở mẫu gốc không bao giờ lan tới các shop đã tạo.',
    'New agencies inherit the Super Admin’s system email templates and only get their own copy when they press "Customise". Previously every agency got a cloned set, so a typo fixed in the original never reached existing shops.',
  )],
  [L('Nhật ký là công dân hạng nhất', 'The activity log is first-class'), L(
    'Mọi hành động đi qua một service ghi log duy nhất với quy ước ba cột: ai thực hiện, loại đối tượng nào bị tác động, hành động cụ thể là gì. Nhờ đó giao diện lọc được nhật ký mà không cần mỗi màn hình tự quy ước riêng.',
    'Every action goes through a single logging service with a three-column convention: who did it, what kind of object it touched, and what exactly happened. The UI can filter the log without each screen inventing its own scheme.',
  )],
];

export const SCREENS = [
  { tone: 'pink', t: L('Trang chủ khách hàng', 'Customer home'), src: '/cloudhub/customer-home.png', d: L(
    'Số dư và nút nạp tiền ở tầm mắt đầu tiên; bốn thẻ trạng thái VPS đếm bằng đúng bộ lọc của backend nên không lệch với trang dịch vụ. Giao diện mang thương hiệu của đại lý, không phải của nền tảng.',
    'Balance and the top-up button sit at first glance; the four VPS status cards count with the exact backend filters, so they never disagree with the services page. The UI wears the agency’s brand, not the platform’s.',
  ), alt: L(
    'Trang chủ khách hàng: lời chào, số dư khả dụng, bốn thẻ thống kê VPS, danh sách cần gia hạn, thông báo gần đây, biểu đồ chi tiêu và thông tin tài khoản',
    'Customer home: greeting, available balance, four VPS stat cards, services due for renewal, recent notifications, a spending chart and account info',
  ) },
  { tone: 'gold', t: L('Bảng điều khiển đại lý', 'Agency dashboard'), src: '/cloudhub/agency-dashboard.png', d: L(
    'Sáu con số vận hành một shop — VPS, khách, đơn, doanh thu tháng, tổng nạp, tổng chi — đều đếm ở tầng cơ sở dữ liệu chứ không tải danh sách về trình duyệt rồi tự cộng.',
    'The six numbers that run a shop — VPS, customers, orders, monthly revenue, total top-ups, total spend — are all counted in the database, not by downloading lists into the browser and adding them up.',
  ), alt: L(
    'Bảng điều khiển đại lý: sáu thẻ thống kê gồm tổng VPS, khách hàng, đơn hàng, doanh thu tháng, tổng đã nạp, tổng đã chi; khối truy cập nhanh và thông báo gần đây',
    'Agency dashboard: six stat cards for total VPS, customers, orders, monthly revenue, total topped up and total spent; quick links and recent notifications',
  ) },
  { tone: 'blue', t: L('Bảng điều khiển Super Admin', 'Super Admin dashboard'), src: '/cloudhub/sa-dashboard.png', d: L(
    'Nhìn xuyên suốt mọi đại lý: gói gốc của nền tảng tách khỏi sản phẩm từng đại lý bày bán, và khoản đại lý nạp cho nền tảng đi đường riêng với khoản khách nạp cho đại lý.',
    'A view across every agency: the platform’s base plans are kept apart from the products each agency sells, and what agencies pay the platform travels separately from what customers pay agencies.',
  ), alt: L(
    'Dashboard Super Admin: bốn thẻ tổng quan đại lý, VPS, đơn hàng tháng, quản lý thanh toán; khối tài khoản và đại lý, khối gói và sản phẩm, biểu đồ xu hướng 14 ngày',
    'Super Admin dashboard: four overview cards for agencies, VPS, monthly orders and payments; account and agency blocks, plan and product blocks, a 14-day trend chart',
  ) },
  { tone: 'blue', t: L('Chi tiết một máy chủ', 'A single server'), src: '/cloudhub/vps-detail.png', d: L(
    'Giá thuê gói tách khỏi tiền tài nguyên mua thêm, đúng cách hóa đơn gia hạn được tính. Mỗi nút hành động là một queue job gọi nhà cung cấp, kèm job kiểm tra lại trạng thái máy sau đó.',
    'The plan price is shown apart from add-on resources, exactly how the renewal invoice is calculated. Each action button is a queue job that calls the provider, followed by a job that re-checks the machine’s state.',
  ), alt: L(
    'Trang chi tiết VPS: tổng quan hệ điều hành và chu kỳ thanh toán, các thẻ CPU, RAM, disk bổ sung, nhóm nút hành động gia hạn, tắt, khởi động lại, đổi hệ điều hành, và khối thông tin đăng nhập',
    'VPS detail: OS and billing cycle overview, add-on CPU, RAM and disk cards, action buttons for renew, stop, reboot and reinstall OS, and a login details block',
  ) },
  { tone: 'pink', t: L('Gói tài nguyên của khách', 'A customer’s resource pack'), src: '/cloudhub/customer-pack.png', d: L(
    'Khách mua một hạn mức rồi tự cắt thành nhiều VPS trong giới hạn CPU, RAM, ổ cứng và số máy. Thanh "Trở lại Admin" cho thấy đây là phiên Super Admin đăng nhập hộ đại lý để hỗ trợ.',
    'The customer buys a quota and carves it into several VPS within CPU, RAM, disk and machine limits. The "Back to Admin" bar shows this is a Super Admin session signed in as the agency for support.',
  ), alt: L(
    'Chi tiết gói tài nguyên: thanh CPU, RAM, dung lượng và số VPS đã dùng trên tổng hạn mức, khối tự động gia hạn, danh sách VPS trong gói kèm thông tin đăng nhập; phía trên có nút trở lại khu quản trị',
    'Resource pack detail: CPU, RAM, storage and VPS count used against the quota, an auto-renew block, the pack’s VPS list with login details; a back-to-admin button at the top',
  ) },
  { tone: 'gold', t: L('Danh sách gói của khách, phía đại lý', 'Customer packs, agency side'), src: '/cloudhub/agency-packs.png', d: L(
    'Cùng dữ liệu, góc nhìn người bán: mức dùng hiện ngay trong bảng để biết khách nào sắp chạm trần, và tab trạng thái dùng chung định nghĩa với phía khách nên hai bên luôn khớp số.',
    'Same data, seller’s view: usage shows right in the table so you can see who is about to hit the ceiling, and the status tabs share their definitions with the customer side, so both always show the same numbers.',
  ), alt: L(
    'Danh sách gói tài nguyên của khách phía đại lý: tab đang dùng, hết hạn, tất cả; bảng liệt kê gói, email khách, trạng thái, mức dùng CPU RAM SSD và số VPS, chi phí hiện tại, ngày tạo và hạn dùng',
    'Customer resource packs on the agency side: active, expired and all tabs; a table of packs, customer email, status, CPU RAM SSD usage and VPS count, current cost, creation and expiry dates',
  ) },
];

export const BRANCHES = [
  { tone: 'pink', k: L('NHÁNH A', 'BRANCH A'), t: L('Khách → ví khách tại shop', 'Customer → customer wallet at the shop'), d: L(
    'Khách chuyển khoản theo mã QR sinh từ cấu hình ngân hàng của chính đại lý. Webhook ngân hàng bóc mã giao dịch, tìm khoản chờ duyệt tương ứng và cộng vào ví khách; phần còn lại đại lý xác nhận tay.',
    'The customer pays by a QR code generated from the agency’s own bank settings. The bank webhook extracts the transaction code, finds the matching pending payment and credits the customer wallet; anything left over the agency confirms by hand.',
  ) },
  { tone: 'blue', k: L('NHÁNH B', 'BRANCH B'), t: L('Đại lý → credit nền tảng', 'Agency → platform credit'), d: L(
    'Đại lý nạp credit để mua tài nguyên gốc. Cùng một webhook, nhưng định tuyến theo *loại khoản thanh toán* chứ không theo cấu hình tài khoản — token chỉ là cửa xác thực, không phải thứ quyết định tiền vào ví nào.',
    'Agencies top up credit to buy base resources. Same webhook, but routed by *payment type* rather than by account config — the token is only the authentication gate, not what decides which wallet the money lands in.',
  ) },
];

export const BANK_STEPS = [
  [L('Webhook vào', 'Webhook in'), L('Endpoint công khai, xác thực bằng bearer token khớp đúng một dòng cấu hình', 'Public endpoint, authenticated by a bearer token that matches exactly one config row')],
  [L('Bóc mã giao dịch', 'Extract the code'), L('Tìm khoản thanh toán còn ở trạng thái chờ đúng với mã trong nội dung chuyển khoản', 'Find the still-pending payment that matches the code in the transfer note')],
  [L('Định tuyến theo loại', 'Route by type'), L('Nạp ví khách và nạp credit đại lý đi vào hai service khác nhau, kiểm quyền riêng', 'Customer wallet top-ups and agency credit top-ups go to two services with separate permission checks')],
  [L('Cộng tiền + ghi sổ', 'Credit + ledger'), L('Trong một transaction, kèm bản ghi số dư trước và sau', 'In one transaction, with before and after balance records')],
  [L('Báo sau khi commit', 'Notify after commit'), L('Email, thông báo và Telegram chỉ bắn khi giao dịch đã chốt', 'Email, notifications and Telegram fire only once the transaction is committed')],
];

export const MONEY_NOTES = [
  [L('Chống cộng tiền hai lần', 'No double credit'), L(
    'Hai lớp: ràng buộc duy nhất trên cặp đại lý & mã giao dịch ở bảng giao dịch ngân hàng, và việc chỉ duyệt khoản còn đang chờ. Webhook luôn trả thành công khi token hợp lệ để ngân hàng không gửi lại vòng lặp.',
    'Two layers: a unique constraint on agency & transaction code in the bank transaction table, and approving only payments that are still pending. The webhook always returns success for a valid token so the bank does not retry in a loop.',
  )],
  [L('Thông báo nằm ngoài transaction', 'Notifications live outside the transaction'), L(
    'Gửi mail trong transaction nghĩa là khách nhận thư "đã nhận tiền" trong khi giao dịch bị rollback. Luồng xác nhận trả các tác vụ phụ ra ngoài rồi mới bắn, sau khi commit.',
    'Sending mail inside the transaction means a customer can get a "payment received" email for a transaction that was rolled back. The confirmation flow hands side effects out and fires them only after commit.',
  )],
  [L('Hoàn tiền có nguồn sự thật', 'Refunds have a source of truth'), L(
    'Bảng thanh toán và nhật ký số dư là nguồn duy nhất; bảng đơn hàng không bao giờ mang trạng thái "đã hoàn". Thiếu nhật ký hoặc số tiền âm thì ném lỗi để rollback, chứ không lặng lẽ hoàn 0 đồng rồi đánh dấu xong.',
    'The payments table and the balance log are the only source; the orders table never carries a "refunded" status. A missing log entry or a negative amount throws and rolls back, instead of quietly refunding 0 and marking it done.',
  )],
  [L('Cấp máy hỏng thì trả tiền', 'Failed provisioning pays back'), L(
    'Nếu job cấp VPS thất bại, khoản đã trừ được hoàn tự động trong cùng một đường ghi sổ. Khách không phải mở ticket để đòi lại tiền của một máy chưa bao giờ tồn tại.',
    'If the provisioning job fails, the debit is refunded automatically through the same ledger path. Customers never have to open a ticket to get money back for a machine that never existed.',
  )],
];

export const RULES = [
  L('Mọi thay đổi số dư nằm trong transaction, có khóa dòng.', 'Every balance change runs in a transaction with a row lock.'),
  L('Không bao giờ dùng phép "lấy max với 0" để che số dư âm.', 'Never use "max with 0" to hide a negative balance.'),
  L('Nhật ký tiền luôn ném lỗi khi ghi hỏng — lỗi phải kéo rollback.', 'The money log always throws when a write fails — the error must trigger a rollback.'),
  L('Số tiền lấy từ đơn hàng do server tính, không tin dữ liệu client gửi.', 'Amounts come from server-computed orders, never from client data.'),
];

export const PUZZLES = [
  { tone: 'pink', t: L('Super Admin đăng nhập hộ đại lý mà không để lọt danh tính', 'Super Admin signs in as an agency without leaking identity'), d: L(
    'Khu quản trị nền tảng dùng session, giao diện đại lý dùng JWT ở tên miền khác. Bàn giao phiên bằng **vé một lần**: băm trước khi lưu, sống 180 giây, khóa dòng khi tiêu thụ, và truyền qua fragment của URL chứ không phải query — query sẽ đi vào access log của đại lý và header giới thiệu của mọi tài nguyên bên thứ ba trên trang đó. Phiên hỗ trợ không được cấp refresh token (nếu không nó sẽ hóa thành phiên đăng nhập thật kéo dài bảy ngày), không được cấp vé realtime (đó là danh tính sống của đại lý trong chat), và khi thoát thì token bị vô hiệu ngay chứ không chỉ ghi một dòng nhật ký.',
    'The platform admin uses sessions; the agency UI uses JWT on a different domain. The session is handed over with a **one-time ticket**: hashed before storage, valid for 180 seconds, row-locked when consumed, and passed in the URL fragment rather than the query — a query string would end up in the agency’s access logs and in the referrer header of every third-party resource on the page. A support session gets no refresh token (otherwise it would turn into a real seven-day login), no realtime ticket (that is the agency’s live identity in chat), and on exit the token is revoked immediately rather than just logged.',
  ) },
  { tone: 'pink', t: L('Một dịch vụ ngoài chết làm treo cả trang đăng nhập', 'One dead external service froze the login page'), d: L(
    'Lời gọi sang dịch vụ realtime nằm thẳng trong request đăng nhập và duyệt thanh toán. Bản cũ đặt timeout 30 giây mà không đặt timeout kết nối, nên mỗi lần đăng nhập treo đúng 30 giây khi dịch vụ đó chết. Lời giải gồm ba lớp: thoát ngay khi chưa cấu hình, hạ timeout kết nối xuống 2 giây, và một **circuit breaker** bật cờ trong 60 giây khi gặp lỗi kết nối để các request tiếp theo bỏ qua tức thì. Chỉ lỗi kết nối mới bật cờ — lỗi 4xx/5xx nghĩa là máy chủ vẫn sống và vẫn trả lời nhanh. Có test khóa hành vi này lại.',
    'A call to the realtime service sat directly inside the login and payment-approval requests. The old code set a 30-second timeout but no connect timeout, so every login hung for exactly 30 seconds whenever that service was down. The fix has three layers: return immediately when it is not configured, cut the connect timeout to 2 seconds, and a **circuit breaker** that trips for 60 seconds on a connection error so following requests skip it instantly. Only connection errors trip it — a 4xx/5xx means the server is alive and still answering fast. A test locks this behaviour in.',
  ) },
  { tone: 'blue', t: L('Nghìn truy vấn cho một danh sách', 'A thousand queries for one list'), d: L(
    'Dựng danh sách VPS sinh truy vấn tra cứu tài nguyên bổ sung cho từng máy: **1.036 truy vấn cho 195 máy**. Ghi nhớ kết quả tra cứu theo từng lần dựng danh sách đưa con số về 116. Bộ nhớ đệm cố ý gắn với đối tượng chứ không phải biến tĩnh hay cache ngoài — biến tĩnh sống dai qua các job trong worker hàng đợi, còn cache ngoài kéo theo bài toán vô hiệu hóa. Song song đó là thêm index cho các cột lọc trên bảng lớn và thay việc nạp quan hệ chỉ để đếm bằng đếm trực tiếp.',
    'Building the VPS list ran an add-on resource lookup for every machine: **1,036 queries for 195 machines**. Memoising lookups per list build brought it down to 116. The memo is deliberately tied to the object rather than a static variable or an external cache — statics outlive jobs in a queue worker, and an external cache brings an invalidation problem. Alongside that: indexes on the filter columns of large tables, and direct counts instead of loading relations just to count them.',
  ) },
  { tone: 'blue', t: L('Mẫu email do người dùng nhập, nhưng không được chạy code', 'User-written email templates that must not run code'), d: L(
    'Đại lý tự soạn mẫu email bằng trình soạn thảo giàu định dạng. Dùng engine template của framework để render nghĩa là cho phép chạy mã trên máy chủ. Hệ thống cố ý dùng **placeholder phẳng** và thay chuỗi thuần. Kèm theo là một lệnh chuyển đổi dữ liệu cũ sang dạng mới — khó ở chỗ trình soạn thảo chèn thẻ HTML vào giữa biểu thức, nên tìm-thay chuỗi thông thường không ăn.',
    'Agencies write their own email templates in a rich-text editor. Rendering them with the framework’s template engine would mean letting them run code on the server. The system deliberately uses **flat placeholders** and plain string replacement. It ships with a command that migrates old templates to the new format — tricky because the editor inserts HTML tags in the middle of expressions, so a plain find-and-replace does not work.',
  ) },
  { tone: 'gold', t: L('Thông báo Telegram mà không có bot dùng chung', 'Telegram notifications without a shared bot'), d: L(
    'Vì lý do thương hiệu, tin nhắn phải đến từ bot của chính đại lý: mỗi người tự tạo bot rồi dán token, hệ thống tự xác thực và đăng ký webhook với một khóa bí mật riêng cho bot đó. Token không bao giờ hiển thị lại. Nghiệp vụ chỉ báo "vừa xảy ra chuyện gì" cho **một lớp điều phối trung tâm**; lớp này quyết định gửi đi đâu và không bao giờ ném lỗi ngược lên — Telegram hỏng không được phép kéo đổ một giao dịch thanh toán. Tùy chọn lưu dạng danh sách *bị tắt*, nên thêm loại thông báo mới là mọi đại lý tự động nhận.',
    'For branding, messages must come from the agency’s own bot: each agency creates a bot and pastes its token, and the system verifies it and registers a webhook with a secret unique to that bot. The token is never shown again. Business code only reports "what just happened" to **one central dispatcher**; it decides where to send and never throws back up — a broken Telegram must not take down a payment. Preferences are stored as a list of what is *turned off*, so every agency automatically receives new notification types.',
  ) },
  { tone: 'gold', t: L('Realtime chưa sẵn sàng thì polling phải tự hiệu chỉnh', 'Until realtime is ready, polling tunes itself'), d: L(
    'Hạ tầng socket có nhưng chưa bật ở môi trường thật, nên giao diện chạy bằng polling. Nhịp poll **tự điều chỉnh theo thực tế**: nhanh khi socket im lặng, thưa hẳn khi socket đã chứng minh có đẩy tin về. Thông báo và số dư gộp chung một endpoint duy nhất, poll 60 giây và giãn thành 5 phút khi tab bị ẩn — vì đây là request chạy cho mọi người đăng nhập, ở mọi trang.',
    'The socket infrastructure exists but is not enabled in production, so the UI polls. The poll rate **adapts to reality**: fast while the socket is silent, much slower once the socket has proven it pushes updates. Notifications and balance share one endpoint, polled every 60 seconds and stretched to 5 minutes when the tab is hidden — because this request runs for every signed-in user on every page.',
  ) },
];

export const BACKEND_STACK = ['Laravel 12', 'PHP 8.2', 'JWT Auth', 'Google 2FA', 'MySQL', 'Redis', 'Queue + Cron', 'Blade', 'PHPUnit'];
export const FRONTEND_STACK = ['React 19', 'TypeScript', 'Vite', 'Tailwind v4', 'React Query', 'Redux Persist', 'Radix UI', 'Recharts', 'Socket.IO'];

export const PRINCIPLES = [
  [L('Tài liệu nằm trong repo.', 'Docs live in the repo.'), L(
    'Mỗi repo có một tệp quy tắc duy nhất mô tả kiến trúc, cạm bẫy đã gặp và checklist triển khai — không nhân bản sang nơi khác.',
    'Each repo has a single rules file covering architecture, known pitfalls and the deploy checklist — never duplicated elsewhere.',
  )],
  [L('Bug về tiền được ưu tiên tuyệt đối.', 'Money bugs come first, always.'), L(
    'Mất tiền hoặc sai dữ liệu thì nói thẳng và sửa trước mọi tính năng.',
    'Lost money or wrong data gets called out plainly and fixed before any feature.',
  )],
  [L('Mọi lệnh triển khai đều chạy lại được an toàn.', 'Every deploy command is safe to re-run.'), L(
    'Seeder và lệnh chuyển đổi dữ liệu đều bất biến khi chạy nhiều lần, có chế độ chạy thử.',
    'Seeders and data migration commands are idempotent and have a dry-run mode.',
  )],
  [L('100% tiếng Việt tới tay người dùng.', '100% Vietnamese for end users.'), L(
    'Từ nhãn nút, thông báo lỗi cho tới nội dung email và nhật ký hoạt động.',
    'From button labels and error messages to email content and the activity log.',
  )],
];

// Chữ cố định trên trang (tiêu đề phần, nhãn, đoạn dẫn).
export const CH_UI = {
  title: L('CloudHub — Portfolio hệ thống quản lý VPS đa cấp · Huynh Thanh Vu', 'CloudHub — A multi-tier VPS management platform · Huynh Thanh Vu'),
  back: L('← Huynh Thanh Vu · Portfolio', '← Huynh Thanh Vu · Portfolio'),
  live: L('Sản phẩm đang vận hành', 'Live in production'),
  h1: [L('Nền tảng bán và vận hành VPS', 'A platform to sell and run VPS'), L('theo mô hình đại lý ba tầng', 'on a three-tier reseller model')],
  heroP: L(
    'CloudHub cho phép một đại lý mở shop bán VPS white-label mà không cần đội kỹ thuật: cửa hàng cho khách, cấp phát máy chủ tự động, dòng tiền khép kín (nạp — trừ — hoàn), email và thông báo theo thương hiệu riêng, cùng bảng điều khiển vận hành cho chủ shop.',
    'CloudHub lets an agency open a white-label VPS shop without a tech team: a storefront for customers, automatic server provisioning, a closed money loop (top up — debit — refund), branded email and notifications, and an operations dashboard for the shop owner.',
  ),
  statsK: L('Quy mô mã nguồn (đếm trực tiếp trong hai repo)', 'Codebase size (counted directly in both repos)'),
  roleK: L('Vai trò trong dự án', 'My role'),
  role: L(
    'Full-stack developer — làm cả backend Laravel và frontend React, từ nghiệp vụ dòng tiền ở tầng repository tới giao diện khách và giao diện đại lý.',
    'Full-stack developer — both the Laravel backend and the React frontend, from money logic in the repository layer to the customer and agency interfaces.',
  ),
  roleSmall: L('2026 – nay · Đội 3 người: 2 full-stack và 1 lead', '2026 – now · Team of 3: 2 full-stack and 1 lead'),
  stackK: L('Công nghệ chính', 'Main stack'),
  tocLabel: L('Các phần của case study', 'Case study sections'),

  ctxLabel: L('BỐI CẢNH', 'CONTEXT'),
  ctxTitle: L('Một người bán lại VPS không nên phải tự viết phần mềm', 'A VPS reseller shouldn’t have to write their own software'),
  ctxLede: L(
    'Thị trường VPS Việt Nam có rất nhiều đại lý nhỏ: họ mua tài nguyên sỉ rồi bán lẻ cho khách. Trước CloudHub, mỗi người phải tự dựng website, tự đối soát sao kê ngân hàng, tự gửi IP và mật khẩu qua chat, tự nhớ ai sắp hết hạn. CloudHub gom toàn bộ phần đó thành một nền tảng dùng chung, nhưng mỗi đại lý vẫn giữ nguyên thương hiệu, giá bán và dữ liệu khách của riêng mình.',
    'Vietnam’s VPS market has many small resellers: they buy resources wholesale and sell them on to customers. Before CloudHub, each of them built their own website, reconciled bank statements by hand, sent IPs and passwords over chat and kept track of who was about to expire. CloudHub turns all of that into one shared platform, while every agency keeps its own brand, prices and customer data.',
  ),
  rolesK: L('BA VAI TRÒ, BA GIAO DIỆN', 'THREE ROLES, THREE INTERFACES'),
  rolesTitle: L('Cùng một hệ thống, quyền hạn lồng nhau', 'One system, nested permissions'),
  orderTitle: L('Vòng đời một đơn hàng', 'The life of an order'),
  orderP: L(
    'Mỗi bước đều sinh ra bản ghi trong `log_activities`, một thông báo trong ứng dụng, và một email gửi qua hàng đợi bằng SMTP của chính đại lý.',
    'Every step writes a record to `log_activities`, an in-app notification, and a queued email sent through the agency’s own SMTP.',
  ),
  step: L('BƯỚC', 'STEP'),

  archLabel: L('KIẾN TRÚC', 'ARCHITECTURE'),
  archTitle: L('Hai repo, một hợp đồng API, nhiều đại lý trên cùng một cơ sở dữ liệu', 'Two repos, one API contract, many agencies in one database'),
  archLede: L(
    'Backend Laravel phục vụ cả ba vai trò qua một bộ API thống nhất. Frontend React là một ứng dụng duy nhất, tách giao diện khách và giao diện đại lý theo route. Mọi phản hồi đều có dạng `{ error, message, data }` và frontend dựa vào `error === 0`, không dựa HTTP status.',
    'The Laravel backend serves all three roles through one unified API. The React frontend is a single app that splits the customer and agency interfaces by route. Every response has the shape `{ error, message, data }` and the frontend relies on `error === 0`, not on the HTTP status.',
  ),
  diagram: L('Sơ đồ kiến trúc: trình duyệt, lớp xác thực, backend Laravel, lưu trữ và dịch vụ ngoài', 'Architecture diagram: browsers, auth layer, Laravel backend, storage and external services'),
  authT: L('Lớp xác thực & định tuyến tenant', 'Auth & tenant routing layer'),
  authD: L('JWT cho SPA · session cho khu SA · rate-limit tách bucket theo nhóm route', 'JWT for the SPA · sessions for the SA area · rate-limit buckets per route group'),
  backendK: L('BACKEND LARAVEL — LUỒNG CHUẨN', 'LARAVEL BACKEND — STANDARD FLOW'),
  backendP: L(
    'Controller tách theo vai trò — `Customer/`, `AgencyAdmin/`, `SuperAdmin/` — nhưng dùng chung tầng repository, nên một quy tắc nghiệp vụ chỉ được viết một lần.',
    'Controllers are split by role — `Customer/`, `AgencyAdmin/`, `SuperAdmin/` — but share the repository layer, so each business rule is written exactly once.',
  ),
  tenancyTitle: L('Multi-tenant: cô lập bằng kỷ luật truy vấn', 'Multi-tenant: isolation through query discipline'),

  screensLabel: L('GIAO DIỆN', 'INTERFACE'),
  screensTitle: L('Sáu màn hình, ba tầng quyền hạn', 'Six screens, three permission tiers'),
  screensLede: L(
    'Ảnh chụp từ hệ thống đang chạy. Toàn bộ giao diện tiếng Việt, tiền một định dạng duy nhất, và mỗi con số chỉ có một nguồn tính.',
    'Screenshots from the live system. The whole UI is in Vietnamese, money has a single format, and every number has exactly one source.',
  ),

  moneyLabel: L('DÒNG TIỀN', 'MONEY FLOW'),
  moneyTitle: L('Hai cái ví, một sổ cái, không có số dư âm', 'Two wallets, one ledger, no negative balances'),
  moneyLede: L(
    'Đây là vùng nhạy cảm nhất của hệ thống. Tiền chảy theo hai nhánh song song — khách nạp vào ví của mình tại shop, đại lý nạp credit cho nền tảng — và hai nhánh này không bao giờ được cộng nhầm sang nhau.',
    'This is the most sensitive part of the system. Money flows in two parallel branches — customers top up their wallet at a shop, agencies top up credit with the platform — and the two must never be credited to each other by mistake.',
  ),
  bankTitle: L('Auto-banking: từ tin nhắn ngân hàng đến số dư', 'Auto-banking: from bank message to balance'),

  engLabel: L('KỸ THUẬT', 'ENGINEERING'),
  engTitle: L('Sáu bài toán khó và cách giải', 'Six hard problems and how they were solved'),
  engLede: L('Một số vấn đề đã gặp thật trong vận hành.', 'Real problems we ran into in production.'),
  honestT: L('Những gì còn dang dở', 'What is still unfinished'),
  honestP: L(
    'Realtime qua socket chưa bật ở môi trường thật. Hoàn tiền mới hỗ trợ hoàn toàn phần, chưa hoàn một phần. Một số luồng hoàn tiền chưa có test riêng. Màu chữ phụ ở cỡ 10–11px mới đạt khoảng 2.85:1, chưa đạt chuẩn tương phản WCAG AA. Frontend chưa có test runner, hiện dùng bước biên dịch kiểu làm cửa kiểm tra bắt buộc.',
    'Socket realtime is not enabled in production yet. Refunds are full only, not partial. Some refund flows have no dedicated tests. Secondary text at 10–11px reaches only about 2.85:1, short of WCAG AA contrast. The frontend has no test runner yet; the type-check build step is the mandatory gate.',
  ),

  stackLabel: L('CÔNG NGHỆ', 'STACK'),
  stackTitle: L('Các công nghệ và cách làm việc', 'Technology and ways of working'),
  backendCard: L(
    'Kiến trúc Controller → Factory → Repository, tách controller theo ba vai trò nhưng dùng chung tầng nghiệp vụ. Test chạy trên SQLite in-memory, nên mọi câu SQL thô phải hợp lệ với cả MySQL lẫn SQLite.',
    'A Controller → Factory → Repository architecture, with controllers split across three roles but a shared business layer. Tests run on in-memory SQLite, so every raw SQL statement must be valid in both MySQL and SQLite.',
  ),
  frontendCard: L(
    'Một ứng dụng phục vụ cả hai giao diện, chia theo route. State tách đôi: Redux giữ phiên và cấu hình, React Query giữ dữ liệu máy chủ. Mỗi dữ kiện nghiệp vụ chỉ có một hàm tính duy nhất, dùng chung giữa các trang.',
    'One app serves both interfaces, split by route. State is split in two: Redux holds the session and config, React Query holds server data. Every business figure has exactly one function that computes it, shared across pages.',
  ),
  principlesT: L('Nguyên tắc làm việc trong dự án', 'How we work on the project'),
  summaryK: L('Hệ thống này', 'This system'),
  summaryP: L(
    'Là một nền tảng SaaS ba tầng, xử lý tiền thật và máy chủ thật, với white-label là ràng buộc cứng chứ không phải tùy chọn.',
    'Is a three-tier SaaS platform handling real money and real servers, where white-label is a hard constraint, not an option.',
  ),
  contact: L('Liên hệ', 'Contact'),
  summaryRole: [L('Full-stack developer · Laravel & React', 'Full-stack developer · Laravel & React'), L('Đội 3 người · 2026 – nay', 'Team of 3 · 2026 – now')],
  toTop: L('↑ Về đầu case study', '↑ Back to the top'),
  toPortfolio: L('← Về portfolio', '← Back to portfolio'),
};
