// Nội dung trang chính "Portfolio Huynh Thanh Vu". L(vi, en): chuỗi song ngữ, xem src/i18n.jsx.
import { L } from '../i18n.jsx';

export const HOME_UI = {
  title: L('Huynh Thanh Vu · Frontend Developer', 'Huynh Thanh Vu · Frontend Developer'),
  navLabel: L('Mục chính', 'Main'),
  nav: {
    projects: L('Dự án', 'Work'),
    experience: L('Kinh nghiệm', 'Experience'),
    skills: L('Kỹ năng', 'Skills'),
    contact: L('Liên hệ', 'Contact'),
  },
  cv: L('Tải CV ↓', 'Download CV ↓'),
  indexHead: L('Dự án chọn lọc', 'Selected work'),
  experience: L('Kinh nghiệm', 'Experience'),
  skills: L('Kỹ năng', 'Skills'),
  bye: L('Cùng làm việc nhé.', 'Let’s work together.'),
  langName: L('Tiếng Việt', 'English'),
};

export const HOME = {
  status: L('Frontend Developer tại CloudHub · TP. Hồ Chí Minh', 'Frontend Developer at CloudHub · Ho Chi Minh City'),
  lede: L(
    'Hơn hai năm làm frontend tại CloudHub với agency admin portal, agency customer portal và nền tảng quản lý dịch vụ cloud. Công việc hằng ngày là bảng dữ liệu, bộ lọc, thao tác hàng loạt, form nghiệp vụ và tích hợp REST API.',
    'Two-plus years building the frontend at CloudHub: an agency admin portal, an agency customer portal and a cloud service management platform. My daily work is data tables, filters, bulk actions, business forms and REST API integration.',
  ),
  facts: [
    [L('Stack', 'Stack'), 'ReactJS, Next.js, TypeScript, React Query, Zustand, Tailwind CSS'],
    [L('Từ', 'Since'), L('08/2024 tại CloudHub. Inc', '08/2024 at CloudHub. Inc')],
    [L('Học vấn', 'Education'), L('Khoa học máy tính, Đại học FPT', 'Computer Science, FPT University')],
  ],
  phone: '0979 171 813',
  tel: '0979171813',
  cv: '/cv/CV_Huynh_Thanh_Vu.pdf',
};

