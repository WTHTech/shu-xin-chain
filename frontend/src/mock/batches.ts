// ============================================================
// 🍠 薯信链 - Mock 批次数据
// TODO: 后端建 batch_info 表后替换为真实接口
// ============================================================

import type { BatchInfo } from '../types';

const mockBatches: BatchInfo[] = [
  {
    batch_id: 'BATCH-001',
    crop_name: '阳江红薯',
    variety: '紫薯一号',
    location: '校内试验田',
    description:
      '阳江红薯产自广东阳江，气候温暖湿润、沙质土壤透气性好，种出的红薯皮薄肉厚、口感粉糯香甜。本批次为校内试验田首批试种，全程使用有机肥料，人工除草，无农药残留。',
    land_info: {
      plot_id: 'PLOT-A-001',
      location: '广东省阳江市校内试验田 A-1 区',
      area: '2.5 亩',
      manager: '张队长',
      planting_date: '2026-03-15',
      soil_type: '沙壤土',
      altitude: '12m',
      coordinates: '21.8578°N, 111.9822°E',
    },
    latest_data: {
      air_temperature: 28.6,
      air_humidity: 72.0,
      soil_moisture: 45.2,
      soil_temperature: 24.3,
      light_intensity: 1350,
      update_time: '2026-06-16 14:30:00',
    },
  },
  {
    batch_id: 'BATCH-002',
    crop_name: '五彩薯',
    variety: '彩薯二号（黄心）',
    location: '阳江五彩薯基地 A区',
    description:
      '五彩薯是阳江特色农产品，薯肉颜色丰富，富含花青素和膳食纤维。本批次种植于阳江五彩薯基地 A 区，采用滴灌技术，水肥一体化管理，品质优良。',
    land_info: {
      plot_id: 'PLOT-A-003',
      location: '广东省阳江市江城区五彩薯基地 A区-3号',
      area: '5.0 亩',
      manager: '李技术员',
      planting_date: '2026-02-20',
      soil_type: '红壤土',
      altitude: '25m',
      coordinates: '21.8632°N, 111.9756°E',
    },
    latest_data: {
      air_temperature: 30.1,
      air_humidity: 65.5,
      soil_moisture: 38.7,
      soil_temperature: 26.8,
      light_intensity: 1820,
      update_time: '2026-06-16 14:28:00',
    },
  },
  {
    batch_id: 'BATCH-003',
    crop_name: '紫薯甜心',
    variety: '紫玉三号',
    location: '阳江五彩薯基地 B区',
    description:
      '紫薯甜心富含花青素，是天然的健康食品。本批次采用有机种植标准，通过区块链记录全流程数据，实现从田间到餐桌的透明溯源。',
    land_info: {
      plot_id: 'PLOT-B-007',
      location: '广东省阳江市江城区五彩薯基地 B区-7号',
      area: '3.2 亩',
      manager: '王队长',
      planting_date: '2026-03-01',
      soil_type: '沙壤土',
      altitude: '18m',
      coordinates: '21.8701°N, 111.9689°E',
    },
    latest_data: {
      air_temperature: 27.9,
      air_humidity: 70.2,
      soil_moisture: 42.1,
      soil_temperature: 25.0,
      light_intensity: 980,
      update_time: '2026-06-16 14:25:00',
    },
  },
  {
    batch_id: 'BATCH-004',
    crop_name: '新品种试验薯',
    variety: '待命名（杂交 F3）',
    location: '试验田 C 区',
    description:
      '本批次为阳江农科所与校方合作培育的新品种杂交红薯，正在进行田间对比试验。传感器数据即将上线，敬请期待。',
    land_info: {
      plot_id: 'PLOT-C-001',
      location: '校内试验田 C 区（试验区）',
      area: '0.8 亩',
      manager: '赵博士',
      planting_date: '2026-04-10',
      soil_type: '混合基质',
      altitude: '12m',
      coordinates: '21.8580°N, 111.9810°E',
    },
    latest_data: null, // 无传感器数据 — 测试空状态
  },
];

/** 获取所有批次列表 */
export function getMockBatchList(): BatchInfo[] {
  return mockBatches;
}

/** 根据批次 ID 获取单个批次 */
export function getMockBatchById(batchId: string): BatchInfo | undefined {
  return mockBatches.find((b) => b.batch_id === batchId);
}
