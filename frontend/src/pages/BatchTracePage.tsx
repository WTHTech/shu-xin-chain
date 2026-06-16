// ============================================================
// 🍠 薯信链 - 批次溯源展示页（/trace/:batchId）
// 390px 手机首屏：品牌区 + 产品信息 + 传感器数据前 2 行 + 更新时间
// ============================================================

import { QRCodeSVG } from 'qrcode.react';
import { useBatchIdFromRoute } from '../hooks/useQRCode';
import { useBatchDetail } from '../hooks/useBatchData';
import { getBatchTraceUrl } from '../api/qrcode';
import { MOCK_MODE } from '../config';
import { getRelativeTime } from '../utils/format';

import BrandHeader from '../components/BrandHeader';
import BatchInfoCard from '../components/BatchInfoCard';
import SensorDataCards from '../components/SensorDataCards';
import UpdateTimeBar from '../components/UpdateTimeBar';
import TraceTimeline from '../components/TraceTimeline';
import ImageGallery from '../components/ImageGallery';
import PageFooter from '../components/PageFooter';
import LoadingState from '../components/LoadingState';
import ErrorState from '../components/ErrorState';

export default function BatchTracePage() {
  const batchId = useBatchIdFromRoute();
  const { batch, traceRecords, loading, error, refetch } = useBatchDetail(batchId);

  // ---- 加载中 ----
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <BrandHeader status="demo" />
        <div className="flex-1 flex items-center justify-center">
          <LoadingState message="加载批次数据中..." />
        </div>
        <PageFooter />
      </div>
    );
  }

  // ---- 错误 ----
  if (error || !batch) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <BrandHeader status="demo" />
        <div className="flex-1 flex items-center justify-center px-4">
          <ErrorState message={error || '批次不存在'} onRetry={refetch} />
        </div>
        <PageFooter />
      </div>
    );
  }

  // ---- 计算状态 ----
  const hasData = batch.latest_data !== null;
  const relTime = hasData ? getRelativeTime(batch.latest_data!.update_time) : '';
  const isStale = hasData && (relTime.includes('小时前') || relTime.includes('天前'));

  let brandStatus: 'updated' | 'stale' | 'demo' = 'demo';
  if (MOCK_MODE) brandStatus = 'demo';
  else if (hasData && !isStale) brandStatus = 'updated';
  else if (hasData && isStale) brandStatus = 'stale';

  // ---- 渲染 ----
  return (
    <div className="min-h-screen bg-[#f8faf9]">
      <div className="max-w-[430px] mx-auto bg-white min-h-screen shadow-lg overflow-x-hidden">
        {/* 1. 品牌区 */}
        <BrandHeader status={brandStatus} />

        <div className="px-4 py-3 space-y-2.5 pb-8">
          {/* 2. 产品信息 */}
          <BatchInfoCard batch={batch} />

          {/* 3. 环境数据（首屏关键内容） */}
          <SensorDataCards data={batch.latest_data} />

          {/* 4. 更新时间 */}
          {hasData ? (
            <UpdateTimeBar updateTime={batch.latest_data!.update_time} />
          ) : (
            <div className="card p-4 ring-1 ring-amber-200 bg-amber-50/50">
              <div className="flex items-center gap-2">
                <span className="text-base">📡</span>
                <div>
                  <p className="text-xs font-semibold text-amber-800">暂无传感器数据</p>
                  <p className="text-2xs text-amber-600 mt-0.5">设备尚未上传数据，请稍后查看</p>
                </div>
              </div>
            </div>
          )}

          {/* 5. 溯源时间线 */}
          <TraceTimeline records={traceRecords} />

          {/* 6. 图片/资料 */}
          <ImageGallery />

          {/* 7. 二维码分享（缩小版） */}
          <div className="card p-3 flex items-center gap-4">
            <div className="bg-gray-50 rounded-lg p-1.5 shrink-0">
              <QRCodeSVG value={getBatchTraceUrl(batch.batch_id)} size={80} level="M" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-gray-700">📷 扫码查看</p>
              <p className="text-2xs text-gray-400 mt-0.5 leading-relaxed">
                使用手机相机扫码，即可在移动端查看本批次溯源详情
              </p>
              <p className="text-2xs text-gray-400 font-mono mt-1">{batch.batch_id}</p>
            </div>
          </div>
        </div>

        {/* 8. 底部说明 */}
        <PageFooter />
      </div>
    </div>
  );
}
