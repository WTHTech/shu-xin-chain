// ============================================================
// 🍠 薯信链 - TypeScript 类型定义
// ============================================================

/** 传感器实时数据（对应后端 POST /upload 和 GET /data/:batch_id） */
export interface SensorData {
  air_temperature: number;    // 空气温度 (°C)
  air_humidity: number;       // 空气湿度 (%)
  soil_moisture: number;      // 土壤湿度 (%)
  soil_temperature: number;   // 土壤温度 (°C)
  light_intensity: number;    // 光照强度 (lux)
  update_time: string;        // 数据更新时间 (ISO 字符串)
}

/** 传感器状态提示 */
export type SensorStatus = 'normal' | 'high' | 'low' | 'nodata';

/** 地块信息 */
export interface LandInfo {
  plot_id: string;            // 地块编号（如 PLOT-A-001）
  location: string;           // 地块位置
  area: string;               // 面积（如 "2.5 亩"）
  manager: string;            // 负责人
  planting_date: string;      // 种植日期
  soil_type: string;          // 土壤类型
  altitude?: string;          // 海拔
  coordinates?: string;       // 经纬度
}

/** 批次/产品信息 */
export interface BatchInfo {
  batch_id: string;           // 批次编号（如 BATCH-001）
  crop_name: string;          // 作物名称
  variety: string;            // 品种
  location: string;           // 产地位置（简短）
  description: string;        // 产品描述
  image_url?: string;         // 产品图片 URL
  land_info: LandInfo;        // 关联地块信息
  latest_data: SensorData | null; // 最新传感器数据（无数据时为 null）
}

/** 溯源记录 */
export interface TraceRecord {
  id: string;                 // 记录 ID
  time: string;               // 时间 (ISO 字符串)
  title: string;              // 标题
  description: string;        // 详细描述
  type: TraceRecordType;      // 记录类型
}

/** 溯源记录类型 */
export type TraceRecordType =
  | 'planting'      // 种植
  | 'fertilizing'   // 施肥
  | 'watering'      // 灌溉
  | 'pesticide'     // 防虫
  | 'collection'    // 采集/采样
  | 'inspection'    // 检测
  | 'packaging'     // 包装
  | 'harvest';      // 采收

/** 后端 GET /data/:batch_id 原始响应 */
export interface ApiSensorResponse {
  batch_id: string;
  crop_name: string;
  location: string;
  description: string;
  latest_data: {
    air_temperature: number;
    air_humidity: number;
    soil_moisture: number;
    soil_temperature: number;
    light_intensity: number;
    update_time: string;
  } | null;
}

/** API 错误响应 */
export interface ApiError {
  status: string;
  message: string;
}

/** 数据加载状态 */
export type DataState<T> =
  | { status: 'loading' }
  | { status: 'error'; message: string }
  | { status: 'success'; data: T };
