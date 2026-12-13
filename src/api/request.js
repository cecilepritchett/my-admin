import axios from 'axios'

// 同域接口：开发/生产均请求本站资源（mock 数据为 public/mock 下的静态 JSON）
const request = axios.create({
  baseURL: '',
  timeout: 5000,
})

// 请求拦截：统一携带登录 token
request.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

request.interceptors.response.use(
  (res) => res.data,
  (err) => {
    console.error('请求失败', err)
    return Promise.reject(err)
  }
)

export default request