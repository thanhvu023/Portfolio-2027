import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
// Style chung nạp trước để CSS riêng của từng trang (home/cloudhub/itcc) đè lên được.
import './index.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
