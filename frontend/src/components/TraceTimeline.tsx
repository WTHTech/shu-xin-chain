// ============================================================
// 🍠 薯信链 - 生长/管理记录时间线
// 展示: 种植 → 施肥 → 灌溉 → 防虫 → 采集 → 检测 → 包装 → 采收
// ============================================================

import type { TraceRecord, TraceRecordType } from '../types';
import { formatDateTime } from '../utils/format';

interface TraceTimelineProps {
  records: TraceRecord[];
}

const TYPE_CFG: Record<TraceRecordType, { icon: string; label: string; bar: string }> = {
  planting:    { icon: '🌱', label: '种植', bar: 'bg-emerald-400' },
  fertilizing: { icon: '🧪', label: '施肥', bar: 'bg-yellow-400' },
  watering:    { icon: '💧', label: '灌溉', bar: 'bg-blue-400' },
  pesticide:   { icon: '🛡️', label: '防虫', bar: 'bg-purple-400' },
  collection:  { icon: '🧫', label: '采样', bar: 'bg-teal-400' },
  inspection:  { icon: '🔍', label: '检测', bar: 'bg-cyan-400' },
  packaging:   { icon: '📦', label: '包装', bar: 'bg-amber-400' },
  harvest:     { icon: '🧺', label: '采收', bar: 'bg-orange-400' },
};

export default function TraceTimeline({ records }: TraceTimelineProps) {
  if (records.length === 0) {
    return (
      <div className="card p-4">
        <h3 className="section-title mb-3">📋 生长 / 管理记录</h3>
        <div className="text-center py-8 text-gray-400">
          <span className="text-3xl block mb-2">📭</span>
          <p className="text-sm">暂无溯源记录</p>
          <p className="text-2xs mt-1">数据将在农事操作后录入</p>
        </div>
      </div>
    );
  }

  return (
    <div className="card p-4">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-base">📋</span>
        <h3 className="text-sm font-bold text-gray-800">生长 / 管理记录</h3>
        <span className="text-2xs text-gray-400 ml-auto">{records.length} 条</span>
      </div>

      <div className="relative">
        {/* 时间线主轴 */}
        <div className="absolute left-[13px] top-2 bottom-1 w-0.5 bg-gray-150 bg-gray-200" />

        <div className="space-y-4">
          {records.map((r) => {
            const cfg = TYPE_CFG[r.type] ?? TYPE_CFG.planting;
            return (
              <div key={r.id} className="relative flex gap-3">
                {/* 节点圆点 + 彩色竖条 */}
                <div className="relative z-10 shrink-0">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center text-sm bg-white border-2 shadow-sm`}
                       style={{ borderColor: cfg.bar.replace('bg-', '') }}>
                    {cfg.icon}
                  </div>
                </div>

                {/* 内容 */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap mb-1">
                    <span className="font-semibold text-sm text-gray-900">{r.title}</span>
                    <span className={`text-2xs px-1.5 py-0.5 rounded-full font-medium text-white ${cfg.bar}`}>
                      {cfg.label}
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{r.description}</p>
                  <p className="text-2xs text-gray-400 mt-1.5">{formatDateTime(r.time)}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
