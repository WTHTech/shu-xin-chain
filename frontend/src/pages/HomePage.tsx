// ============================================================
// 🍠 薯信链 - 首页（批次列表）
// 路由: /
// ============================================================

import { Link } from 'react-router-dom';
import type { BatchInfo } from '../types';
import { useBatchList } from '../hooks/useBatchData';
import { getRelativeTime, formatDateTime } from '../utils/format';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';

function BatchCard({ batch }: { batch: BatchInfo }) {
  const hasData = batch.latest_data !== null;
  const updateTime = hasData ? formatDateTime(batch.latest_data!.update_time) : '暂无数据';
  const relTime = hasData ? getRelativeTime(batch.latest_data!.update_time) : '';

  return (
    <Link
      to={`/trace/${batch.batch_id}`}
      className="card p-4 block active:scale-[0.98] transition-all hover:shadow-card-hover"
    >
      {/* 顶行：图标 + 名称 + 批次号 */}
      <div className="flex items-center gap-2.5">
        <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center text-lg shrink-0">
          🥔
        </div>
        <div className="min-w-0 flex-1">
          <h3 className="font-bold text-sm text-gray-900 truncate">{batch.crop_name}</h3>
          <p className="text-2xs text-gray-500 truncate">
            {batch.variety && `${batch.variety} · `}{batch.location}
          </p>
        </div>
        <span className="text-2xs font-mono text-gray-400 bg-gray-100 px-2 py-0.5 rounded shrink-0">
          {batch.batch_id}
        </span>
      </div>

      {/* 传感器摘要（仅当有数据时） */}
      {hasData && (
        <div className="mt-3 pt-3 border-t border-gray-50 flex items-center justify-between">
          <div className="flex gap-3 text-2xs text-gray-500">
            <span>🌡️ {batch.latest_data!.air_temperature}°C</span>
            <span>💧 {batch.latest_data!.air_humidity}%</span>
            <span>☀️ {batch.latest_data!.light_intensity}lux</span>
          </div>
          <span className="text-2xs text-emerald-600 font-medium">{relTime}</span>
        </div>
      )}

      {!hasData && (
        <div className="mt-3 pt-3 border-t border-gray-50">
          <span className="text-2xs text-amber-600">⚠️ 暂无传感器数据</span>
        </div>
      )}
    </Link>
  );
}

export default function HomePage() {
  const { batches, loading, error, refetch } = useBatchList();

  return (
    <div className="min-h-screen bg-[#f8faf9]">
      {/* 顶部 */}
      <header className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-[430px] mx-auto flex items-center px-4 py-3">
          <span className="text-2xl mr-2">🍠</span>
          <div>
            <h1 className="text-base font-extrabold text-gray-900">薯信链</h1>
            <p className="text-2xs text-gray-500">数字助农 · 可信溯源</p>
          </div>
        </div>
      </header>

      <main className="max-w-[430px] mx-auto px-4 py-4 space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-sm font-bold text-gray-800">
              已接入批次 ({loading ? '...' : batches.length})
            </h2>
            <p className="text-2xs text-gray-500 mt-0.5">选择批次查看溯源详情与实时环境数据</p>
          </div>
          {error && (
            <button onClick={refetch} className="text-2xs text-primary-600 font-medium">🔄 重试</button>
          )}
        </div>

        {loading && <LoadingState message="加载批次列表中..." />}
        {error && <ErrorState message={error} onRetry={refetch} />}

        {!loading && !error && (
          <>
            {batches.map((b) => <BatchCard key={b.batch_id} batch={b} />)}
            {batches.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <span className="text-4xl block mb-3">📦</span>
                <p className="text-sm">暂无批次数据</p>
              </div>
            )}
          </>
        )}

        <div className="text-center pt-2">
          <Link to="/admin-demo" className="text-2xs text-gray-400 underline hover:text-gray-600">
            开发测试页 →
          </Link>
        </div>
      </main>
    </div>
  );
}
