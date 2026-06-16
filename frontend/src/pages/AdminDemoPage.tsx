// ============================================================
// 🍠 薯信链 - 开发测试页 / Demo 演示入口
// 路由: /admin-demo
// 桌面端横向布局（QR + 信息并排），手机端纵向堆叠
// ============================================================

import { useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { useBatchList } from '../hooks/useBatchData';
import { getBatchTraceUrl } from '../api/qrcode';
import { MOCK_MODE } from '../config';
import { formatDateTime, getRelativeTime } from '../utils/format';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const el = document.createElement('textarea');
      el.value = text; document.body.appendChild(el);
      el.select(); document.execCommand('copy'); document.body.removeChild(el);
    }
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  }, [text]);

  return (
    <button
      onClick={handleCopy}
      className={`text-2xs px-2.5 py-1 rounded-lg font-medium transition-all shrink-0 ${
        copied ? 'bg-emerald-100 text-emerald-700' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
      }`}
    >
      {copied ? '✅ 已复制' : '📋 复制'}
    </button>
  );
}

function StatusDot({ ok }: { ok: boolean }) {
  return <span className={`inline-block w-1.5 h-1.5 rounded-full ${ok ? 'bg-emerald-500' : 'bg-amber-500'}`} />;
}

export default function AdminDemoPage() {
  const { batches, loading, error, refetch } = useBatchList();

  return (
    <div className="min-h-screen bg-[#f8faf9]">
      {/* 顶栏 */}
      <header className="sticky top-0 z-10 bg-white/95 backdrop-blur-sm border-b border-gray-200">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-xl shrink-0">🍠</span>
            <div>
              <h1 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
                薯信链
                <span className="text-2xs font-normal text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                  开发测试页
                </span>
              </h1>
              <p className="text-2xs text-gray-500">Demo 演示入口 — 扫码或点击进入批次溯源</p>
            </div>
          </div>
          <Link to="/" className="text-2xs text-gray-400 hover:text-gray-600 shrink-0 ml-3">← 返回首页</Link>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 py-4 space-y-4">
        {/* API 状态 */}
        <div className="card p-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xs font-bold text-gray-800">📡 接口状态</h2>
            <button onClick={refetch} className="text-2xs text-emerald-600 font-medium">🔄 刷新</button>
          </div>
          <div className="grid grid-cols-4 gap-2 text-2xs">
            {[
              { label: MOCK_MODE ? 'Mock 模式' : '真实接口', ok: MOCK_MODE },
              { label: 'GET /data/:id', ok: true },
              { label: 'GET /batches', ok: false },
              { label: '历史数据', ok: false },
            ].map((s) => (
              <div key={s.label} className={`rounded-lg px-2.5 py-2 flex items-center gap-1.5 ${s.ok ? 'bg-emerald-50' : 'bg-amber-50'}`}>
                <StatusDot ok={s.ok} />
                <span className="text-gray-600 truncate">{s.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 批次列表 */}
        <h2 className="text-sm font-bold text-gray-800">📦 批次列表（{loading ? '...' : batches.length} 个）</h2>

        {loading && <LoadingState message="加载批次..." />}
        {error && <ErrorState message={error} onRetry={refetch} />}

        {!loading && !error && (
          <div className="space-y-4">
            {batches.map((batch) => {
              const traceUrl = getBatchTraceUrl(batch.batch_id);
              const ut = batch.latest_data?.update_time
                ? formatDateTime(batch.latest_data.update_time)
                : '暂无';
              const rt = batch.latest_data?.update_time
                ? getRelativeTime(batch.latest_data.update_time)
                : '';

              return (
                <div key={batch.batch_id} className="card overflow-hidden">
                  <div className="flex flex-col sm:flex-row">
                    {/* 左侧：信息 */}
                    <div className="flex-1 p-4 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-2">
                        <span className="text-lg">🥔</span>
                        <h3 className="font-bold text-sm text-gray-900 truncate">{batch.crop_name}</h3>
                        <span className="text-2xs font-mono bg-gray-100 text-gray-500 px-2 py-0.5 rounded">{batch.batch_id}</span>
                        {batch.latest_data
                          ? <span className="text-2xs bg-emerald-50 text-emerald-700 px-2 py-0.5 rounded-full">有数据</span>
                          : <span className="text-2xs bg-gray-100 text-gray-400 px-2 py-0.5 rounded-full">无数据</span>}
                      </div>
                      <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                        <div><span className="text-2xs text-gray-400">品种</span><p className="text-gray-700 font-medium truncate">{batch.variety || '—'}</p></div>
                        <div><span className="text-2xs text-gray-400">地块</span><p className="text-gray-700 font-medium font-mono text-2xs truncate">{batch.land_info.plot_id || '—'}</p></div>
                        <div className="col-span-2"><span className="text-2xs text-gray-400">基地</span><p className="text-gray-700 font-medium truncate">{batch.land_info.location}</p></div>
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        <span className="text-2xs text-gray-400">🕐 {ut}</span>
                        {rt && <span className="text-2xs text-gray-400">({rt})</span>}
                      </div>
                    </div>

                    {/* 右侧：QR + 操作 */}
                    <div className="flex sm:flex-col items-center gap-3 px-4 pb-4 sm:px-4 sm:py-4 sm:border-l border-gray-100 shrink-0">
                      <div className="bg-gray-50 rounded-lg p-1.5 shrink-0">
                        <QRCodeSVG value={traceUrl} size={90} level="M" />
                      </div>
                      <div className="min-w-0 flex flex-col gap-1.5">
                        <p className="text-2xs text-gray-400 font-mono break-all leading-tight max-w-[160px]">{traceUrl}</p>
                        <div className="flex items-center gap-1.5">
                          <CopyButton text={traceUrl} />
                          <Link to={`/trace/${batch.batch_id}`}
                            className="text-2xs px-2.5 py-1 rounded-lg font-medium bg-emerald-500 text-white hover:bg-emerald-600 transition-colors shrink-0">
                            👁 查看
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>

                  {!batch.latest_data && (
                    <div className="bg-amber-50 border-t border-amber-100 px-4 py-2">
                      <p className="text-2xs text-amber-700">⚠️ 暂无传感器数据</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

        {/* 底部说明 */}
        <div className="bg-sky-50 border border-sky-200 rounded-2xl p-4">
          <div className="flex items-start gap-2">
            <span className="text-sky-500 text-sm shrink-0">ℹ️</span>
            <div className="text-2xs text-sky-700 space-y-1">
              <p className="font-semibold text-xs">关于本页面</p>
              <p>这是 <strong>薯信链两周 Demo 开发测试页</strong>。扫描二维码可在手机上查看对应批次的溯源页。</p>
              <p className="text-sky-500">正式版将接入区块链存证与真实传感器数据。</p>
            </div>
          </div>
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
          <h3 className="text-xs font-bold text-amber-800 mb-1.5">⚠️ TODO</h3>
          <ul className="text-2xs text-amber-700 space-y-0.5 list-disc list-inside">
            <li>品种/地块面积/负责人 — 需后端 batch_info 表</li>
            <li>溯源记录 — 需后端溯源接口 GET /trace/:batch_id</li>
            <li>历史数据 GET /data/:id/history — 待后端实现</li>
            <li>部署前：.env 设 VITE_MOCK_MODE=false</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