// hover: màu tiêu đề khi rê chuột ở mục lục; tone: màu nền khối hình bên phải.
export const PROJECTS = [
  {
    id: 'p1', n: '01', name: 'CloudHub Cloud Platform', meta: L('Web · 2024–nay', 'Web · 2024–now'), hover: '#E86A00',
    kicker: L('01 / Quản lý VPS', '01 / VPS management'), kickerColor: '#D1215E', to: '/cloudhub', cta: L('Xem case study', 'Read the case study'),
    desc: L(
      'Agency Admin, Agency Customer Portal và nền tảng quản lý dịch vụ cloud. Các ứng dụng đang chạy thật, phục vụ quản lý VPS, cấp phát dịch vụ, thanh toán, gia hạn, khách hàng và dashboard.',
      'Agency Admin, Agency Customer Portal and a cloud service management platform. All of them run in production, covering VPS management, provisioning, payments, renewals, customers and dashboards.',
    ),
    points: [
      L('Bảng dữ liệu có tìm kiếm, lọc, phân trang và Bulk Action Bar để gia hạn một hoặc nhiều dịch vụ trong một luồng.',
        'Data tables with search, filters, pagination and a Bulk Action Bar to renew one or many services in a single flow.'),
      L('Thư viện component dùng lại (bảng, form, dialog, thẻ) với trạng thái loading, empty, error nhất quán.',
        'A reusable component library (tables, forms, dialogs, cards) with consistent loading, empty and error states.'),
      L('JWT với token refresh, phân quyền theo vai trò trong UI. Server state bằng React Query, client state bằng Zustand và Redux Toolkit.',
        'JWT with token refresh and role-based permissions in the UI. Server state in React Query, client state in Zustand and Redux Toolkit.'),
    ],
    tags: ['Next.js', 'TypeScript', 'React Query', 'Zustand', 'Tailwind', 'shadcn/ui'],
    visual: 'browser',
    url: 'portal.cloudhub · /services',
    shots: [
      { src: '/cloudhub/customer-home.png', alt: L('Trang chủ khách hàng: số dư, bốn thẻ trạng thái VPS, danh sách cần gia hạn', 'Customer home: balance, four VPS status cards and a list of services due for renewal') },
      { src: '/cloudhub/agency-packs.png', alt: L('Danh sách gói tài nguyên của khách phía đại lý', 'Customer resource packs, as seen by the agency') },
      { src: '/cloudhub/vps-detail.png', alt: L('Chi tiết VPS: cấu hình, tài nguyên bổ sung và các nút hành động', 'VPS detail: configuration, add-on resources and action buttons') },
    ],
  },
  {
    id: 'p2', n: '02', name: 'CloudHub Mobile', meta: 'iOS · Android · 2026', hover: '#D1215E',
    kicker: L('02 / App khách hàng · chuẩn bị phát hành', '02 / Customer app · pre-release'), kickerColor: '#D1215E', to: '/mobile', cta: L('Xem thiết kế', 'See the design'),
    desc: L(
      'Quản lý VPS, Proxy và thanh toán trên Android và iOS. 21 màn hình, chia thành 6 nhóm tính năng: đăng nhập, mua dịch vụ, quản lý dịch vụ, tài chính, hỗ trợ và tích hợp API.',
      'VPS, proxy and payment management on Android and iOS. 21 screens in 6 feature groups: sign-in, buying services, managing services, finance, support and API integration.',
    ),
    points: [
      L('Đăng nhập có 2FA, dashboard dịch vụ, thanh toán, gia hạn đơn lẻ và hàng loạt, lịch sử giao dịch, thông báo.',
        'Sign-in with 2FA, a service dashboard, payments, single and bulk renewal, transaction history and notifications.'),
      L('Sửa lỗi bất đồng bộ trong luồng thanh toán và gia hạn (race condition, stale closure, gửi trùng), gom logic lặp vào shared hooks.',
        'Fixed async bugs in the payment and renewal flows (race conditions, stale closures, duplicate submits) and moved repeated logic into shared hooks.'),
      L('Nâng Expo SDK 57 lên 58, viết test Jest chạy cùng ESLint trên GitHub Actions cho mỗi pull request.',
        'Upgraded Expo SDK 57 to 58 and wrote Jest tests that run with ESLint on GitHub Actions for every pull request.'),
    ],
    tags: ['React Native', 'Expo', 'Jest', 'GitHub Actions'],
    visual: 'banner', ratio: '16/9',
    shots: [
      { src: '/cloudhub/mobile-banner.jpg', alt: L(
        'CloudHub Customer — "Theo dõi, gia hạn dịch vụ mọi lúc": hai màn hình app, trang chủ với số dư ví và danh sách dịch vụ, và màn hình Dịch vụ của tôi lọc theo VPS VN, VPS NN, Proxy, gói tài nguyên',
        'CloudHub Customer, "Track and renew your services anytime": two app screens, the home screen with wallet balance and service list, and My services filtered by VN VPS, foreign VPS, Proxy and resource packs',
      ) },
    ],
  },
  {
    id: 'p3', n: '03', name: 'I.T. Can Cook', meta: 'UI/UX · 2023', hover: '#E86A00',
    kicker: '03 / UI/UX · Frontend Developer', kickerColor: '#C25500', to: '/itcc', cta: L('Xem thiết kế', 'See the design'),
    desc: L(
      'Ứng dụng gợi ý món ăn theo nguyên liệu trong bếp và thể trạng của người dùng. 18 màn hình thiết kế trên Figma, kèm hệ thiết kế riêng.',
      'An app that suggests dishes from what is in your kitchen and your body profile. 18 screens designed in Figma, with its own design system.',
    ),
    points: [
      L('Khai báo nguyên liệu và chỉ số cơ thể, app trả về thực đơn theo từng ngày.',
        'Enter your ingredients and body measurements, and the app returns a day-by-day menu.'),
      L('Chế độ nấu từng bước, tủ bếp nhập bằng giọng nói, gói Premium thanh toán qua QR MoMo.',
        'Step-by-step cooking mode, a pantry you can fill by voice, and a Premium plan paid by MoMo QR.'),
      L('Hệ thiết kế gồm 7 màu, 6 cấp chữ Inter, 8 nhóm component và 63 icon.',
        'A design system of 7 colours, 6 Inter type sizes, 8 component groups and 63 icons.'),
    ],
    tags: [],
    visual: 'phones', tone: 'sand', ratio: '375/812',
    shots: [
      { src: '/itcc/onboarding-1.png', alt: 'Onboarding' },
      { src: '/itcc/home.png', alt: L('Trang chủ', 'Home') },
      { src: '/itcc/dish-ingredients.png', alt: L('Chi tiết món', 'Dish detail') },
    ],
  },
];

