# 🍠 薯信链前端 Demo 进度说明

> **文档用途**：团队同步前端功能进度、接口对接情况、未完成事项和联调注意点  
> **最后更新**：2026-06-16  
> **技术栈**：Vite 5 + React 18 + TypeScript + Tailwind CSS 3 + React Router 6 + Axios + qrcode.react

---

## 1. 项目目标

当前前端 Demo 的目标是两周内完成可演示版本：

- **手机端扫码展示页** — 消费者/评委扫码后看到的农产品溯源页
- **展示产品/批次信息** — 产品名称、批次编号、地块编号、种植基地
- **展示地块信息** — 位置、面积、负责人、种植日期、土壤类型
- **展示传感器数据** — 空气温度、空气湿度、土壤湿度、土壤温度、光照强度（共 5 项）
- **展示数据更新时间** — 最后更新时间 + 新鲜度提示
- **支持不同批次页面** — URL 参数 `/trace/:batchId` 进入不同批次
- **提供 /admin-demo 页面** — 用于二维码生成和联调测试
- **后端接口优先、mock 数据兜底** — MOCK_MODE=false 时请求后端，失败自动 fallback

---

## 2. 当前已完成功能

| 功能 | 状态 | 说明 |
|------|------|------|
| 首页 `/` | ✅ 完成 | 批次列表卡片，点击进入详情 |
| 溯源展示页 `/trace/:batchId` | ✅ 完成 | 核心页面，品牌区 + 产品信息 + 传感器 + 更新时间 + 溯源时间线 + QR 码 |
| 测试管理页 `/admin-demo` | ✅ 完成 | 批次列表 + 二维码生成 + 复制链接 + 快速跳转 |
| 404 页面 | ✅ 完成 | 兜底路由 |
| 批次信息卡片 `BatchInfoCard` | ✅ 完成 | 产品名称、批次编号、地块编号、种植基地、更新时间 |
| 传感器数据卡片 `SensorDataCards` | ✅ 完成 | 5 项传感器指标，每项含数值、单位、趋势条、状态标签 |
| 传感器状态提示 | ✅ 完成 | 自动根据阈值判断：正常/偏高/偏低/无数据 |
| 更新时间展示 `UpdateTimeBar` | ✅ 完成 | 绝对时间 + 相对时间 + 新鲜/延迟/过期三级状态 |
| 生长/管理记录时间线 `TraceTimeline` | ✅ 完成 | 种植→施肥→灌溉→防虫→采集→检测→包装，8 种节点类型 |
| 图片/资料占位 `ImageGallery` | ✅ 完成 | 3 个占位卡片（产品图片/检测报告/实地照片），标注 TODO |
| 品牌区 `BrandHeader` | ✅ 完成 | 品牌名 + 状态标签（数据已更新/数据较旧/测试 Demo） |
| QR 码生成 | ✅ 完成 | 使用 `qrcode.react`，每批次生成对应二维码 |
| QR 码 URL 复制 | ✅ 完成 | `/admin-demo` 页面一键复制扫码链接 |
| Mock 数据 | ✅ 完成 | 4 个批次完整 mock（含传感器 + 溯源记录 + 历史趋势） |
| API 请求封装 `client.ts` | ✅ 完成 | 统一 Axios 实例 + 请求/响应拦截器 + 错误分类日志 |
| Adapter 转换层 `adapters.ts` | ✅ 完成 | 后端字段 → 前端类型，安全兜底（非数字→0） |
| Mock fallback 机制 | ✅ 完成 | 每个 API 函数：MOCK_MODE=true→mock / 请求失败→catch→mock |
| 环境变量配置 | ✅ 完成 | `.env` 控制 `VITE_API_BASE_URL` 和 `VITE_MOCK_MODE` |
| 移动端适配 | ✅ 完成 | 390px 宽度观感良好，`max-w-[430px]` + `overflow-x-hidden` |
| TypeScript 全覆盖 | ✅ 完成 | 所有 API/组件/Hook 均有完整类型标注 |
| 加载/错误/空数据兜底 | ✅ 完成 | LoadingState / ErrorState / 空状态占位 |

---

## 3. 页面说明

### 3.1 首页 `/`

