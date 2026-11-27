// Nội dung trang chính "Portfolio Huynh Thanh Vu".
export const HOME = {
  status: 'Frontend Developer tại CloudHub · TP. Hồ Chí Minh',
  lede: 'Hơn hai năm làm frontend tại CloudHub với agency admin portal, agency customer portal và nền tảng quản lý dịch vụ cloud. Công việc hằng ngày là bảng dữ liệu, bộ lọc, thao tác hàng loạt, form nghiệp vụ và tích hợp REST API.',
  facts: [
    ['Stack', 'ReactJS, Next.js, TypeScript, React Query, Zustand, Tailwind CSS'],
    ['Từ', '08/2024 tại CloudHub. Inc'],
    ['Học vấn', 'Khoa học máy tính, Đại học FPT'],
  ],
  phone: '0979 171 813',
  tel: '0979171813',
  cv: '/cv/CV_Huynh_Thanh_Vu.pdf',
};

// hover: màu tiêu đề khi rê chuột ở mục lục; tone: màu nền khối hình bên phải.
export const PROJECTS = [
  {
    id: 'p1', n: '01', name: 'CloudHub Cloud Platform', meta: 'Web · 2024–nay', hover: '#E86A00',
    kicker: '01 / Quản lý VPS', kickerColor: '#D1215E', to: '/cloudhub', cta: 'Xem case study',
    desc: 'Agency Admin, Agency Customer Portal và nền tảng quản lý dịch vụ cloud. Các ứng dụng đang chạy thật, phục vụ quản lý VPS, cấp phát dịch vụ, thanh toán, gia hạn, khách hàng và dashboard.',
    points: [
      'Bảng dữ liệu có tìm kiếm, lọc, phân trang và Bulk Action Bar để gia hạn một hoặc nhiều dịch vụ trong một luồng.',
      'Thư viện component dùng lại (bảng, form, dialog, thẻ) với trạng thái loading, empty, error nhất quán.',
      'JWT với token refresh, phân quyền theo vai trò trong UI. Server state bằng React Query, client state bằng Zustand và Redux Toolkit.',
    ],
    tags: ['Next.js', 'TypeScript', 'React Query', 'Zustand', 'Tailwind', 'shadcn/ui'],
    visual: 'browser',
    url: 'portal.cloudhub · /services',
    shots: [
      { src: '/cloudhub/customer-home.png', alt: 'Trang chủ khách hàng: số dư, bốn thẻ trạng thái VPS, danh sách cần gia hạn' },
      { src: '/cloudhub/agency-packs.png', alt: 'Danh sách gói tài nguyên của khách phía đại lý' },
      { src: '/cloudhub/vps-detail.png', alt: 'Chi tiết VPS: cấu hình, tài nguyên bổ sung và các nút hành động' },
    ],
  },
  {
    id: 'p2', n: '02', name: 'CloudHub Mobile', meta: 'iOS · Android · 2026', hover: '#D1215E',
    kicker: '02 / App khách hàng · chuẩn bị phát hành', kickerColor: '#D1215E', to: '/mobile', cta: 'Xem thiết kế',
    desc: 'Quản lý VPS, Proxy và thanh toán trên Android và iOS. 21 màn hình, chia thành 6 nhóm tính năng: đăng nhập, mua dịch vụ, quản lý dịch vụ, tài chính, hỗ trợ và tích hợp API.',
    points: [
      'Đăng nhập có 2FA, dashboard dịch vụ, thanh toán, gia hạn đơn lẻ và hàng loạt, lịch sử giao dịch, thông báo.',
      'Sửa lỗi bất đồng bộ trong luồng thanh toán và gia hạn (race condition, stale closure, gửi trùng), gom logic lặp vào shared hooks.',
      'Nâng Expo SDK 57 lên 58, viết test Jest chạy cùng ESLint trên GitHub Actions cho mỗi pull request.',
    ],
    tags: ['React Native', 'Expo', 'Jest', 'GitHub Actions'],
    visual: 'banner', ratio: '16/9',
    shots: [
      { src: '/cloudhub/mobile-banner.jpg', alt: 'CloudHub Customer — "Theo dõi, gia hạn dịch vụ mọi lúc": hai màn hình app, trang chủ với số dư ví và danh sách dịch vụ, và màn hình Dịch vụ của tôi lọc theo VPS VN, VPS NN, Proxy, gói tài nguyên' },
    ],
  },
  {
    id: 'p3', n: '03', name: 'I.T. Can Cook', meta: 'UI/UX · 2023', hover: '#E86A00',
    kicker: '03 / UI/UX · Frontend Developer', kickerColor: '#C25500', to: '/itcc', cta: 'Xem thiết kế',
    desc: 'Ứng dụng gợi ý món ăn theo nguyên liệu trong bếp và thể trạng của người dùng. 18 màn hình thiết kế trên Figma, kèm hệ thiết kế riêng.',
    points: [
      'Khai báo nguyên liệu và chỉ số cơ thể, app trả về thực đơn theo từng ngày.',
      'Chế độ nấu từng bước, tủ bếp nhập bằng giọng nói, gói Premium thanh toán qua QR MoMo.',
      'Hệ thiết kế gồm 7 màu, 6 cấp chữ Inter, 8 nhóm component và 63 icon.',
    ],
    tags: [],
    visual: 'phones', tone: 'sand', ratio: '375/812',
    shots: [
      { src: '/itcc/onboarding-1.png', alt: 'Onboarding' },
      { src: '/itcc/home.png', alt: 'Trang chủ' },
      { src: '/itcc/dish-ingredients.png', alt: 'Chi tiết món' },
    ],
  },
];

