// ============================================================
// 🍠 薯信链 - 二维码工具（纯前端，无后端依赖）
// ============================================================

/**
 * 生成批次溯源页面的完整 URL（用于生成二维码）
 *
 * 二维码被扫描后，用户将跳转到该批次的溯源详情页
 *
 * @param batchId 批次编号，如 BATCH-001
 * @returns 完整的溯源页面 URL
 */
export function getBatchTraceUrl(batchId: string): string {
  // 生产环境需替换为实际域名
  const base = window.location.origin;
  return `${base}/trace/${batchId}`;
}

/**
 * 从 URL 中解析批次 ID
 * 支持两种格式：
 *   - 路径参数: /trace/BATCH-001
 *   - 查询参数: /trace?batch_id=BATCH-001  （二维码扫描常用）
 *
 * @returns 解析出的批次 ID，失败返回 null
 */
export function parseBatchIdFromUrl(): string | null {
  const pathParts = window.location.pathname.split('/');
  const traceIndex = pathParts.indexOf('trace');

  if (traceIndex !== -1 && pathParts[traceIndex + 1]) {
    return pathParts[traceIndex + 1];
  }

  const params = new URLSearchParams(window.location.search);
  const batchId = params.get('batch_id') || params.get('batchId') || params.get('id');
  if (batchId) return batchId;

  return null;
}
