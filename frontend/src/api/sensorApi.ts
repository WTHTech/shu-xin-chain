// ============================================================
// 🍠 薯信链 - 传感器数据接口
// ============================================================
// 接口清单：
//   fetchLatestSensorData() → GET /data/:batch_id         ✅ 后端已实现
//   fetchSensorHistory()    → GET /data/:batch_id/history ❌ 后端未实现（mock fallback）
// ============================================================

import client from './client';
import { MOCK_MODE } from '../config';
import type { SensorData } from '../types';
import { adaptSensorData } from './adapters';
import { getMockSensorHistory } from '../mock/sensorData';
import { getMockBatchById } from '../mock/batches';

/**
 * 获取最新传感器数据（轻量版，仅返回 sensor 部分）
 *
 * 后端接口: GET /data/:batch_id  ✅ 已实现
 * 对应文件: main.py 第 36 行（与 fetchBatchById 共用同一接口，只取 latest_data 部分）
 *
 * 适用场景：定时轮询更新传感器读数，无需完整批次信息
 *
 * Mock fallback: 有
 */
export async function fetchLatestSensorData(
  batchId: string
): Promise<SensorData | null> {
  // Mock 模式
  if (MOCK_MODE) {
    console.log(`[Mock] fetchLatestSensorData("${batchId}") — 返回 mock`);
    const batch = getMockBatchById(batchId);
    return batch?.latest_data ?? null;
  }

  // 真实请求 + mock fallback
  try {
    const { data } = await client.get<{ latest_data: SensorData | null }>(
      `/data/${batchId}`
    );
    return adaptSensorData(data.latest_data);
  } catch (_error) {
    console.warn(
      `[API] GET /data/${batchId} 传感器数据失败 → fallback 到 mock`
    );
    const batch = getMockBatchById(batchId);
    return batch?.latest_data ?? null;
  }
}

/**
 * 获取传感器历史数据（用于趋势图表）
 *
 * 后端接口: GET /data/:batch_id/history  ❌ 尚未实现
 * TODO: 后端新增此接口，返回 { history: SensorData[] }
 *
 * Mock fallback: 生成最近 7 天模拟数据（每 4 小时一条）
 */
export async function fetchSensorHistory(
  batchId: string
): Promise<SensorData[]> {
  // Mock 模式
  if (MOCK_MODE) {
    console.log(`[Mock] fetchSensorHistory("${batchId}") — 返回 mock`);
    return getMockSensorHistory(batchId);
  }

  // 尝试真实请求
  try {
    const { data } = await client.get<{ history: SensorData[] }>(
      `/data/${batchId}/history`
    );
    if (data.history && Array.isArray(data.history)) {
      return data.history.map((item) => adaptSensorData(item)!).filter(Boolean);
    }
    return [];
  } catch (_error) {
    console.warn(
      '[API] GET /data/:batch_id/history 尚未实现 → fallback 到 mock'
    );
    return getMockSensorHistory(batchId);
  }
}
