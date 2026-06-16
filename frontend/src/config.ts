// ============================================================
// 🍠 薯信链 - 应用配置
// 统一管理环境变量、开关、常量
// ============================================================

/**
 * 后端 API 基础地址
 *
 * 开发时指向本地 FastAPI 服务：
 *   http://127.0.0.1:8000
 * 部署时通过 .env 修改：
 *   VITE_API_BASE_URL=https://api.shuxinlian.example.com
 */
export const API_BASE_URL: string =
  import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000';

/**
 * 全局 Mock 模式开关
 *
 * true  — 所有接口使用 mock 数据，不请求后端
 * false — 请求真实后端，失败时自动 fallback 到 mock
 *
 * 通过 .env 控制：
 *   VITE_MOCK_MODE=true   # 纯 mock 模式
 *   VITE_MOCK_MODE=false  # 真实接口 + mock fallback
 */
export const MOCK_MODE: boolean =
  import.meta.env.VITE_MOCK_MODE === 'true';

/**
 * 请求超时时间（毫秒）
 */
export const REQUEST_TIMEOUT = 10000;

/**
 * 是否为开发环境
 */
export const IS_DEV: boolean = import.meta.env.DEV;
