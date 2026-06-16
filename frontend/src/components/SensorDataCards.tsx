// ============================================================
// 🍠 薯信链 - 环境数据卡片网格
// 移动端 2 列 → 桌面端 5 列，每个卡片含趋势条 + 状态
// ============================================================

import type { SensorData, SensorStatus } from '../types';
import SensorCard from './SensorCard';

interface SensorDataCardsProps {
  data: SensorData | null;
}

type SensorNumericKey = 'air_temperature' | 'air_humidity' | 'soil_moisture' | 'soil_temperature' | 'light_intensity';

interface SensorConfig {
  key: SensorNumericKey;
  label: string;
  icon: string;
  unit: string;
  color: string;
  min: number;
  max: number;
  lowLabel: string;
  highLabel: string;
}

const CONFIG: SensorConfig[] = [
  { key: 'air_temperature',  label: '空气温度', icon: '🌡️', unit: '°C',  color: 'text-red-500',    min: 15, max: 35, lowLabel: '偏低', highLabel: '偏高' },
  { key: 'air_humidity',     label: '空气湿度', icon: '💧', unit: '%',   color: 'text-blue-500',   min: 40, max: 80, lowLabel: '偏干', highLabel: '偏潮' },
  { key: 'soil_temperature', label: '土壤温度', icon: '🌱', unit: '°C',  color: 'text-orange-500', min: 15, max: 30, lowLabel: '偏低', highLabel: '偏高' },
  { key: 'soil_moisture',    label: '土壤湿度', icon: '💦', unit: '%',   color: 'text-cyan-500',   min: 30, max: 70, lowLabel: '偏干', highLabel: '偏湿' },
  { key: 'light_intensity',  label: '光照强度', icon: '☀️', unit: 'lux', color: 'text-amber-500',  min: 500,max: 2000,lowLabel:'偏弱', highLabel:'偏强' },
];

function calcStatus(value: number, min: number, max: number): { status: SensorStatus; label: string } {
  if (value < min) return { status: 'low', label: '' };
  if (value > max) return { status: 'high', label: '' };
  return { status: 'normal', label: '正常' };
}

export default function SensorDataCards({ data }: SensorDataCardsProps) {
  return (
    <div className="card p-4">
      {/* 节标题 */}
      <div className="flex items-center gap-2 mb-3">
        <span className="text-base">🌡️</span>
        <h3 className="text-sm font-bold text-gray-800">环境数据</h3>
        {data && (
          <span className="text-2xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-medium ml-auto">
            ● 实时监测中
          </span>
        )}
      </div>

      {/* 传感器网格 */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
        {CONFIG.map((cfg) => {
          if (data) {
            const raw = data[cfg.key];
            const { status, label } = calcStatus(raw, cfg.min, cfg.max);
            return (
              <SensorCard
                key={cfg.key}
                label={cfg.label}
                value={raw}
                unit={cfg.unit}
                icon={cfg.icon}
                color={cfg.color}
                status={status}
                statusLabel={status === 'low' ? cfg.lowLabel : status === 'high' ? cfg.highLabel : label}
              />
            );
          }
          // 无数据
          return (
            <SensorCard
              key={cfg.key}
              label={cfg.label}
              value={0}
              unit={cfg.unit}
              icon={cfg.icon}
              color={cfg.color}
              status="nodata"
            />
          );
        })}
      </div>

      {/* 无数据提示 */}
      {!data && (
        <div className="flex items-center gap-2 mt-3 bg-gray-50 rounded-xl px-3 py-2.5">
          <span className="text-sm">📡</span>
          <p className="text-2xs text-gray-500">暂无传感器数据，等待设备上传...</p>
        </div>
      )}
    </div>
  );
}