- **用途**：批次列表入口，展示所有已接入批次
- **内容**：每个批次显示作物名称、品种、批次编号、传感器数据摘要（温度/湿度/光照）和相对更新时间
- **交互**：点击卡片进入 `/trace/:batchId`

### 3.2 扫码展示页 `/trace/:batchId`

- **用途**：消费者或评委扫码后看到的农产品溯源详情页（核心 Demo 页面）
- **内容**（从上到下）：
  - 🍠 品牌区 — 薯信链 + "数字助农 · 农产品数据溯源" + 数据状态标签
  - 📦 产品与批次信息 — 产品名称、批次编号、地块编号、种植基地、更新时间
  - 🌡️ 环境数据 — 5 项传感器卡片（气温/气湿/土温/土湿/光照），每项含趋势条和状态
  - 🕐 更新时间 — 绝对时间 + 相对时间 + 新鲜度状态（新鲜/延迟/过期）
  - 📋 生长/管理记录 — 溯源时间线（种植、施肥、灌溉、防虫、采集、检测、包装）
  - 🖼️ 图片/资料 — 3 个占位卡片（暂无真实图片）
  - 📷 扫码分享 — 当前批次的二维码（供他人扫码查看）
  - 底部说明 — "当前页面为薯信链最小 Demo，部分数据为校内测试数据"
- **状态覆盖**：加载中、数据为空、错误、正常展示
- **数据来源**：当前为 mock 数据，标记 `TODO`

### 3.3 测试管理页 `/admin-demo`

- **用途**：开发测试入口，用于联调和演示
- **内容**：
  - 📡 接口状态面板 — Mock 模式 / GET /data/:id / GET /batches / 历史数据 四项状态
  - 📦 批次列表 — 每个批次的完整信息 + QR 码 + 复制链接 + 查看按钮
  - ℹ️ 页面说明 — 标注这是"开发测试页"
  - ⚠️ TODO 清单 — 未完成事项列表
- **适用场景**：桌面端演示时展示所有批次和二维码，方便扫码测试

---

## 4. 后端接口对接情况

### 后端文件：`D:\五彩薯\main.py`（FastAPI + SQLite）

| 后端接口 | 方法 | 状态 | 前端函数 | 备注 |
|----------|------|------|----------|------|
| `/` | GET | ✅ 已实现 | — | 健康检查，返回 `{"message":"薯信链后端中转站正在正常运行！"}` |
| `/upload` | POST | ✅ 已实现 | — | 硬件上传接口，前端不直接调用 |
| `/data/{batch_id}` | GET | ✅ 已实现 | `fetchBatchById()` `fetchLatestSensorData()` | **核心接口**，返回批次信息 + 最新传感器数据 |
| `/batches` | GET | ❌ 未实现 | `fetchBatchList()` | **当前为 mock 数据**，需后端新增 |
| `/data/{batch_id}/history` | GET | ❌ 未实现 | `fetchSensorHistory()` | **当前为 mock 数据**，需后端新增 |
| `/trace/{batch_id}` | GET | ❌ 未实现 | — | **当前为 mock 数据**（`src/mock/traceRecords.ts`），需后端新增 |

### 接口详情

#### ✅ `GET /data/{batch_id}` — 已对接

**后端返回**（main.py 第 36 行）：
```json
{
  "batch_id": "BATCH_001",
  "crop_name": "阳江红薯（测试批次）",
  "location": "校内试验田",
  "description": "这是默认的测试批次描述...",
  "latest_data": {
    "air_temperature": 25.6,
    "air_humidity": 68.0,
    "soil_moisture": 42.0,
    "soil_temperature": 22.3,
    "light_intensity": 1200.0,
    "update_time": "2026-06-16 10:30:00"
  }
}
```

**前端处理**：通过 `adapters.ts` → `adaptBatchInfo()` 转换，传感器字段 1:1 映射，缺失字段（variety/plot_id/area 等）填默认值并标注 TODO。

#### ❌ `GET /batches` — 未实现

**当前为 mock 数据**（`src/mock/batches.ts`），返回 4 个固定批次。后端需新增此接口。

#### ❌ `GET /data/{batch_id}/history` — 未实现

**当前为 mock 数据**（`src/mock/sensorData.ts`），生成最近 7 天模拟数据（每 4 小时一条）。后端需新增此接口。

