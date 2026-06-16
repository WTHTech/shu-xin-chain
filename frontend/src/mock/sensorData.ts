// ============================================================
// 🍠 薯信链 - Mock 传感器历史数据（用于趋势图，可选）
// TODO: 后续由 GET /data/:batch_id/history 真实接口替换
// ============================================================

import type { SensorData } from '../types';

/**
 * 为指定批次生成最近 7 天的模拟传感器数据（每 4 小时一条）
 */
export function getMockSensorHistory(batchId: string): SensorData[] {
  const now = new Date();
  const data: SensorData[] = [];
  const baseValues: Record<string, { airTemp: number; airHum: number; soilMois: number; soilTemp: number; light: number }> = {
    'BATCH-001': { airTemp: 28, airHum: 70, soilMois: 44, soilTemp: 24, light: 1200 },
    'BATCH-002': { airTemp: 30, airHum: 65, soilMois: 38, soilTemp: 26, light: 1700 },
    'BATCH-003': { airTemp: 27, airHum: 72, soilMois: 42, soilTemp: 25, light: 900 },
    'BATCH-004': { airTemp: 26, airHum: 68, soilMois: 40, soilTemp: 23, light: 1100 },
  };

  const base = baseValues[batchId] ?? baseValues['BATCH-001'];

  for (let i = 168; i >= 0; i -= 4) {
    const t = new Date(now.getTime() - i * 3600 * 1000);
    // 添加 ±5% 的随机波动
    const jitter = () => 0.9 + Math.random() * 0.2;
    data.push({
      air_temperature: Math.round(base.airTemp * jitter() * 10) / 10,
      air_humidity: Math.round(base.airHum * jitter() * 10) / 10,
      soil_moisture: Math.round(base.soilMois * jitter() * 10) / 10,
      soil_temperature: Math.round(base.soilTemp * jitter() * 10) / 10,
      light_intensity: Math.round(base.light * jitter()),
      update_time: t.toISOString(),
    });
  }
  return data;
}
