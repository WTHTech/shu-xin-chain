// ============================================================
// 🍠 薯信链 - 根组件 & 路由
// ============================================================

import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import BatchTracePage from './pages/BatchTracePage';
import AdminDemoPage from './pages/AdminDemoPage';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* 首页：批次列表 */}
        <Route path="/" element={<HomePage />} />

        {/* 批次溯源页（支持路径参数 + 查询参数） */}
        <Route path="/trace/:batchId" element={<BatchTracePage />} />
        <Route path="/trace" element={<BatchTracePage />} />

        {/* 开发测试页 */}
        <Route path="/admin-demo" element={<AdminDemoPage />} />

        {/* 404 兜底 */}
        <Route
          path="*"
          element={
            <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 px-4">
              <span className="text-6xl mb-4">🍠</span>
              <h1 className="text-xl font-bold text-gray-800 mb-2">页面不存在</h1>
              <p className="text-sm text-gray-500 mb-6">您访问的页面未找到</p>
              <a
                href="/"
                className="px-6 py-2 bg-primary-500 text-white rounded-full text-sm font-medium"
              >
                返回首页
              </a>
            </div>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
