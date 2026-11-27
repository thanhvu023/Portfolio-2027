import { L, useT } from './i18n.jsx';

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

const SECTIONS = [
  { n: '00', short: L('Tổng quan', 'Overview'), title: 'CloudHub Mobile',
    desc: L('Trang chủ, dịch vụ của tôi và chi tiết VPS: ba màn khách hàng mở nhiều nhất.', 'Home, My services and VPS detail: the three screens customers open most.'),
    screens: [s('s01', L('Trang chủ', 'Home')), s('s02', L('Dịch vụ của tôi', 'My services')), s('s03', L('Chi tiết VPS', 'VPS detail'))] },
  { n: '01', slug: 'auth_onboarding', short: L('Đăng nhập', 'Sign in'), title: L('Mở đầu và đăng nhập', 'Onboarding and sign-in'),
    desc: L('Phong cách kính mờ trên nền hồng nhạt, dùng chung cho onboarding, đăng nhập và tạo tài khoản. Hỗ trợ Face ID, vân tay và xác thực 2 yếu tố.', 'Frosted glass on a soft pink background, shared by onboarding, sign-in and sign-up. Supports Face ID, fingerprint and two-factor authentication.'),
    screens: [s('s04', 'Onboarding'), s('s05', L('Đăng nhập', 'Sign in')), s('s06', L('Tạo tài khoản', 'Create account'))] },
  { n: '02', slug: 'shop_register', short: L('Mua sắm', 'Shop'), title: L('Đăng ký dịch vụ', 'Buying a service'),
    desc: L('Lưới thẻ 2 cột với thanh so sánh CPU, RAM, SSD. Chọn kỳ hạn ở đầu màn, giá mọi gói đổi theo.', 'A two-column card grid with CPU, RAM and SSD comparison bars. Pick a billing term at the top and every plan’s price updates.'),
    screens: [s('s07', 'GOLD NVME'), s('s08', 'VPS GPU'), s('s09', L('Gói tài nguyên', 'Resource packs'))] },
  { n: '03', slug: 'my_services', short: L('Dịch vụ', 'Services'), title: L('Quản lý dịch vụ', 'Managing services'),
    desc: L('Theo dõi VPS, Proxy và gói tài nguyên theo trạng thái. Gia hạn, bật tắt máy và dùng thử ngay trong app.', 'Track VPS, proxies and resource packs by status. Renew, power machines on and off, and request trials right in the app.'),
    screens: [s('s10', L('Chi tiết gói tài nguyên', 'Resource pack detail')), s('s11', L('Dịch vụ Proxy', 'Proxy services')), s('s12', L('Yêu cầu dùng thử', 'Trial request'))] },
  { n: '04', slug: 'finance', short: L('Tài chính', 'Finance'), title: L('Tài chính', 'Finance'),
    desc: L('Đơn hàng, lịch sử giao dịch, Xu và hạng tài khoản nằm chung một luồng thanh toán.', 'Orders, transaction history, Coins and account tiers live in one payment flow.'),
    screens: [s('s13', L('Đơn hàng', 'Orders')), s('s14', L('Giao dịch', 'Transactions')), s('s15', L('Xu', 'Coins')), s('s16', L('Hạng tài khoản', 'Account tier'))] },
  { n: '05', slug: 'support', short: L('Hỗ trợ', 'Support'), title: L('Thông báo và hỗ trợ', 'Notifications and support'),
    desc: L('Thông báo theo loại, ticket hỗ trợ dạng hội thoại, tạo và xoá ticket hàng loạt.', 'Notifications by type, support tickets as conversations, and bulk ticket creation and deletion.'),
    screens: [s('s17', L('Thông báo', 'Notifications')), s('s18', L('Danh sách ticket', 'Ticket list')), s('s19', L('Hội thoại', 'Conversation'))] },
  { n: '06', slug: 'api_integration', short: 'API', title: L('Tích hợp API', 'API integration'),
    desc: L('Đăng ký quyền API, quản lý IP được phép và theo dõi trạng thái duyệt.', 'Apply for API access, manage allowed IPs and follow the approval status.'),
    screens: [s('s20', L('Tích hợp API', 'API integration')), s('s21', L('Chờ duyệt', 'Pending approval'))] },
];

const ITEMS = SECTIONS.flatMap((sec, si) => sec.screens.map((sc) => ({ ...sc, si })));

// Chữ dùng trong Hero và DarkSheet của trang /mobile.
const UI = {
  title: L('CloudHub Mobile · Huynh Thanh Vu', 'CloudHub Mobile · Huynh Thanh Vu'),
  back: L('về trang portfolio', 'back to the portfolio'),
  intro: L('Quản lý VPS, Proxy và thanh toán trên Android và iOS. 21 màn hình đã chốt, kéo để xoay.', 'VPS, proxy and payment management on Android and iOS. 21 final screens. Drag to spin.'),
  stage: L('Vòng màn hình, kéo hoặc dùng phím mũi tên để xoay', 'Screen carousel. Drag or use the arrow keys to spin'),
  chips: L('Các phần', 'Sections'),
  prev: L('Màn trước', 'Previous screen'),
  next: L('Màn sau', 'Next screen'),
  cue: L('Xem chi tiết từng phần', 'See each section in detail'),
  sheetTitle: L('Từng phần, từng màn.', 'Every section, every screen.'),
  sheetLede: L('Sáu nhóm tính năng, mỗi nhóm kèm các màn đã chốt trên Android và iOS, cùng một hệ thiết kế.', 'Six feature groups, each with its final screens on Android and iOS, built on one design system.'),
};

const MOBILE = { SECTIONS, ITEMS, UI };

/** Dữ liệu trang /mobile theo ngôn ngữ đang chọn. */
export function useMobile() {
  const { SECTIONS: sections, ITEMS: items, UI: ui } = useT(MOBILE);
  return {
    SECTIONS: sections,
    ITEMS: items,
    UI: ui,
    SECTION_START: sections.map((_, si) => items.findIndex((it) => it.si === si)),
    // Phần tối: 6 nhóm tính năng (bỏ phần 00 Tổng quan).
    FEATURES: sections.slice(1),
    MARQUEE: sections.slice(1).flatMap((sec) => sec.screens.map((sc) => sc.name)),
  };
}

// Số màn không đổi theo ngôn ngữ (Ring và Hero dùng để tính góc).
export const SCREEN_COUNT = ITEMS.length;