#### ❌ `GET /trace/{batch_id}` — 未实现

**当前为 mock 数据**（`src/mock/traceRecords.ts`），需后端新增溯源记录表和对应接口。

---

## 5. Mock 数据说明

### Mock 文件位置

| 文件 | 内容 |
|------|------|
| `src/mock/batches.ts` | 4 个批次的完整数据（含传感器 + 地块信息） |
| `src/mock/sensorData.ts` | 传感器历史数据生成器（最近 7 天，每 4 小时一条） |
| `src/mock/traceRecords.ts` | 溯源记录（种植、施肥、灌溉、防虫、采集、检测、包装节点） |

### Mock 批次

| 批次编号 | 产品名称 | 地块编号 | 传感器数据 | 溯源记录 |
|----------|----------|----------|------------|----------|
| BATCH-001 | 阳江红薯（紫薯一号） | PLOT-A-001 | ✅ 有数据 | 7 条（种植→施肥→灌溉→防虫→采集→检测→包装） |
| BATCH-002 | 五彩薯（彩薯二号） | PLOT-A-003 | ✅ 有数据 | 6 条（种植→施肥→采集→灌溉→检测→包装） |
| BATCH-003 | 紫薯甜心（紫玉三号） | PLOT-B-007 | ✅ 有数据 | 5 条（种植→施肥→采集→防虫→检测） |
| BATCH-004 | 新品种试验薯 | PLOT-C-001 | ❌ 无数据 | 2 条（种植→采集） |

### 哪些字段是模拟的

| 字段 | 状态 | 说明 |
|------|------|------|
| `batch_id` | ✅ 后端已有 | — |
| `crop_name` | ⚠️ 部分 mock | 后端目前硬编码为"阳江红薯（测试批次）" |
| `variety`（品种） | ❌ 纯 mock | 需后端 batch_info 表补充 |
| `location` | ⚠️ 部分 mock | 后端目前硬编码 |
| `description` | ⚠️ 部分 mock | 后端目前硬编码 |
| `land_info.plot_id` | ❌ 纯 mock | 需后端 batch_info 表补充 |
| `land_info.area` | ❌ 纯 mock | 需后端 batch_info 表补充 |
| `land_info.manager` | ❌ 纯 mock | 需后端 batch_info 表补充 |
| `land_info.planting_date` | ❌ 纯 mock | 需后端 batch_info 表补充 |
| `land_info.soil_type` | ❌ 纯 mock | 需后端 batch_info 表补充 |
| `latest_data.*`（5 项传感器） | ✅ 后端已有 | 字段名完全一致 |
| `latest_data.update_time` | ✅ 后端已有 | 由 SQLite created_at 字段提供 |
| 溯源记录 | ❌ 纯 mock | 需后端溯源表 + 接口 |
| 传感器历史数据 | ❌ 纯 mock | 需后端新增接口 |

---

## 6. 前后端字段映射

### 6.1 批次字段

| 前端字段（TypeScript） | 后端字段（main.py JSON） | 映射方式 | 状态 |
|------------------------|--------------------------|----------|------|
| `batch_id` | `batch_id` | 直接映射 | ✅ |
| `crop_name` | `crop_name` | 直接映射 | ✅ |
| `variety` | — | adapter 填默认值 `''` | ❌ 待后端补充 |
| `location` | `location` | 直接映射 | ✅ |
| `description` | `description` | 直接映射 | ✅ |
| `land_info.plot_id` | — | adapter 填默认值 `''` | ❌ 待后端补充 |
| `land_info.location` | `location` | 直接映射 | ✅ |
| `land_info.area` | — | adapter 填默认值 `''` | ❌ 待后端补充 |
| `land_info.manager` | — | adapter 填默认值 `''` | ❌ 待后端补充 |
| `land_info.planting_date` | — | adapter 填默认值 `''` | ❌ 待后端补充 |
| `land_info.soil_type` | — | adapter 填默认值 `''` | ❌ 待后端补充 |
| `latest_data` | `latest_data` | 通过 `adaptSensorData()` 转换 | ✅ |

### 6.2 传感器字段

