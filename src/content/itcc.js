// Nội dung "Portfolio ITCC - Thực đơn": 18 màn chia theo 6 "món".
// Ảnh nằm ở public/itcc/<id>.png, cắt từ ảnh xuất toàn canvas của file Figma prototype (750px = 375pt @2x).

export const ITCC_SCREENS = [
  ['onboarding-1', 'Thực đơn đủ chất', 0], ['onboarding-2', 'Cần gì có nấy', 0], ['onboarding-3', 'Kết nối chuyên gia', 0], ['login', 'Đăng nhập', 0],
  ['setup-pantry', 'Chọn nguyên liệu', 1], ['setup-measure', 'Thông tin cơ bản', 1], ['setup-output', 'Thực đơn của bạn', 1],
  ['home', 'Trang chủ', 2], ['browse', 'Món ăn', 2], ['favorites', 'Món yêu thích', 2],
  ['dish-ingredients', 'Nguyên liệu', 3], ['dish-steps', 'Chế biến', 3], ['cooking-steps', 'Tất cả các bước', 3], ['cooking-done', 'Hoàn tất', 3],
  ['pantry', 'Tủ bếp', 4], ['pantry-tools', 'Thiết bị làm bếp', 4], ['premium-offer', 'Mời nâng cấp', 5], ['premium-qr', 'Thanh toán MoMo', 5],
].map(([id, name, ch]) => ({ id, name, ch, src: `/itcc/${id}.png`, file: id.replace('-', ' ') }));

export const ITCC_COURSES = [
  { t: 'Mở đầu và đăng nhập', c: 'Khai vị', d: 'Ba màn onboarding minh hoạ vẽ tay giới thiệu thực đơn, nguyên liệu và chuyên gia. Đăng nhập bằng email, Google hoặc Facebook.' },
  { t: 'Bếp của bạn', c: 'Món chính', d: 'Người dùng khai báo nguyên liệu sẵn có, giới tính, năm sinh, chiều cao và cân nặng. App trả về thực đơn theo từng ngày.' },
  { t: 'Khám phá món', c: 'Món chính', d: 'Trang chủ gợi ý món nổi bật và danh mục ẩm thực. Kho món có tìm kiếm, bộ lọc và danh sách yêu thích.' },
  { t: 'Từ công thức đến bàn ăn', c: 'Món đặc biệt', d: 'Chi tiết món có dinh dưỡng, khẩu phần và độ khó, chia tab nguyên liệu và chế biến. Chế độ nấu đi từng bước, kết thúc bằng màn hoàn tất.' },
  { t: 'Tủ bếp', c: 'Món kèm', d: 'Tủ bếp lưu nguyên liệu theo nhóm, nhập được bằng giọng nói, kèm danh sách thiết bị làm bếp để app chỉ gợi ý món bạn nấu được.' },
  { t: 'Nâng cấp Premium', c: 'Tráng miệng', d: 'Màn mời nâng cấp liệt kê quyền lợi Premium, thanh toán bằng mã QR qua ví MoMo và tự gia hạn theo tháng.' },
];

export const ITCC_COLORS = [
  ['#0A2533', 'Xanh than · chữ chính'], ['#48525F', 'Xám đậm · chữ phụ'], ['#97A2B0', 'Xám · chữ mờ, icon'], ['#353535', 'Than · nút chính'],
  ['#FF7A00', 'Cam · thương hiệu'], ['#F1F5F5', 'Xám nhạt · nền thẻ'], ['#FFFFFF', 'Trắng · nền màn'],
];

export const ITCC_TYPE = [
  [24, 700, 'Tiêu đề màn hình'], [18, 700, 'Tiêu đề mục'], [16, 500, 'Nội dung chính'],
  [14, 500, 'Nút và nhãn'], [12, 500, 'Mô tả, thẻ món'], [10, 500, 'Nhãn nhỏ'],
];

export const ITCC_COMPONENTS = [
  ['Button', '4 biến thể'], ['Top Bar', '2 kiểu'], ['Bottom Bar', '3 bộ'], ['Search Bar', '1'],
  ['Tabs', '2 bộ'], ['Floating Button', '2 trạng thái'], ['Menu Icon', '20 biến thể'], ['Iconly', '63 icon'],
];
