// ============================================================
// 🍠 薯信链 - 批次相关接口
// ============================================================
// 接口清单：
//   fetchBatchById()     → GET /data/:batch_id     ✅ 后端已实现
//   fetchBatchList()     → GET /batches             ❌ 后端未实现（mock fallback）
// ============================================================

import client from './client';
import { MOCK_MODE } from '../config';
import type { BatchInfo, ApiSensorResponse } from '../types';
import { adaptBatchInfo, adaptBatchList } from './adapters';
import { getMockBatchList, getMockBatchById } from '../mock/batches';

/**
 * 获取批次详情（含最新传感器数据）
 *
 * 后端接口: GET /data/:batch_id  ✅ 已实现
 * 对应文件: main.py 第 36 行
 *
 * Mock fallback: 有，当 MOCK_MODE=true 或请求失败时自动启用
 */
export async function fetchBatchById(batchId: string): Promise<BatchInfo | null> {
  // Mock 模式：直接返回 mock
  if (MOCK_MODE) {
    console.log(`[Mock] fetchBatchById("${batchId}") — 返回 mock 数据`);
    return getMockBatchById(batchId) ?? null;
  }

  // 真实请求 + mock fallback
  try {
    const { data } = await client.get<ApiSensorResponse>(`/data/${batchId}`);
    return adaptBatchInfo(data);
  } catch (_error) {
    console.warn(
      `[API] GET /data/${batchId} 失败 → fallback 到 mock 数据`
    );
    return getMockBatchById(batchId) ?? null;
  }
}

/**
 * 获取所有批次列表
 *
 * 后端接口: GET /batches  ❌ 尚未实现
 * TODO: 后端新增 GET /batches 接口，返回 { batches: [...] }
 *
 * Mock fallback: 始终启用
 */
export async function fetchBatchList(): Promise<BatchInfo[]> {
  // Mock 模式：直接返回 mock
  if (MOCK_MODE) {
    console.log('[Mock] fetchBatchList() — 返回 mock 数据');
    return getMockBatchList();
  }

  // 尝试真实请求
  try {
    const { data } = await client.get<{ batches: ApiSensorResponse[] }>('/batches');
    return adaptBatchList(data.batches ?? []);
  } catch (_error) {
    console.warn(
      '[API] GET /batches 尚未实现 → fallback 到 mock 数据'
    );
    return getMockBatchList();
  }
}