| 前端字段 | 后端字段 | 类型 | 单位 | 映射方式 |
|----------|----------|------|------|----------|
| `air_temperature` | `air_temperature` | `number` | °C | 直接映射 |
| `air_humidity` | `air_humidity` | `number` | % | 直接映射 |
| `soil_moisture` | `soil_moisture` | `number` | % | 直接映射 |
| `soil_temperature` | `soil_temperature` | `number` | °C | 直接映射 |
| `light_intensity` | `light_intensity` | `number` | lux | 直接映射 |
| `update_time` | `update_time` | `string` | — | 直接映射 |

> **注意**：前端和后端字段名完全一致（均为 snake_case），adapter 中的 `ensureNumber()` 对非数字值做了安全兜底。

### 6.3 生长/管理记录字段

| 前端字段 | 说明 | 状态 |
|----------|------|------|
| `id` | 记录唯一 ID | ❌ 纯 mock |
| `type` | 类型：planting/fertilizing/watering/pesticide/collection/inspection/packaging/harvest | ❌ 纯 mock |
| `title` | 记录标题 | ❌ 纯 mock |
| `description` | 记录描述 | ❌ 纯 mock |
| `time` | 记录时间 | ❌ 纯 mock |

> **注意**：溯源记录目前完全来自 mock，后端需要新建溯源表并实现接口。前端 `TraceTimeline` 组件已支持 8 种节点类型，后续后端只需按类型返回数据即可渲染。

---

## 7. 未完成事项 TODO

### 后端接口

| 事项 | 优先级 | 说明 |
|------|--------|------|
| 新增 `GET /batches` 接口 | 🔴 高 | 返回所有批次列表，当前用 mock |
| 新增 `GET /data/{batch_id}/history` 接口 | 🟡 中 | 返回传感器历史数据（用于趋势图），当前用 mock 生成 |
| 新增 `GET /trace/{batch_id}` 接口 | 🟡 中 | 返回溯源记录列表，当前用 mock |
| 建 `batch_info` 表 | 🔴 高 | 存储 variety、plot_id、area、manager、planting_date、soil_type 等字段 |
| 建 `trace_records` 表 | 🟡 中 | 存储溯源记录（type、title、description、time） |
| 后端 `crop_name`/`location`/`description` 改为从数据库读取 | 🔴 高 | 当前 main.py 中硬编码 |

### 硬件/数据

| 事项 | 优先级 | 说明 |
|------|--------|------|
| 确认设备编号规则 | 🔴 高 | 当前 mock 使用 DEV-SM-001，需确认实际格式 |
| 确认地块编号规则 | 🟡 中 | 当前 mock 使用 PLOT-A-001，需确认实际规则 |
| 确认批次编号规则 | 🔴 高 | 当前 mock 使用 BATCH-001~004，需确认实际规则以及是否与二维码链接一致 |
| 提供真实传感器数据 | 🟡 中 | 确认上传频率、字段单位、数值范围 |
| 提供真实产品图片 | 🟢 低 | 替换 ImageGallery 中的占位卡片 |
| 提供企业测试数据 | 🟢 低 | 真实的溯源记录文本 |

### 前端

| 事项 | 优先级 | 说明 |
|------|--------|------|
| 与后端联调 `GET /data/{batch_id}` | 🔴 高 | 设置 `VITE_MOCK_MODE=false` 后验证数据展示 |
| 手机扫码实测 | 🔴 高 | 用真机扫描 `/admin-demo` 生成的二维码，验证 /trace/ 页面 |
| 部署到可公网访问的地址 | 🟡 中 | 使二维码在非本地环境下可用 |
| 确认 `updatedAt` 时间格式 | 🟡 中 | 确保前后端时间格式统一 |
| 后端 CORS 配置 | 🔴 高 | 确保 FastAPI 允许前端跨域请求 |
| 清理 `LandInfoCard.tsx` 未使用组件 | 🟢 低 | 已被 BatchInfoCard 替代 |

---

## 8. 联调注意事项

### 环境配置

1. **`.env` 配置检查**
   - `VITE_API_BASE_URL=http://127.0.0.1:8000` — 确认后端地址和端口
   - `VITE_MOCK_MODE=false` — 联调时必须设为 false
   - 修改 `.env` 后需重启 Vite 开发服务器

