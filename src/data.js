export const PROFILE = {
  name: 'Huynh Thanh Vu',
  role: 'Frontend Developer',
  stack: 'ReactJS & TypeScript',
  year: '2026',
  email: 'huynhthanhvu115@gmail.com',
  github: 'https://github.com/thanhvu023',
  linkedin: 'https://linkedin.com/in/thanhvu-huynh-351a231b9',
};

// Nền tảng của từng màn (để hiện icon Android / Apple trong DarkSheet).
const OS = {
  s04: 'ios', s05: 'android', s06: 'ios', s07: 'android', s08: 'ios', s09: 'android',
  s10: 'ios', s11: 'android', s12: 'android', s13: 'android', s14: 'ios', s15: 'android',
  s16: 'ios', s17: 'android', s18: 'ios', s19: 'android', s20: 'android', s21: 'ios',
};

const s = (id, name) => ({
  id,
  src: `/screens/${id}.webp`,
  name,
  os: OS[id],
  file: OS[id] ? `${id}.${OS[id] === 'ios' ? 'ios' : 'and'}` : id,
});

export const SECTIONS = [
  { n: '00', short: 'Tổng quan', title: 'CloudHub Mobile', desc: 'Trang chủ, dịch vụ của tôi và chi tiết VPS: ba màn khách hàng mở nhiều nhất.', screens: [s('s01', 'Trang chủ'), s('s02', 'Dịch vụ của tôi'), s('s03', 'Chi tiết VPS')] },
  { n: '01', slug: 'auth_onboarding', short: 'Đăng nhập', title: 'Mở đầu và đăng nhập', desc: 'Phong cách kính mờ trên nền hồng nhạt, dùng chung cho onboarding, đăng nhập và tạo tài khoản. Hỗ trợ Face ID, vân tay và xác thực 2 yếu tố.', screens: [s('s04', 'Onboarding'), s('s05', 'Đăng nhập'), s('s06', 'Tạo tài khoản')] },
  { n: '02', slug: 'shop_register', short: 'Mua sắm', title: 'Đăng ký dịch vụ', desc: 'Lưới thẻ 2 cột với thanh so sánh CPU, RAM, SSD. Chọn kỳ hạn ở đầu màn, giá mọi gói đổi theo.', screens: [s('s07', 'GOLD NVME'), s('s08', 'VPS GPU'), s('s09', 'Gói tài nguyên')] },
  { n: '03', slug: 'my_services', short: 'Dịch vụ', title: 'Quản lý dịch vụ', desc: 'Theo dõi VPS, Proxy và gói tài nguyên theo trạng thái. Gia hạn, bật tắt máy và dùng thử ngay trong app.', screens: [s('s10', 'Chi tiết gói tài nguyên'), s('s11', 'Dịch vụ Proxy'), s('s12', 'Yêu cầu dùng thử')] },
  { n: '04', slug: 'finance', short: 'Tài chính', title: 'Tài chính', desc: 'Đơn hàng, lịch sử giao dịch, Xu và hạng tài khoản nằm chung một luồng thanh toán.', screens: [s('s13', 'Đơn hàng'), s('s14', 'Giao dịch'), s('s15', 'Xu'), s('s16', 'Hạng tài khoản')] },
  { n: '05', slug: 'support', short: 'Hỗ trợ', title: 'Thông báo và hỗ trợ', desc: 'Thông báo theo loại, ticket hỗ trợ dạng hội thoại, tạo và xoá ticket hàng loạt.', screens: [s('s17', 'Thông báo'), s('s18', 'Danh sách ticket'), s('s19', 'Hội thoại')] },
  { n: '06', slug: 'api_integration', short: 'API', title: 'Tích hợp API', desc: 'Đăng ký quyền API, quản lý IP được phép và theo dõi trạng thái duyệt.', screens: [s('s20', 'Tích hợp API'), s('s21', 'Chờ duyệt')] },
];

export const ITEMS = SECTIONS.flatMap((sec, si) => sec.screens.map((sc) => ({ ...sc, si })));
export const SECTION_START = SECTIONS.map((_, si) => ITEMS.findIndex((it) => it.si === si));

// Phần tối: 6 nhóm tính năng (bỏ phần 00 Tổng quan).
export const FEATURES = SECTIONS.slice(1);
export const MARQUEE = FEATURES.flatMap((sec) => sec.screens.map((sc) => sc.name));
