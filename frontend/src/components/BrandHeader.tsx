// ============================================================
// 🍠 薯信链 - 顶部品牌区（/trace/ 扫码页专用）
// ============================================================

interface BrandHeaderProps {
  status: 'updated' | 'stale' | 'demo';
  updateTime?: string;
}

const STATUS_MAP = {
  updated: { text: '✅ 数据已更新',   bg: 'bg-emerald-50 text-emerald-700 border-emerald-200' },
  stale:   { text: '⚠️ 数据较旧',   bg: 'bg-amber-50 text-amber-700 border-amber-200' },
  demo:    { text: '🔬 测试 Demo',  bg: 'bg-sky-50 text-sky-700 border-sky-200' },
} as const;

export default function BrandHeader({ status }: BrandHeaderProps) {
  const s = STATUS_MAP[status];

  return (
    <header className="bg-gradient-to-b from-white to-gray-50/50 border-b border-gray-100">
      <div className="px-4 py-3">
        {/* 品牌行 */}
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-xl shrink-0">
            🍠
          </div>
          <div>
            <h1 className="text-lg font-extrabold text-gray-900 tracking-tight">
              薯信链
            </h1>
            <p className="text-2xs text-gray-500">数字助农 · 农产品数据溯源</p>
          </div>
        </div>

        {/* 状态标签 */}
        <div className={`inline-flex items-center gap-1.5 mt-3 px-2.5 py-1 rounded-full text-2xs font-medium border ${s.bg}`}>
          <span className={`w-1.5 h-1.5 rounded-full ${status === 'updated' ? 'bg-emerald-500 animate-pulse' : status === 'stale' ? 'bg-amber-500' : 'bg-sky-500'}`} />
          {s.text}
        </div>
      </div>
    </header>
  );
}
