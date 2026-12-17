import request from './request'

/** 登录：成功返回 { token, username } */
export function login(data) {
  return request.post('/api/auth/login', data)
}
