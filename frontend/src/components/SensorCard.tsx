// ============================================================
// 🍠 薯信链 - 传感器指标卡片（含趋势条 + 状态）
// ============================================================

import { useMemo } from 'react';
import type { SensorStatus } from '../types';

interface SensorCardProps {
  label: string;
  value: number;
  unit: string;
  icon: string;
  color: string;          // 数值颜色（Tailwind text-xxx）
  status: SensorStatus;
  statusLabel?: string;
}

/** 状态 → 背景色 + 文字色 */
const STATUS_STYLE: Record<SensorStatus, { bg: string; text: string; dot: string }> = {
  normal: { bg: 'bg-emerald-50',  text: 'text-emerald-700', dot: 'bg-emerald-500' },
  high:   { bg: 'bg-red-50',     text: 'text-red-600',     dot: 'bg-red-500' },
  low:    { bg: 'bg-amber-50',   text: 'text-amber-700',   dot: 'bg-amber-500' },
  nodata: { bg: 'bg-gray-50',    text: 'text-gray-400',    dot: 'bg-gray-300' },
};

/** 基于当前值生成 6 个模拟趋势柱（纯视觉，仅用于 Demo） */
function useTrendBars(value: number, status: SensorStatus): number[] {
  return useMemo(() => {
    if (status === 'nodata') return [];
    // 以当前值为基准，生成前 5 个时间点的模拟值（±8% 随机波动）
    const bars: number[] = [];
    for (let i = 0; i < 5; i++) {
      const jitter = 0.88 + Math.random() * 0.24;
      bars.push(Math.round(value * jitter * 10) / 10);
    }
    bars.push(value); // 最后一个=当前值
    return bars;
  }, [value, status]);
}

export default function SensorCard({ label, value, unit, icon, color, status, statusLabel }: SensorCardProps) {
  const isEmpty = status === 'nodata';
  const st = STATUS_STYLE[status];
  const trendBars = useTrendBars(value, status);
  const maxBar = Math.max(...trendBars, 1);

  return (
    <div className={`card p-3 flex flex-col items-center ${isEmpty ? 'opacity-50' : ''}`}>
      {/* 图标 + 状态点 */}
      <div className="flex items-center gap-1.5 w-full mb-1">
        <span className="text-base">{icon}</span>
        <span className="text-2xs text-gray-400 truncate flex-1">{label}</span>
        <span className={`w-1.5 h-1.5 rounded-full ${st.dot} shrink-0`} />
      </div>

      {/* 数值 */}
      {isEmpty ? (
        <span className="text-gray-300 text-xl font-extrabold my-2">--</span>
      ) : (
        <span className={`metric-value ${color} my-1`}>
          {value.toFixed(1)}
        </span>
      )}

      {/* 单位 */}
      <span className="metric-unit -mt-0.5 mb-2">{isEmpty ? '' : unit}</span>

      {/* 趋势条（仅在有数据时显示） */}
      {!isEmpty && trendBars.length > 0 && (
        <div className="flex items-end gap-[3px] h-7 w-full max-w-[60px] mb-2">
          {trendBars.map((v, i) => {
            const h = Math.max(15, (v / maxBar) * 100);
            const isLast = i === trendBars.length - 1;
            return (
              <div
                key={i}
                className={`flex-1 rounded-sm trend-bar ${isLast ? color.replace('text-', 'bg-') : 'bg-gray-200'}`}
                style={{ height: `${h}%`, animationDelay: `${i * 80}ms` }}
              />
            );
          })}
        </div>
      )}

      {/* 状态标签 */}
      <span className={`text-2xs px-2 py-0.5 rounded-full font-medium ${st.bg} ${st.text}`}>
        {statusLabel || (isEmpty ? '无数据' : '正常')}
      </span>
    </div>
  );
}
