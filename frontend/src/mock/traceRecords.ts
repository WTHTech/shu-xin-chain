// ============================================================
// 🍠 薯信链 - Mock 溯源记录
// TODO: 后续由 GET /trace/:batch_id 真实接口替换
// ============================================================

import type { TraceRecord } from '../types';

const traceDataMap: Record<string, TraceRecord[]> = {
  'BATCH-001': [
    {
      id: 'TR001',
      time: '2026-03-15 09:00:00',
      title: '种苗入田',
      description: '选用紫薯一号优质脱毒种苗，按照 30cm × 80cm 株行距定植，每亩约 2800 株。种苗由阳江农科所提供，检疫合格。',
      type: 'planting',
    },
    {
      id: 'TR002',
      time: '2026-04-01 10:00:00',
      title: '第一次施肥',
      description: '施用有机肥 500kg/亩 + 复合微生物菌肥 20kg/亩，深翻入土 20cm。全程记录施肥品种与用量。',
      type: 'fertilizing',
    },
    {
      id: 'TR003',
      time: '2026-04-15 08:00:00',
      title: '滴灌系统部署',
      description: '铺设滴灌管道，安装土壤湿度传感器（设备编号 DEV-SM-001），实现自动化定时灌溉。',
      type: 'watering',
    },
    {
      id: 'TR004',
      time: '2026-05-10 15:30:00',
      title: '生物防虫',
      description: '释放赤眼蜂防治红薯天蛾幼虫，悬挂黄色粘虫板 30 张/亩。采用生物防治，零化学农药。',
      type: 'pesticide',
    },
    {
      id: 'TR005',
      time: '2026-05-20 08:00:00',
      title: '叶片采样送检',
      description: '采集叶片样本 30 份，送实验室检测营养成分与重金属残留。样本编号 SC-001~030。',
      type: 'collection',
    },
    {
      id: 'TR006',
      time: '2026-06-01 09:00:00',
      title: '第三方品质检测',
      description: '检测结果：糖度 18.5%，花青素 12.3mg/100g，农残未检出，达到绿色食品标准。',
      type: 'inspection',
    },
    {
      id: 'TR007',
      time: '2026-06-14 14:00:00',
      title: '采收包装',
      description: '人工采收，按大小分级（大薯 ≥300g、中薯 150-300g、小薯 <150g）。使用环保牛皮纸袋 + 溯源二维码贴纸包装。',
      type: 'packaging',
    },
  ],
  'BATCH-002': [
    {
      id: 'TR201',
      time: '2026-02-20 08:30:00',
      title: '种苗入田',
      description: '彩薯二号脱毒种苗定植，株行距 35cm × 90cm，底肥使用腐熟牛粪 800kg/亩。',
      type: 'planting',
    },
    {
      id: 'TR202',
      time: '2026-03-20 11:00:00',
      title: '追肥',
      description: '追施硫酸钾复合肥 25kg/亩，配合滴灌系统水肥一体化施用。',
      type: 'fertilizing',
    },
    {
      id: 'TR203',
      time: '2026-04-15 07:00:00',
      title: '土壤采样',
      description: '采集 0-20cm 耕层土样 10 份，检测有机质含量与 pH 值，为精准施肥提供依据。',
      type: 'collection',
    },
    {
      id: 'TR204',
      time: '2026-05-05 16:00:00',
      title: '定向灌溉',
      description: '根据土壤湿度传感器数据自动触发灌溉。本阶段共灌溉 8 次，累计用水量 120mm。',
      type: 'watering',
    },
    {
      id: 'TR205',
      time: '2026-06-10 10:30:00',
      title: '采收前检测',
      description: '抽样 50 株：平均单株结薯 4.2 个，商品薯率 92%，糖度 16.8%，符合上市标准。',
      type: 'inspection',
    },
    {
      id: 'TR206',
      time: '2026-06-13 09:00:00',
      title: '分级包装',
      description: '机械清洗 + 人工分级，真空包装后贴溯源二维码。即日发往合作超市。',
      type: 'packaging',
    },
  ],
  'BATCH-003': [
    {
      id: 'TR301',
      time: '2026-03-01 07:30:00',
      title: '种苗定植',
      description: '紫玉三号种苗，每亩 3000 株。添加生物炭改良土壤结构。',
      type: 'planting',
    },
    {
      id: 'TR302',
      time: '2026-04-10 14:00:00',
      title: '中期追肥',
      description: '追施海藻有机肥，促进薯块膨大。叶面喷施微量元素肥料。',
      type: 'fertilizing',
    },
    {
      id: 'TR303',
      time: '2026-05-05 09:00:00',
      title: '灌溉 + 采样',
      description: '滴灌系统灌溉 15mm，同步采集叶片样本 20 份送实验室检测花青素含量。',
      type: 'collection',
    },
    {
      id: 'TR304',
      time: '2026-05-20 08:00:00',
      title: '病害巡查',
      description: '田间巡检未发现薯瘟病、黑斑病等常见病害。预防性喷洒枯草芽孢杆菌生物制剂。',
      type: 'pesticide',
    },
    {
      id: 'TR305',
      time: '2026-06-08 10:00:00',
      title: '品质检测',
      description: '花青素 15.7mg/100g，糖度 19.2%，重金属与农残均未检出，达有机食品标准。',
      type: 'inspection',
    },
  ],
  'BATCH-004': [
    {
      id: 'TR401',
      time: '2026-04-10 10:00:00',
      title: '试验种植',
      description: '杂交 F3 代种苗定植，设 4 个处理组各 3 次重复。本批次为对比试验专用，传感器设备安装中。',
      type: 'planting',
    },
    {
      id: 'TR402',
      time: '2026-05-01 09:00:00',
      title: '首次数据采集',
      description: '人工测量各处理组株高、叶片数、分枝数等生长指标。数据已录入试验记录本。',
      type: 'collection',
    },
  ],
};

/** 根据批次 ID 获取溯源记录 */
export function getMockTraceRecords(batchId: string): TraceRecord[] {
  return traceDataMap[batchId] ?? [];
}
