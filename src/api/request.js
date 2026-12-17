import axios from 'axios'
import { ElMessage } from 'element-plus'

// 同域接口：开发环境由 Vite 代理 /api 到 8081，生产环境由 Nginx 反向代理
const request = axios.create({
  baseURL: '',
  timeout: 10000,
})

// 请求拦截：统一携带登录 token
request.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

function redirectToLogin() {
  localStorage.removeItem('token')
  localStorage.removeItem('username')
  const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')
  const loginPath = `${base}/login`
  if (window.location.pathname !== loginPath) {
    window.location.href = loginPath
  }
}

request.interceptors.response.use(
  (res) => {
    const body = res.data
    // 后端统一返回 { code, msg, data }：code !== 0 视为业务失败
    if (body && typeof body === 'object' && 'code' in body && body.code !== 0) {
      ElMessage.error(body.msg || '操作失败')
      return Promise.reject(new Error(body.msg || '操作失败'))
    }
    return body
  },
  (err) => {
    const status = err.response?.status
    if (status === 401) {
      // token 缺失 / 过期 / 被篡改：清理登录态并回到登录页
      if (window.location.pathname !== '/login') {
        ElMessage.error(err.response?.data?.msg || '登录已过期，请重新登录')
      }
      redirectToLogin()
      return Promise.reject(err)
    }
    let msg = err.response?.data?.msg
    if (!msg) {
      msg = err.code === 'ECONNABORTED'
        ? '请求超时，请稍后重试'
        : '网络异常，请确认后端服务已启动'
    }
    ElMessage.error(msg)
    return Promise.reject(err)
  }
)

export default request
