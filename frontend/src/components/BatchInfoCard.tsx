// ============================================================
// 🍠 薯信链 - 产品与批次信息卡片
// ============================================================

import type { BatchInfo } from '../types';
import { formatDateTime } from '../utils/format';

interface BatchInfoCardProps {
  batch: BatchInfo;
}

function Row({ label, value, mono }: { label: string; value: string; mono?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-50 last:border-0">
      <span className="text-2xs text-gray-400 uppercase tracking-wider">{label}</span>
      <span className={`text-xs font-semibold text-gray-800 text-right max-w-[60%] truncate ${mono ? 'font-mono tracking-tight' : ''}`}>
        {value || '—'}
      </span>
    </div>
  );
}

export default function BatchInfoCard({ batch }: BatchInfoCardProps) {
  const { land_info, latest_data } = batch;
  const updateTime = latest_data?.update_time
    ? formatDateTime(latest_data.update_time)
    : '暂无数据';

  return (
    <div className="card overflow-hidden">
      {/* 顶部：产品名 */}
      <div className="bg-gradient-to-r from-emerald-50 to-white px-4 py-3 flex items-center gap-2.5">
        <span className="text-xl">🥔</span>
        <div className="min-w-0 flex-1">
          <h2 className="text-sm font-extrabold text-gray-900 truncate">{batch.crop_name}</h2>
          <p className="text-2xs text-emerald-700 font-medium">{batch.variety || '品种待录入'}</p>
        </div>
      </div>

      {/* 信息列表 */}
      <div className="px-4 py-2">
        <Row label="批次编号" value={batch.batch_id} mono />
        <Row label="地块编号" value={land_info.plot_id} mono />
        <Row label="种植基地" value={land_info.location} />
        <Row label="更新时间" value={updateTime} />
      </div>
    </div>
  );
}
