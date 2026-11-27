// Nội dung "Portfolio ITCC - Thực đơn": 18 màn chia theo 6 "món". L(vi, en): chuỗi song ngữ.
// Ảnh nằm ở public/itcc/<id>.png, cắt từ ảnh xuất toàn canvas của file Figma prototype (750px = 375pt @2x).
import { L } from '../i18n.jsx';

export const ITCC_SCREENS = [
  ['onboarding-1', L('Thực đơn đủ chất', 'A balanced menu'), 0], ['onboarding-2', L('Cần gì có nấy', 'Everything you need'), 0], ['onboarding-3', L('Kết nối chuyên gia', 'Meet the experts'), 0], ['login', L('Đăng nhập', 'Sign in'), 0],
  ['setup-pantry', L('Chọn nguyên liệu', 'Pick ingredients'), 1], ['setup-measure', L('Thông tin cơ bản', 'Basic info'), 1], ['setup-output', L('Thực đơn của bạn', 'Your menu'), 1],
  ['home', L('Trang chủ', 'Home'), 2], ['browse', L('Món ăn', 'Dishes'), 2], ['favorites', L('Món yêu thích', 'Favourites'), 2],
  ['dish-ingredients', L('Nguyên liệu', 'Ingredients'), 3], ['dish-steps', L('Chế biến', 'Method'), 3], ['cooking-steps', L('Tất cả các bước', 'All steps'), 3], ['cooking-done', L('Hoàn tất', 'Done'), 3],
  ['pantry', L('Tủ bếp', 'Pantry'), 4], ['pantry-tools', L('Thiết bị làm bếp', 'Kitchen tools'), 4], ['premium-offer', L('Mời nâng cấp', 'Upgrade offer'), 5], ['premium-qr', L('Thanh toán MoMo', 'MoMo payment'), 5],
].map(([id, name, ch]) => ({ id, name, ch, src: `/itcc/${id}.png`, file: id.replace('-', ' ') }));

export const ITCC_COURSES = [
  { t: L('Mở đầu và đăng nhập', 'Welcome and sign-in'), c: L('Khai vị', 'Starter'), d: L(
    'Ba màn onboarding minh hoạ vẽ tay giới thiệu thực đơn, nguyên liệu và chuyên gia. Đăng nhập bằng email, Google hoặc Facebook.',
    'Three hand-drawn onboarding screens introduce menus, ingredients and experts. Sign in with email, Google or Facebook.',
  ) },
  { t: L('Bếp của bạn', 'Your kitchen'), c: L('Món chính', 'Main course'), d: L(
    'Người dùng khai báo nguyên liệu sẵn có, giới tính, năm sinh, chiều cao và cân nặng. App trả về thực đơn theo từng ngày.',
    'Users enter the ingredients they have, plus gender, birth year, height and weight. The app returns a day-by-day menu.',
  ) },
  { t: L('Khám phá món', 'Discover dishes'), c: L('Món chính', 'Main course'), d: L(
    'Trang chủ gợi ý món nổi bật và danh mục ẩm thực. Kho món có tìm kiếm, bộ lọc và danh sách yêu thích.',
    'Home suggests featured dishes and cuisine categories. The dish library has search, filters and a favourites list.',
  ) },
  { t: L('Từ công thức đến bàn ăn', 'From recipe to table'), c: L('Món đặc biệt', 'Chef’s special'), d: L(
    'Chi tiết món có dinh dưỡng, khẩu phần và độ khó, chia tab nguyên liệu và chế biến. Chế độ nấu đi từng bước, kết thúc bằng màn hoàn tất.',
    'Dish detail shows nutrition, servings and difficulty, with tabs for ingredients and method. Cooking mode goes step by step and ends on a done screen.',
  ) },
  { t: L('Tủ bếp', 'Pantry'), c: L('Món kèm', 'Side dish'), d: L(
    'Tủ bếp lưu nguyên liệu theo nhóm, nhập được bằng giọng nói, kèm danh sách thiết bị làm bếp để app chỉ gợi ý món bạn nấu được.',
    'The pantry stores ingredients by group and accepts voice input, plus a list of kitchen tools so the app only suggests dishes you can actually cook.',
  ) },
  { t: L('Nâng cấp Premium', 'Premium upgrade'), c: L('Tráng miệng', 'Dessert'), d: L(
    'Màn mời nâng cấp liệt kê quyền lợi Premium, thanh toán bằng mã QR qua ví MoMo và tự gia hạn theo tháng.',
    'The upgrade screen lists Premium benefits, takes payment by QR code through the MoMo wallet and renews monthly.',
  ) },
];

export const ITCC_COLORS = [
  ['#0A2533', L('Xanh than · chữ chính', 'Navy · body text')], ['#48525F', L('Xám đậm · chữ phụ', 'Dark grey · secondary text')],
  ['#97A2B0', L('Xám · chữ mờ, icon', 'Grey · muted text, icons')], ['#353535', L('Than · nút chính', 'Charcoal · primary button')],
  ['#FF7A00', L('Cam · thương hiệu', 'Orange · brand')], ['#F1F5F5', L('Xám nhạt · nền thẻ', 'Light grey · card background')],
  ['#FFFFFF', L('Trắng · nền màn', 'White · screen background')],
];

export const ITCC_TYPE = [
  [24, 700, L('Tiêu đề màn hình', 'Screen title')], [18, 700, L('Tiêu đề mục', 'Section title')], [16, 500, L('Nội dung chính', 'Body text')],
  [14, 500, L('Nút và nhãn', 'Buttons and labels')], [12, 500, L('Mô tả, thẻ món', 'Captions, dish cards')], [10, 500, L('Nhãn nhỏ', 'Small labels')],
];

export const ITCC_COMPONENTS = [
  ['Button', L('4 biến thể', '4 variants')], ['Top Bar', L('2 kiểu', '2 styles')], ['Bottom Bar', L('3 bộ', '3 sets')], ['Search Bar', '1'],
  ['Tabs', L('2 bộ', '2 sets')], ['Floating Button', L('2 trạng thái', '2 states')], ['Menu Icon', L('20 biến thể', '20 variants')], ['Iconly', '63 icon'],
];

export const ITCC_UI = {
  title: L('I.T. Can Cook · Thực đơn thiết kế · Huynh Thanh Vu', 'I.T. Can Cook · A design menu · Huynh Thanh Vu'),
  menuTitle: L('Thực đơn thiết kế', 'A design menu'),
  coverLabel: L('Bìa', 'Cover'),
  lede: L(
    'Ứng dụng gợi ý món ăn theo nguyên liệu trong bếp và thể trạng của bạn, phục vụ theo sáu món.',
    'An app that suggests dishes from what is in your kitchen and your body profile, served in six courses.',
  ),
  menu: L('Thực đơn', 'Menu'),
  menuNote: L('Rê chuột hoặc chạm vào từng dòng để xem màn hình.', 'Hover or tap a line to see the screen.'),
  ingredients: L('Nguyên liệu', 'Ingredients'),
  ingredientsNote: L('Hệ thiết kế rút từ trang UI Guidelines của file Figma.', 'The design system, taken from the UI Guidelines page of the Figma file.'),
  colors: L('Màu sắc', 'Colour'),
  type: L('Kiểu chữ', 'Type'),
  typeNote: L('Inter cho toàn bộ giao diện, Sofia Pro cho tiêu đề onboarding.', 'Inter across the interface, Sofia Pro for onboarding titles.'),
  components: L('Thành phần', 'Components'),
  thanks: L('Cảm ơn quý khách.', 'Thank you for dining.'),
  back: L('Về portfolio', 'Back to portfolio'),
};
