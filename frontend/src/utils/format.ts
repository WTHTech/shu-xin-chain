// ============================================================
// 🍠 薯信链 - 格式化工具函数
// ============================================================

import type { SensorData } from '../types';

/**
 * 格式化日期时间为可读字符串
 * 输入可能是 "2026-06-16 10:30:00" 或 ISO 格式
 */
export function formatDateTime(dateStr: string): string {
  try {
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return dateStr; // 无法解析则原样返回
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    const hours = String(date.getHours()).padStart(2, '0');
    const minutes = String(date.getMinutes()).padStart(2, '0');
    const seconds = String(date.getSeconds()).padStart(2, '0');
    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  } catch {
    return dateStr;
  }
}

/**
 * 计算相对时间（中文）
 * 如 "刚刚"、"3分钟前"、"2小时前"、"5天前"
 */
export function getRelativeTime(dateStr: string): string {
  try {
    const now = Date.now();
    const then = new Date(dateStr).getTime();
    if (isNaN(then)) return dateStr;

    const diffMs = now - then;
    if (diffMs < 0) return '刚刚';

    const diffSec = Math.floor(diffMs / 1000);
    if (diffSec < 60) return '刚刚';

    const diffMin = Math.floor(diffSec / 60);
    if (diffMin < 60) return `${diffMin}分钟前`;

    const diffHour = Math.floor(diffMin / 60);
    if (diffHour < 24) return `${diffHour}小时前`;

    const diffDay = Math.floor(diffHour / 24);
    if (diffDay < 30) return `${diffDay}天前`;

    const diffMonth = Math.floor(diffDay / 30);
    if (diffMonth < 12) return `${diffMonth}个月前`;

    return `${Math.floor(diffMonth / 12)}年前`;
  } catch {
    return dateStr;
  }
}

/**
 * 格式化传感器数值，保留一位小数并添加单位符号
 */
export function formatSensorValue(value: number, unit: string): string {
  if (value === undefined || value === null || isNaN(value)) return '--';
  return `${value.toFixed(1)} ${unit}`;
}

/**
 * 判断传感器数据是否有效（不为空）
 */
export function hasSensorData(data: SensorData | null | undefined): boolean {
  return !!data && typeof data.air_temperature === 'number';
}
