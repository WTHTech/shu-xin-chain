// ============================================================
// 🍠 薯信链 - 页面底部说明
// ============================================================

export default function PageFooter() {
  return (
    <footer className="text-center py-5 px-4 border-t border-gray-100">
      <div className="inline-flex items-center gap-1.5 bg-gray-100 rounded-full px-3 py-1.5 mb-2.5">
        <span className="text-sm">🍠</span>
        <span className="text-2xs text-gray-500 font-medium">薯信链 · 数字助农</span>
      </div>
      <p className="text-2xs text-gray-400 leading-relaxed">
        当前页面为薯信链最小 Demo，部分数据为校内测试数据。
        <br />
        正式版本将接入区块链存证与实时传感器数据。
      </p>
    </footer>
  );
}
