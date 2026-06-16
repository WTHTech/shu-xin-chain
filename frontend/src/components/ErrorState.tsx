// ============================================================
// 🍠 薯信链 - 错误状态
// ============================================================

interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
}

export default function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="w-14 h-14 bg-red-50 rounded-2xl flex items-center justify-center mb-3">
        <svg className="w-7 h-7 text-red-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4.5c-.77-.833-2.694-.833-3.464 0L3.34 16.5c-.77.833.192 2.5 1.732 2.5z" />
        </svg>
      </div>
      <p className="text-sm text-gray-600 text-center mb-4">{message}</p>
      {onRetry && (
        <button onClick={onRetry}
          className="px-5 py-2 bg-emerald-500 text-white rounded-full text-xs font-semibold
                     active:bg-emerald-600 transition-colors shadow-sm">
          重新加载
        </button>
      )}
    </div>
  );
}
