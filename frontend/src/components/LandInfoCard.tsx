// ============================================================
// 🍠 薯信链 - 地块信息卡片
// ============================================================

import type { LandInfo } from '../types';

interface LandInfoCardProps {
  landInfo: LandInfo;
}

/** 地块信息条目 */
function LandInfoItem({ label, value, todo }: { label: string; value: string; todo?: boolean }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-50 last:border-b-0">
      <span className="text-sm text-gray-500">{label}</span>
      <span className={`text-sm font-medium ${todo ? 'text-amber-600' : 'text-gray-800'}`}>
        {value || (todo ? 'TODO' : '--')}
        {todo && !value && (
          <span className="ml-1 text-xs bg-amber-100 text-amber-700 px-1 py-0.5 rounded">待录入</span>
        )}
      </span>
    </div>
  );
}

export default function LandInfoCard({ landInfo }: LandInfoCardProps) {
  return (
    <div className="card-shadow p-4">
      <h3 className="text-base font-bold text-gray-900 mb-3 flex items-center gap-2">
        <span>🌍</span> 地块信息
      </h3>
      <div className="space-y-0">
        <LandInfoItem label="📍 位置" value={landInfo.location} todo={!landInfo.location} />
        <LandInfoItem label="📐 面积" value={landInfo.area} todo={!landInfo.area} />
        <LandInfoItem label="👤 负责人" value={landInfo.manager} todo={!landInfo.manager} />
        <LandInfoItem label="📅 种植日期" value={landInfo.planting_date} todo={!landInfo.planting_date} />
        <LandInfoItem label="🪨 土壤类型" value={landInfo.soil_type} todo={!landInfo.soil_type} />
        {landInfo.altitude && <LandInfoItem label="⛰️ 海拔" value={landInfo.altitude} />}
        {landInfo.coordinates && <LandInfoItem label="🗺️ 坐标" value={landInfo.coordinates} />}
      </div>
    </div>
  );
}
