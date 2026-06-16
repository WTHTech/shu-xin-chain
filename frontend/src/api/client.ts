// ============================================================
// 🍠 薯信链 - 统一 HTTP 请求封装
// 基于 axios，提供：
//   - 请求/响应拦截器
//   - 统一错误分类
//   - 开发环境请求日志
// ============================================================

import axios, { AxiosError } from 'axios';
import { API_BASE_URL, REQUEST_TIMEOUT, IS_DEV } from '../config';

// ---- Axios 实例 ----

const client = axios.create({
  baseURL: API_BASE_URL,
  timeout: REQUEST_TIMEOUT,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ---- 请求拦截器 ----

client.interceptors.request.use(
  (config) => {
    if (IS_DEV) {
      console.log(`[API] → ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ---- 响应拦截器 ----

client.interceptors.response.use(
  (response) => {
    if (IS_DEV) {
      console.log(`[API] ← ${response.status} ${response.config.url}`);
    }
    return response;
  },
  (error: AxiosError) => {
    // 分类记录错误，不抛出到页面
    if (error.code === 'ECONNABORTED') {
      console.warn('[API] ⏱ 请求超时 — 后端可能负载过高');
    } else if (error.code === 'ERR_NETWORK' || !error.response) {
      console.warn('[API] 🔌 网络异常 — 后端可能未启动');
    } else if (error.response) {
      const { status } = error.response;
      if (status >= 500) {
        console.warn(`[API] 💥 ${status} 服务器错误 — ${error.config?.url}`);
      } else if (status >= 400) {
        console.warn(`[API] ⚠ ${status} 请求错误 — ${error.config?.url}`);
      }
    } else {
      console.warn('[API] ❓ 未知网络错误');
    }

    // 继续抛出，由上层（API 函数）决定是否 fallback 到 mock
    return Promise.reject(error);
  }
);

export default client;