2. **后端 CORS 跨域**
   - FastAPI 默认不允许跨域，需在 `main.py` 中添加 CORS 中间件：
     ```python
     from fastapi.middleware.cors import CORSMiddleware
     app.add_middleware(
         CORSMiddleware,
         allow_origins=["*"],
         allow_methods=["*"],
         allow_headers=["*"],
     )
     ```

### 数据一致性

3. **批次编号一致性**
   - 二维码链接格式：`{baseURL}/trace/{batchId}`
   - 确保后端 `batch_id` 与二维码参数完全一致
   - 示例：二维码指向 `/trace/BATCH-001`，则后端必须能响应 `GET /data/BATCH-001`

4. **字段匹配验证**
   - 后端返回的 JSON 字段名必须与 `ApiSensorResponse` 类型完全一致
   - adapter 层对非数字值做了 `ensureNumber()` 兜底，不会崩溃
   - 但数值异常时前端会显示 `0.0`，注意排查

5. **时间格式**
   - 前端期望 `update_time` 为可被 `new Date()` 解析的字符串
   - 当前后端 SQLite `created_at` 格式：`2026-06-16 10:30:00`（可正常解析）
   - 如果格式变更，需同步更新 `format.ts` 中的 `formatDateTime()` 函数

6. **传感器字段单位**
   - 前端硬编码单位：空气温度 °C、湿度 %、土壤温度 °C、土壤湿度 %、光照 lux
   - 如果硬件上传数据单位不同，需在 adapter 中做单位转换，或在后端做转换

### Fallback 机制

7. **Mock fallback 行为**
   - `VITE_MOCK_MODE=false` 时：先请求后端，失败后自动使用 mock 数据
   - 控制台会有黄色 warning：`[API] GET /data/xxx 失败 → fallback 到 mock 数据`
   - **注意**：fallback 到 mock 意味着展示的数据可能与后端已存储的真实数据不一致

8. **手机扫码验证**
   - 确保手机和开发机在同一网络
   - 使用 `/admin-demo` 页面生成的二维码测试
   - 验证不同批次扫码后展示内容正确

---

## 9. 运行方式

### 环境要求

- Node.js ≥ 18
- npm ≥ 9

### 安装 & 运行

```bash
# 进入前端目录
cd frontend

# 安装依赖（首次）
npm install

# 启动开发服务器（默认 http://localhost:3000）
npm run dev

# 生产构建
npm run build

# 预览生产构建
npm run preview
```

### 切换 Mock / 真实接口

```bash
# 编辑 frontend/.env 文件

# 纯 Mock 模式（当前默认）
VITE_MOCK_MODE=true

# 真实接口 + Mock fallback
VITE_MOCK_MODE=false
VITE_API_BASE_URL=http://127.0.0.1:8000
```

### 启动后端

```bash
# 在项目根目录
cd D:\五彩薯
python main.py
# FastAPI 默认运行在 http://127.0.0.1:8000
```

---

## 10. 下一阶段建议

按优先级从高到低排列：

| # | 事项 | 说明 |
|---|------|------|
| 1 | **后端 CORS 配置** | 在 main.py 中添加 CORS 中间件，否则前端无法请求 |
| 2 | **联调 `GET /data/{batch_id}`** | 设 `VITE_MOCK_MODE=false`，验证 `/trace/BATCH-001` 能否展示真实数据 |
| 3 | **后端建 `batch_info` 表** | 补充 variety/plot_id/area/manager/planting_date/soil_type，替代 mock |
| 4 | **后端新增 `GET /batches`** | 返回所有批次列表，替代 mock |
| 5 | **手机扫码实测** | 真机扫描二维码，验证整个链路 |
| 6 | **后端新增溯源接口** | 建 trace_records 表 + `GET /trace/{batch_id}`，替代 mock |
| 7 | **后端新增历史数据接口** | `GET /data/{batch_id}/history`，替代 mock |
| 8 | **接入硬件真实上传数据** | 硬件组通过 `POST /upload` 上传后，前端即可展示真实传感器数据 |
| 9 | **公网部署** | 使二维码在任意网络环境下可访问 |
| 10 | **视觉优化 + 图表** | 在功能闭环后，可考虑引入轻量图表库展示历史趋势 |

---

> 📁 **文件路径**：`docs/frontend-demo-status.md`  
> 🔄 本文档应在每次功能变更后更新，保持与代码一致
