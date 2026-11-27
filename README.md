# Portfolio · Huynh Thanh Vu

Portfolio nhiều trang: trang chính giới thiệu bản thân và ba dự án, mỗi dự án có một case study riêng. React 19 + Framer Motion, build bằng Vite, deploy Vercel.

| Đường dẫn   | Trang |
|-------------|-------|
| `/`         | Portfolio Huynh Thanh Vu: hero, mục lục dự án, 3 dự án, kinh nghiệm, kỹ năng, liên hệ |
| `/cloudhub` | 01 · CloudHub Cloud Platform: case study hệ thống quản lý VPS đa cấp (7 phần) |
| `/mobile`   | 02 · CloudHub Mobile: vòng xoay 3D 21 màn + tấm nền tối 6 nhóm tính năng |
| `/itcc`     | 03 · I.T. Can Cook: "Thực đơn thiết kế", 18 màn theo 6 món + hệ thiết kế |

## Chạy thử

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # build ra dist/
npm run preview    # xem bản build tại http://localhost:4173
```

Cần Node 18+.

## Deploy lên Vercel

`vercel.json` dùng preset Vite (Build Command `npm run build`, Output Directory `dist`), cache dài hạn cho `/assets`, và rewrite mọi đường dẫn về `index.html` để `/cloudhub`, `/mobile`, `/itcc` mở thẳng được.

```bash
npx vercel          # bản preview
npx vercel --prod   # production
```

## Cấu trúc

```
src/
  App.jsx                 Chọn trang theo đường dẫn
  router.jsx              Router tối giản (History API): usePath, navigate, <Link>, usePage
  i18n.jsx                Song ngữ VI / EN: L(vi, en), useT(data), useLang, <LangSwitch>
  data.js                 PROFILE + dữ liệu CloudHub Mobile (SECTIONS, ITEMS, FEATURES, MARQUEE)
  content/
    home.js               Trang chính: dự án, kinh nghiệm, kỹ năng
    cloudhub.js           Case study CloudHub (vai trò, kiến trúc, màn hình, dòng tiền, công nghệ)
    itcc.js               I.T. Can Cook: 18 màn, 6 món, màu, cỡ chữ, component
  pages/
    Home.jsx · CloudHubCase.jsx · MobileCase.jsx · ItccCase.jsx
  sections/               Hero.jsx, DarkSheet.jsx (trang CloudHub Mobile)
  components/ hooks/      Dùng cho trang CloudHub Mobile
  styles/                 home.css (.hv-*), cloudhub.css (.ch-*), itcc.css (.tc-*)
  index.css               Style chung + trang CloudHub Mobile
public/
  screens/s01…s21.webp    Màn CloudHub Mobile
  cloudhub/*.png          6 ảnh chụp hệ thống CloudHub web
  itcc/<tên-màn>.png      18 màn I.T. Can Cook (onboarding-1, home, …, course-detail)
  cv/CV_Huynh_Thanh_Vu.pdf  File cho nút "Tải CV"
```

## Sửa nội dung

- Thông tin cá nhân: `src/data.js` (`PROFILE`) và `src/content/home.js`
- Nội dung từng case study: `src/content/*.js`
- Ảnh: thay file cùng tên trong `public/`

## Song ngữ (Tiếng Việt / English)

- Mọi trang có nút **VI / EN** trên header. Lựa chọn được lưu trong `localStorage`; lần đầu vào thì theo ngôn ngữ trình duyệt.
- Gửi link kèm ngôn ngữ: thêm `?lang=en` hoặc `?lang=vi`, ví dụ `/cloudhub?lang=en`.
- Mỗi chuỗi trong `src/content/*.js` và `src/data.js` viết dạng `L('tiếng Việt', 'English')`. Chuỗi giống nhau ở hai ngôn ngữ (tên công nghệ, số liệu) để nguyên.
- Trong nội dung case study CloudHub, chuỗi có thể dùng `` `code` ``, `**đậm**`, `*nghiêng*`.
