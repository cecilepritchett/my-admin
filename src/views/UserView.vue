<script setup>
import { onMounted, ref } from 'vue'
import request from '../api/request'

const loading = ref(false)
const users = ref([])

onMounted(async () => {
  loading.value = true
  try {
    users.value = await request.get('/users?_limit=5')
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