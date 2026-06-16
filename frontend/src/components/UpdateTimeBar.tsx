// ============================================================
// 🍠 薯信链 - 数据更新时间条
// 醒目展示最后更新时间，过期时给出提示
// ============================================================

import { formatDateTime, getRelativeTime } from '../utils/format';

interface UpdateTimeBarProps {
  updateTime: string;
}

export default function UpdateTimeBar({ updateTime }: UpdateTimeBarProps) {
  const relative = getRelativeTime(updateTime);
  const absolute = formatDateTime(updateTime);
  const isFresh = relative.includes('刚刚') || (relative.includes('分钟前') && parseInt(relative) <= 30);
  const isStale = relative.includes('小时前') || relative.includes('天前');

  return (
    <div className={`card p-4 ${isStale ? 'ring-1 ring-amber-300 bg-amber-50/60' : ''}`}>
      {/* 主行 */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="text-sm">🕐</span>
          <div>
            <p className="text-xs font-semibold text-gray-700">最后更新时间</p>
            <p className="text-2xs text-gray-400 mt-0.5">
              {isFresh ? '数据新鲜，可信度高' : isStale ? '数据可能已过期' : '数据略有延迟'}
            </p>
          </div>
        </div>

        <div className="text-right">
          <p className={`text-sm font-extrabold tracking-tight ${isFresh ? 'text-emerald-700' : isStale ? 'text-amber-700' : 'text-gray-700'}`}>
            {absolute}
          </p>
          <div className="flex items-center justify-end gap-1.5 mt-0.5">
            <span className={`w-1.5 h-1.5 rounded-full ${isFresh ? 'bg-emerald-500 animate-pulse' : isStale ? 'bg-amber-500' : 'bg-blue-400'}`} />
            <span className={`text-2xs font-medium ${isFresh ? 'text-emerald-600' : isStale ? 'text-amber-600' : 'text-gray-500'}`}>
              {relative}
            </span>
          </div>
        </div>
      </div>

      {/* 过期警告 */}
      {isStale && (
        <div className="mt-3 flex items-start gap-2 bg-amber-100/80 rounded-xl px-3 py-2.5">
          <span className="text-sm shrink-0">⚠️</span>
          <div>
            <p className="text-2xs font-semibold text-amber-800">数据已超过 1 小时未更新</p>
            <p className="text-2xs text-amber-700 mt-0.5">
              传感器可能离线、网络中断或设备维护中。数据恢复后自动更新。
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
