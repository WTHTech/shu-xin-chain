// ============================================================
// 🍠 薯信链 - 加载状态
// ============================================================

interface LoadingStateProps {
  message?: string;
}

export default function LoadingState({ message = '加载中...' }: LoadingStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="relative w-10 h-10 mb-3">
        <div className="absolute inset-0 rounded-full border-3 border-gray-200" />
        <div className="absolute inset-0 rounded-full border-3 border-t-emerald-500 animate-spin" />
      </div>
      <p className="text-xs text-gray-400">{message}</p>
    </div>
  );
}
