// Nội dung case study "CloudHub — Portfolio hệ thống quản lý VPS đa cấp".
// tone: blue = Super Admin, gold = Đại lý, pink = Khách hàng.

export const TOC = [
  { id: 'boi-canh', n: '02', t: 'Bối cảnh & ba vai trò', tone: 'blue' },
  { id: 'kien-truc', n: '03', t: 'Kiến trúc hệ thống', tone: 'blue' },
  { id: 'man-hinh', n: '04', t: 'Màn hình thật', tone: 'blue' },
  { id: 'dong-tien', n: '05', t: 'Dòng tiền & auto-banking', tone: 'pink' },
  { id: 'ky-thuat', n: '06', t: 'Bài toán kỹ thuật', tone: 'pink' },
  { id: 'cong-nghe', n: '07', t: 'Công nghệ & kết quả', tone: 'pink' },
];

export const TIERS = [
  { tone: 'blue', k: 'Tầng 1 · Super Admin', t: 'Chủ hạ tầng', d: 'Quản lý đại lý, gói gốc, kho VPS, duyệt nạp credit cho đại lý, mẫu email hệ thống, đăng nhập hộ đại lý để hỗ trợ.' },
  { tone: 'gold', k: 'Tầng 2 · Đại lý', t: 'Chủ shop bán lại', d: 'Đặt giá sản phẩm riêng, quản lý khách và đơn, xác nhận nạp tiền, cấu hình ngân hàng — email — Telegram — thương hiệu của chính mình.' },
  { tone: 'pink', k: 'Tầng 3 · Khách hàng', t: 'Người thuê VPS', d: 'Mua gói, nạp tiền qua chuyển khoản, nhận IP và mật khẩu tự động, gia hạn, theo dõi tài nguyên, mở ticket hỗ trợ.' },
];

export const STATS = [
  ['280+', 'route API cho cả ba vai trò'],
  ['68', 'Eloquent model · 115 migration'],
  ['47', 'repository qua Factory pattern'],
  ['80', 'lớp test PHPUnit (SQLite in-memory)'],
  ['370', 'file TypeScript/TSX ở frontend'],
  ['24', 'service nền + 12 queue job'],
];

export const MAIN_STACK = ['Laravel 12', 'PHP 8.2', 'JWT Auth', 'MySQL', 'Redis', 'React 19', 'TypeScript', 'Tailwind v4', 'React Query', 'Socket.IO'];

export const PROBLEMS = [
  ['Vấn đề 1 · Đối soát thủ công', 'Khách chuyển khoản xong phải nhắn tin báo, đại lý mở app ngân hàng kiểm tra rồi cộng tiền bằng tay. Sai sót và chậm trễ là chuyện thường ngày.'],
  ['Vấn đề 2 · Cấp máy bằng tay', 'Mỗi đơn mới là một lần đăng nhập vào trang nhà cung cấp, tạo máy, chép IP và mật khẩu, rồi gửi cho khách qua Zalo.'],
  ['Vấn đề 3 · Không có sổ sách', 'Tiền vào, tiền ra, ai gia hạn, ai được hoàn — tất cả nằm trong trí nhớ và lịch sử chat. Không tra được, không đối chiếu được.'],
];

export const ROLES = [
  { tone: 'blue', t: 'Super Admin', sub: 'Giao diện Blade trong Laravel', d: 'Sở hữu hạ tầng và danh mục gói gốc. Tạo đại lý, nạp credit cho đại lý, quản lý toàn bộ kho VPS, duyệt thanh toán cấp đại lý, soạn 16 loại mẫu email hệ thống, và đăng nhập hộ đại lý bằng vé một lần khi cần hỗ trợ.', tags: ['16 controller', 'Duyệt nạp credit', 'Impersonate'] },
  { tone: 'gold', t: 'Đại lý (Agency Admin)', sub: 'React SPA, route', route: '/admin', d: 'Vận hành trọn vẹn một shop: khách hàng và nhóm khách, sản phẩm và bảng giá riêng, đơn hàng, kho VPS, gói tài nguyên, xác nhận nạp tiền, auto-banking, email, ticket, chat, popup quảng cáo, mã khuyến mãi, blog hướng dẫn, nhật ký hoạt động.', tags: ['20 controller', 'White-label', 'Bot Telegram riêng'] },
  { tone: 'pink', t: 'Khách hàng', sub: 'React SPA, route', route: '/customer', d: 'Mua và tự phục vụ: trang chủ shop, danh sách gói, đặt hàng, hóa đơn, nạp tiền bằng QR ngân hàng, dịch vụ của tôi, chi tiết VPS (bật/tắt/khởi động lại/đổi hệ điều hành), gia hạn và tự động gia hạn, gói tài nguyên dùng chung, lịch sử giao dịch, ticket và chat.', tags: ['13 controller', 'Tự phục vụ 100%', 'Thương hiệu đại lý'] },
];

