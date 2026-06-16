// ============================================================
// 🍠 薯信链 - QR 码参数解析 Hook
// ============================================================

import { useMemo } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';

/**
 * 从路由中解析批次 ID
 *
 * 支持：
 *   - /trace/:batchId   → useParams
 *   - /trace?batch_id=xxx → useSearchParams
 *   - 同时存在时优先使用路径参数
 */
export function useBatchIdFromRoute(): string | null {
  const { batchId: paramBatchId } = useParams<{ batchId: string }>();
  const [searchParams] = useSearchParams();

  return useMemo(() => {
    if (paramBatchId) return paramBatchId;
    return searchParams.get('batch_id') || searchParams.get('batchId') || searchParams.get('id') || null;
  }, [paramBatchId, searchParams]);
}
