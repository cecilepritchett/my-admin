import request from './request'

/**
 * 图书分页列表（服务端分页）
 * @param {{ page: number, pageSize: number, keyword?: string, status?: number }} params
 * @returns Promise<{ code, msg, data: { list, total } }>
 */
export function getBooks(params) {
  return request.get('/api/books', { params })
}

/** 新增图书 */
export function createBook(data) {
  return request.post('/api/books', data)
}

/** 编辑图书 */
export function updateBook(id, data) {
  return request.put(`/api/books/${id}`, data)
}

/** 上下架：status = 1 在售 / 0 下架 */
export function updateBookStatus(id, status) {
  return request.patch(`/api/books/${id}/status`, { status })
}

/** 删除图书 */
export function deleteBook(id) {
  return request.delete(`/api/books/${id}`)
}
