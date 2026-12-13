<script setup>
import { useRoute, useRouter } from 'vue-router'
import { MALL_URL } from './config'

const route = useRoute()
const router = useRouter()

function logout() {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>
<template>
  <el-container class="layout">
    <el-aside width="200px" class="aside">
      <div class="logo">图书后台</div>
      <el-menu :default-active="route.path" router class="menu">
        <el-link :href="MALL_URL" target="_blank">返回商城</el-link>
        <el-menu-item index="/books">图书管理</el-menu-item>
        <el-menu-item index="/users">用户管理</el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="header">
        <span>{{ route.path === '/users' ? '用户管理' : '图书管理' }}</span>
        <span class="right">
          <span class="user">管理员</span>
          <el-button link type="primary" @click="logout">退出</el-button>
        </span>
      </el-header>

      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.layout {
  height: 100vh;
}
.aside {
  background: #1f2d3d;
}
.logo {
  height: 56px;
  line-height: 56px;
  text-align: center;
  color: #fff;
  font-weight: bold;
}
.menu {
  border-right: none;
  background: #1f2d3d;
}
.menu :deep(.el-menu-item) {
  color: #c0c4cc;
}
.menu :deep(.el-menu-item.is-active) {
  color: #fff;
  background: #409eff;
}
.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
}
.right {
  display: flex;
  align-items: center;
  gap: 12px;
}
.user {
  color: #909399;
  font-size: 14px;
}
</style>
