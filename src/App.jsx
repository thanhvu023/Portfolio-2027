import { usePath } from './router.jsx';
import Home from './pages/Home.jsx';
import MobileCase from './pages/MobileCase.jsx';
import CloudHubCase from './pages/CloudHubCase.jsx';
import ItccCase from './pages/ItccCase.jsx';

// /          Portfolio Huynh Thanh Vu (trang chính, liệt kê 3 dự án)
// /cloudhub  01 · CloudHub Cloud Platform: case study hệ thống VPS đa cấp
// /mobile    02 · CloudHub Mobile: vòng xoay 3D + tấm nền tối
// /itcc      03 · I.T. Can Cook: "Thực đơn thiết kế"
const ROUTES = { '/': Home, '/cloudhub': CloudHubCase, '/mobile': MobileCase, '/itcc': ItccCase };

export default function App() {
  const path = usePath();
  const Page = ROUTES[path] ?? Home;
  return <Page key={path} />;
}