export const ORDER_STEPS = [
  ['Chọn gói', 'Giá do đại lý đặt trên gói gốc'],
  ['Tạo đơn', 'Tổng tiền do server tính, không tin client'],
  ['Trừ số dư', 'Transaction + khóa dòng, ghi payment log', true],
  ['Cấp VPS', 'Queue job gọi nhà cung cấp, cấp fail thì hoàn tiền'],
  ['Gửi thông tin', 'Email IP + mật khẩu, thông báo, Telegram'],
  ['Gia hạn', 'Cron nhắc hạn, tự động gia hạn trước 1 ngày'],
];

export const CLIENTS = [
  { tone: 'pink', k: 'TRÌNH DUYỆT KHÁCH', t: 'React SPA', code: '/customer', d: 'Shop theo thương hiệu đại lý' },
  { tone: 'gold', k: 'TRÌNH DUYỆT ĐẠI LÝ', t: 'React SPA', code: '/admin', d: 'Bảng điều khiển vận hành shop' },
  { tone: 'blue', k: 'TRÌNH DUYỆT SUPER ADMIN', t: 'Blade · session', code: 'web', d: 'Khu quản trị nền tảng' },
];

export const PIPELINE = ['routes/api.php', 'Controller', 'Factory', 'Repository', 'Model'];

export const STORES = [
  ['MySQL', '68 model · 115 migration · mọi bảng nghiệp vụ mang agency_id'],
  ['Redis + Queue worker', '12 job: cấp VPS, gia hạn, nâng cấp, kiểm tra sức khỏe máy, gửi mail, gửi Telegram'],
  ['Cron', 'Nhắc hết hạn, tự động gia hạn, hủy đơn treo, dọn bảng chống brute-force'],
  ['Dịch vụ ngoài', 'API nhà cung cấp VPS · webhook ngân hàng Pay2S · VietQR · Telegram Bot API · SMTP riêng từng đại lý'],
];

export const SCREENS = [
  { tone: 'pink', t: 'Trang chủ khách hàng', src: '/cloudhub/customer-home.png', d: 'Số dư và nút nạp tiền ở tầm mắt đầu tiên; bốn thẻ trạng thái VPS đếm bằng đúng bộ lọc của backend nên không lệch với trang dịch vụ. Giao diện mang thương hiệu của đại lý, không phải của nền tảng.', alt: 'Trang chủ khách hàng: lời chào, số dư khả dụng, bốn thẻ thống kê VPS, danh sách cần gia hạn, thông báo gần đây, biểu đồ chi tiêu và thông tin tài khoản' },
  { tone: 'gold', t: 'Bảng điều khiển đại lý', src: '/cloudhub/agency-dashboard.png', d: 'Sáu con số vận hành một shop — VPS, khách, đơn, doanh thu tháng, tổng nạp, tổng chi — đều đếm ở tầng cơ sở dữ liệu chứ không tải danh sách về trình duyệt rồi tự cộng.', alt: 'Bảng điều khiển đại lý: sáu thẻ thống kê gồm tổng VPS, khách hàng, đơn hàng, doanh thu tháng, tổng đã nạp, tổng đã chi; khối truy cập nhanh và thông báo gần đây' },
  { tone: 'blue', t: 'Bảng điều khiển Super Admin', src: '/cloudhub/sa-dashboard.png', d: 'Nhìn xuyên suốt mọi đại lý: gói gốc của nền tảng tách khỏi sản phẩm từng đại lý bày bán, và khoản đại lý nạp cho nền tảng đi đường riêng với khoản khách nạp cho đại lý.', alt: 'Dashboard Super Admin: bốn thẻ tổng quan đại lý, VPS, đơn hàng tháng, quản lý thanh toán; khối tài khoản và đại lý, khối gói và sản phẩm, biểu đồ xu hướng 14 ngày' },
  { tone: 'blue', t: 'Chi tiết một máy chủ', src: '/cloudhub/vps-detail.png', d: 'Giá thuê gói tách khỏi tiền tài nguyên mua thêm, đúng cách hóa đơn gia hạn được tính. Mỗi nút hành động là một queue job gọi nhà cung cấp, kèm job kiểm tra lại trạng thái máy sau đó.', alt: 'Trang chi tiết VPS: tổng quan hệ điều hành và chu kỳ thanh toán, các thẻ CPU, RAM, disk bổ sung, nhóm nút hành động gia hạn, tắt, khởi động lại, đổi hệ điều hành, và khối thông tin đăng nhập' },
  { tone: 'pink', t: 'Gói tài nguyên của khách', src: '/cloudhub/customer-pack.png', d: 'Khách mua một hạn mức rồi tự cắt thành nhiều VPS trong giới hạn CPU, RAM, ổ cứng và số máy. Thanh "Trở lại Admin" cho thấy đây là phiên Super Admin đăng nhập hộ đại lý để hỗ trợ.', alt: 'Chi tiết gói tài nguyên: thanh CPU, RAM, dung lượng và số VPS đã dùng trên tổng hạn mức, khối tự động gia hạn, danh sách VPS trong gói kèm thông tin đăng nhập; phía trên có nút trở lại khu quản trị' },
  { tone: 'gold', t: 'Danh sách gói của khách, phía đại lý', src: '/cloudhub/agency-packs.png', d: 'Cùng dữ liệu, góc nhìn người bán: mức dùng hiện ngay trong bảng để biết khách nào sắp chạm trần, và tab trạng thái dùng chung định nghĩa với phía khách nên hai bên luôn khớp số.', alt: 'Danh sách gói tài nguyên của khách phía đại lý: tab đang dùng, hết hạn, tất cả; bảng liệt kê gói, email khách, trạng thái, mức dùng CPU RAM SSD và số VPS, chi phí hiện tại, ngày tạo và hạn dùng' },
];