export const EXPERIENCE = [
  { when: '08/2024 – nay', org: 'CloudHub. Inc', role: 'Front-End / Full Stack Developer', text: 'Phát triển và nâng cấp tính năng cho các web app đang vận hành. Làm việc theo Agile/Scrum cùng Backend, UI/UX và QA, theo dõi task trên Trello.' },
  { when: '09/2024 – 12/2024', org: 'US-Study', role: 'Front-End Developer · ReactJS, Redux Toolkit, Firebase', text: 'Giao diện nền tảng du học: hồ sơ sinh viên, đăng ký chương trình, theo dõi trạng thái hồ sơ. Tích hợp cổng thanh toán nhiều phương thức.' },
  { when: '12/2022 – 04/2023', org: 'FPT Software', role: 'Intern · Team leader', text: 'Dẫn nhóm 6 thực tập sinh xây web quản trị, chia task, chạy họp nhóm và giữ tài liệu dự án đúng tiến độ mentor đề ra.' },
  { when: '09/2020 – 10/2024', org: 'Đại học FPT', role: 'Cử nhân Khoa học máy tính · GPA 7/10' },
];

export const SKILLS = [
  ['Frontend', 'ReactJS, Next.js, TypeScript, JavaScript (ES6+), HTML5, CSS3 / SCSS, responsive design'],
  ['State & Data', 'React Query, Zustand, Redux Toolkit; Promise, async/await, retry và xử lý lỗi'],
  ['Styling & UI', 'Tailwind CSS, shadcn/ui, thư viện component dùng lại; trạng thái loading, skeleton, empty, error'],
  ['API & Auth', 'RESTful API, JWT có token refresh, xác thực 2 yếu tố, phân quyền theo vai trò'],
  ['AI-assisted', 'Claude Code, Cursor, ChatGPT, Antigravity. Mọi thay đổi đều được review và test trước khi merge'],
  ['Chất lượng & công cụ', 'Jest, ESLint, Git, GitHub Actions, Trello, Figma, npm. Thêm: React Native, Expo, Node.js, MySQL, MongoDB'],
];
