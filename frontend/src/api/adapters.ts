// ============================================================
// 🍠 薯信链 - 数据适配器（Adapter）
// 将后端 API 响应字段转换为前端类型，处理字段缺失、命名差异
// ============================================================

import type { ApiSensorResponse, BatchInfo, SensorData } from '../types';

/**
 * 适配传感器数据
 *
 * 后端字段 (snake_case)        → 前端字段 (snake_case, 一致)
 * ─────────────────────────────────────────────────
 * latest_data.air_temperature  → SensorData.air_temperature
 * latest_data.air_humidity     → SensorData.air_humidity
 * latest_data.soil_moisture    → SensorData.soil_moisture
 * latest_data.soil_temperature → SensorData.soil_temperature
 * latest_data.light_intensity  → SensorData.light_intensity
 * latest_data.update_time      → SensorData.update_time
 *
 * 字段名完全一致，做安全兜底：数值类型默认 0
 */
export function adaptSensorData(
  raw: ApiSensorResponse['latest_data']
): SensorData | null {
  if (!raw) return null;

  return {
    air_temperature: ensureNumber(raw.air_temperature, 0),
    air_humidity: ensureNumber(raw.air_humidity, 0),
    soil_moisture: ensureNumber(raw.soil_moisture, 0),
    soil_temperature: ensureNumber(raw.soil_temperature, 0),
    light_intensity: ensureNumber(raw.light_intensity, 0),
    update_time: raw.update_time || '',
  };
}

/**
 * 适配批次详情
 *
 * 后端 GET /data/:batch_id 返回：
 *   { batch_id, crop_name, location, description, latest_data }
 *
 * 转为前端 BatchInfo：
 *   - 直接映射: batch_id, crop_name, location, description, latest_data
 *   - 暂缺字段（填默认值，标注 TODO）:
 *       variety, plot_id, area, manager, planting_date, soil_type
 *
 * TODO: 后端建 batch_info 表后，这些字段由 batch_info 表 JOIN 返回
 */
export function adaptBatchInfo(raw: ApiSensorResponse): BatchInfo {
  return {
    batch_id: raw.batch_id || '',
    crop_name: raw.crop_name || '未知作物',
    // TODO: 后端 batch_info 表补充 variety 字段
    variety: '',
    location: raw.location || '',
    description: raw.description || '',
    land_info: {
      // TODO: 后端 batch_info 表补充 plot_id 字段
      plot_id: '',
      location: raw.location || '',
      // TODO: 后端 batch_info 表补充 area 字段
      area: '',
      // TODO: 后端 batch_info 表补充 manager 字段
      manager: '',
      // TODO: 后端 batch_info 表补充 planting_date 字段
      planting_date: '',
      // TODO: 后端 batch_info 表补充 soil_type 字段
      soil_type: '',
    },
    latest_data: adaptSensorData(raw.latest_data),
  };
}

/**
 * 适配批次列表
 *
 * 后端 GET /batches（待实现）预期返回：
 *   { batches: ApiSensorResponse[] }
 *
 * TODO: 后端实现 GET /batches 接口后，根据实际返回结构调整
 */
export function adaptBatchList(rawList: ApiSensorResponse[]): BatchInfo[] {
  return rawList.map(adaptBatchInfo);
}

// ---- 工具函数 ----

/** 确保值为数字，非数字时返回默认值 */
function ensureNumber(value: unknown, fallback: number): number {
  if (typeof value === 'number' && !isNaN(value)) return value;
  if (typeof value === 'string') {
    const parsed = parseFloat(value);
    if (!isNaN(parsed)) return parsed;
  }
  return fallback;
}