export const BANK_STEPS = [
  ['Webhook vào', 'Endpoint công khai, xác thực bằng bearer token khớp đúng một dòng cấu hình'],
  ['Bóc mã giao dịch', 'Tìm khoản thanh toán còn ở trạng thái chờ đúng với mã trong nội dung chuyển khoản'],
  ['Định tuyến theo loại', 'Nạp ví khách và nạp credit đại lý đi vào hai service khác nhau, kiểm quyền riêng'],
  ['Cộng tiền + ghi sổ', 'Trong một transaction, kèm bản ghi số dư trước và sau'],
  ['Báo sau khi commit', 'Email, thông báo và Telegram chỉ bắn khi giao dịch đã chốt'],
];

export const MONEY_NOTES = [
  ['Chống cộng tiền hai lần', 'Hai lớp: ràng buộc duy nhất trên cặp đại lý & mã giao dịch ở bảng giao dịch ngân hàng, và việc chỉ duyệt khoản còn đang chờ. Webhook luôn trả thành công khi token hợp lệ để ngân hàng không gửi lại vòng lặp.'],
  ['Thông báo nằm ngoài transaction', 'Gửi mail trong transaction nghĩa là khách nhận thư "đã nhận tiền" trong khi giao dịch bị rollback. Luồng xác nhận trả các tác vụ phụ ra ngoài rồi mới bắn, sau khi commit.'],
  ['Hoàn tiền có nguồn sự thật', 'Bảng thanh toán và nhật ký số dư là nguồn duy nhất; bảng đơn hàng không bao giờ mang trạng thái "đã hoàn". Thiếu nhật ký hoặc số tiền âm thì ném lỗi để rollback, chứ không lặng lẽ hoàn 0 đồng rồi đánh dấu xong.'],
  ['Cấp máy hỏng thì trả tiền', 'Nếu job cấp VPS thất bại, khoản đã trừ được hoàn tự động trong cùng một đường ghi sổ. Khách không phải mở ticket để đòi lại tiền của một máy chưa bao giờ tồn tại.'],
];

export const RULES = [
  'Mọi thay đổi số dư nằm trong transaction, có khóa dòng.',
  'Không bao giờ dùng phép "lấy max với 0" để che số dư âm.',
  'Nhật ký tiền luôn ném lỗi khi ghi hỏng — lỗi phải kéo rollback.',
  'Số tiền lấy từ đơn hàng do server tính, không tin dữ liệu client gửi.',
];

export const BACKEND_STACK = ['Laravel 12', 'PHP 8.2', 'JWT Auth', 'Google 2FA', 'MySQL', 'Redis', 'Queue + Cron', 'Blade', 'PHPUnit'];
export const FRONTEND_STACK = ['React 19', 'TypeScript', 'Vite', 'Tailwind v4', 'React Query', 'Redux Persist', 'Radix UI', 'Recharts', 'Socket.IO'];

export const PRINCIPLES = [
  ['Tài liệu nằm trong repo.', 'Mỗi repo có một tệp quy tắc duy nhất mô tả kiến trúc, cạm bẫy đã gặp và checklist triển khai — không nhân bản sang nơi khác.'],
  ['Bug về tiền được ưu tiên tuyệt đối.', 'Mất tiền hoặc sai dữ liệu thì nói thẳng và sửa trước mọi tính năng.'],
  ['Mọi lệnh triển khai đều chạy lại được an toàn.', 'Seeder và lệnh chuyển đổi dữ liệu đều bất biến khi chạy nhiều lần, có chế độ chạy thử.'],
  ['100% tiếng Việt tới tay người dùng.', 'Từ nhãn nút, thông báo lỗi cho tới nội dung email và nhật ký hoạt động.'],
];