export const EXPERIENCE = [
  { when: L('08/2024 – nay', '08/2024 – now'), org: 'CloudHub. Inc', role: 'Front-End / Full Stack Developer', text: L(
    'Phát triển và nâng cấp tính năng cho các web app đang vận hành. Làm việc theo Agile/Scrum cùng Backend, UI/UX và QA, theo dõi task trên Trello.',
    'Build and improve features for web apps in production. Work in Agile/Scrum with Backend, UI/UX and QA, tracking tasks in Trello.',
  ) },
  { when: '09/2024 – 12/2024', org: 'US-Study', role: 'Front-End Developer · ReactJS, Redux Toolkit, Firebase', text: L(
    'Giao diện nền tảng du học: hồ sơ sinh viên, đăng ký chương trình, theo dõi trạng thái hồ sơ. Tích hợp cổng thanh toán nhiều phương thức.',
    'UI for a study-abroad platform: student profiles, program applications and application status tracking. Integrated a multi-method payment gateway.',
  ) },
  { when: '12/2022 – 04/2023', org: 'FPT Software', role: L('Intern · Team leader', 'Intern · Team leader'), text: L(
    'Dẫn nhóm 6 thực tập sinh xây web quản trị, chia task, chạy họp nhóm và giữ tài liệu dự án đúng tiến độ mentor đề ra.',
    'Led a team of 6 interns building an admin web app: split tasks, ran team meetings and kept project docs on the schedule set by our mentor.',
  ) },
  { when: '09/2020 – 10/2024', org: L('Đại học FPT', 'FPT University'), role: L('Cử nhân Khoa học máy tính · GPA 7/10', 'BSc in Computer Science · GPA 7/10') },
];

export const SKILLS = [
  ['Frontend', 'ReactJS, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3 / SCSS, responsive design'],
  ['State & Data', L('React Query, Zustand, Redux Toolkit; Promise, async/await, retry và xử lý lỗi', 'React Query, Zustand, Redux Toolkit; Promise, async/await, retries and error handling')],
  ['Styling & UI', L('Tailwind CSS, shadcn/ui, thư viện component dùng lại; trạng thái loading, skeleton, empty, error', 'Tailwind CSS, shadcn/ui, reusable component libraries; loading, skeleton, empty and error states')],
  ['API & Auth', L('RESTful API, JWT có token refresh, xác thực 2 yếu tố, phân quyền theo vai trò', 'RESTful APIs, JWT with token refresh, two-factor authentication, role-based access')],
  ['AI-assisted', L('Claude Code, Cursor, ChatGPT, Antigravity. Mọi thay đổi đều được review và test trước khi merge', 'Claude Code, Cursor, ChatGPT, Antigravity. Every change is reviewed and tested before it is merged')],
  [L('Chất lượng & công cụ', 'Quality & tooling'), L('Jest, ESLint, Git, GitHub Actions, Trello, Figma, npm. Thêm: React Native, Expo, Node.js, MySQL, MongoDB', 'Jest, ESLint, Git, GitHub Actions, Trello, Figma, npm. Also: React Native, Expo, Node.js, MySQL, MongoDB')],
];
