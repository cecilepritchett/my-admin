<script setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import request from '../api/request'

const loading = ref(false)
const users = ref([])
const total = ref(0)

const roleMap = {
  buyer: { label: '买家', type: 'info' },
  seller: { label: '卖家', type: 'warning' },
  admin: { label: '管理员', type: 'danger' },
}

onMounted(async () => {
  loading.value = true
  try {
    const res = await request.get('/mock/users.json')
    if (res.code !== 0) throw new Error(res.msg || '接口返回异常')
    users.value = res.data.list
    total.value = res.data.total
  } catch {
    ElMessage.error('用户数据加载失败，请稍后重试')
  } finally {
    loading.value = false
  }
})
</script>

<template>
  <div>
    <div class="toolbar">
      <span class="title">注册用户</span>
      <span class="count">共 {{ total }} 位</span>
    </div>

    <el-table v-loading="loading" :data="users" border style="width: 100%">
      <el-table-column prop="id" label="ID" width="60" />
      <el-table-column prop="nickname" label="昵称" min-width="140" />
      <el-table-column prop="phone" label="手机号" width="140" />
      <el-table-column prop="email" label="邮箱" min-width="200" show-overflow-tooltip />

      <el-table-column label="角色" width="100">
        <template #default="{ row }">
          <el-tag :type="roleMap[row.role].type">{{ roleMap[row.role].label }}</el-tag>
        </template>
      </el-table-column>

      <el-table-column prop="registeredAt" label="注册时间" width="120" />
    </el-table>
  </div>
</template>

<style scoped>
.toolbar {
  display: flex;
  align-items: baseline;
  gap: 12px;
  margin-bottom: 16px;
}

.title {
  font-family: var(--serif);
  font-size: 16px;
  font-weight: 700;
}

.count {
  font-size: 13px;
  color: #8d968f;
}
</style>