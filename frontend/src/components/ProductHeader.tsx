// ============================================================
// 🍠 薯信链 - 顶部产品标题栏（移动端优先）
// ============================================================

import { useNavigate } from 'react-router-dom';

interface ProductHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
}

export default function ProductHeader({ title, subtitle, showBack = false }: ProductHeaderProps) {
  const navigate = useNavigate();

  return (
    <header className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <div className="flex items-center px-4 py-3">
        {/* 返回按钮 */}
        {showBack && (
          <button
            onClick={() => navigate(-1)}
            className="mr-3 w-9 h-9 flex items-center justify-center rounded-full
                       hover:bg-gray-100 active:bg-gray-200 transition-colors shrink-0"
            aria-label="返回"
          >
            <svg className="w-5 h-5 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}

        <div className="flex items-center gap-2 min-w-0">
          {/* Logo */}
          <span className="text-2xl shrink-0">🍠</span>
          <div className="min-w-0">
            <h1 className="text-lg font-bold text-gray-900 truncate">{title}</h1>
            {subtitle && <p className="text-xs text-gray-500 truncate">{subtitle}</p>}
          </div>
        </div>
      </div>
    </header>
  );
}
