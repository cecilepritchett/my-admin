<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import request from '../api/request'

const loading = ref(false)
const users = ref([])

// 接口不可用时的兜底示例数据，保证页面始终可演示
const fallbackUsers = [
  { id: 1, name: '张三', email: 'zhangsan@example.com', phone: '13800138001' },
  { id: 2, name: '李四', email: 'lisi@example.com', phone: '13800138002' },
  { id: 3, name: '王五', email: 'wangwu@example.com', phone: '13800138003' },
  { id: 4, name: '赵六', email: 'zhaoliu@example.com', phone: '13800138004' },
  { id: 5, name: '孙七', email: 'sunqi@example.com', phone: '13800138005' },
]

onMounted(async () => {
  loading.value = true
  try {
    const data = await request.get('/users?_limit=5')
    users.value = Array.isArray(data) && data.length ? data : fallbackUsers
  } catch {
    users.value = fallbackUsers
    ElMessage.warning('网络接口不可用，已展示示例数据')
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <el-table v-loading="loading" :data="users" border style="width: 100%">
    <el-table-column prop="id" label="ID" width="80" />
    <el-table-column prop="name" label="姓名" />
    <el-table-column prop="email" label="邮箱" />
    <el-table-column prop="phone" label="电话" />
  </el-table>
</template>