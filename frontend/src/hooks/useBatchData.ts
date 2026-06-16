// ============================================================
// 🍠 薯信链 - 批次数据获取 Hook
// ============================================================

import { useState, useEffect, useCallback } from 'react';
import type { BatchInfo, TraceRecord } from '../types';
import { fetchBatchById, fetchBatchList } from '../api/batchApi';
import { getMockTraceRecords } from '../mock/traceRecords';

interface BatchDataResult {
  batch: BatchInfo | null;
  traceRecords: TraceRecord[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * 获取单个批次的完整数据（批次信息 + 溯源记录）
 */
export function useBatchDetail(batchId: string | null): BatchDataResult {
  const [batch, setBatch] = useState<BatchInfo | null>(null);
  const [traceRecords, setTraceRecords] = useState<TraceRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!batchId) {
      setLoading(false);
      setError('缺少批次编号');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const data = await fetchBatchById(batchId);
      if (data) {
        setBatch(data);
      } else {
        setError(`批次 ${batchId} 不存在`);
      }
      // TODO: 后续替换为真实溯源接口
      const traces = getMockTraceRecords(batchId);
      setTraceRecords(traces);
    } catch (e) {
      setError('数据加载失败，请检查网络后重试');
    } finally {
      setLoading(false);
    }
  }, [batchId]);

  useEffect(() => {
    load();
  }, [load]);

  return { batch, traceRecords, loading, error, refetch: load };
}

interface BatchListResult {
  batches: BatchInfo[];
  loading: boolean;
  error: string | null;
  refetch: () => void;
}

/**
 * 获取所有批次列表
 */
export function useBatchList(): BatchListResult {
  const [batches, setBatches] = useState<BatchInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchBatchList();
      setBatches(data);
    } catch (e) {
      setError('批次列表加载失败');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  return { batches, loading, error, refetch: load };
}
