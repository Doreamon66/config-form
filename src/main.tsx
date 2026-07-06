import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route } from 'react-router-dom';
import 'antd/dist/antd.min.css';
import './index.css';
import App from './App';
import ExamConfigPage from './pages/exam-config';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HashRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/exam-config" element={<ExamConfigPage />} />
      </Routes>
    </HashRouter>
  </StrictMode>,
);
