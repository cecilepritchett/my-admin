<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { MALL_URL } from './config'

const route = useRoute()
const router = useRouter()
const username = ref(localStorage.getItem('username') || '管理员')

function logout() {
  localStorage.removeItem('token')
  localStorage.removeItem('username')
  username.value = '管理员'
  router.push('/login')
}
</script>

<template>
  <!-- 登录页独立展示，不带后台布局 -->
  <router-view v-if="route.path === '/login'" />

  <el-container v-else class="layout">
    <el-aside width="200px" class="aside">
      <div class="logo">
        <span class="logo-name">拾卷</span>
        <span class="logo-sub">管理后台</span>
      </div>
      <el-menu :default-active="route.path" router class="menu">
        <el-menu-item index="/books">图书管理</el-menu-item>
        <el-menu-item index="/users">用户管理</el-menu-item>
      </el-menu>
      <el-link :href="MALL_URL" target="_blank" class="back-mall">← 返回商城</el-link>
    </el-aside>

    <el-container>
      <el-header class="header">
        <span class="page-title">{{ route.path === '/users' ? '用户管理' : '图书管理' }}</span>
        <span class="right">
          <span class="user">{{ username }}</span>
          <el-button link type="primary" @click="logout">退出</el-button>
        </span>
      </el-header>

      <el-main>
        <div class="page-card">
          <router-view />
        </div>
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.layout {
  height: 100vh;
}

.aside {
  display: flex;
  flex-direction: column;
  background: var(--brand-deep);
}

.logo {
  padding: 18px 20px 14px;
  border-bottom: 1px solid rgba(255, 255, 255, .08);
}

.logo-name {
  display: block;
  font-family: var(--serif);
  font-size: 24px;
  font-weight: 700;
  letter-spacing: 6px;
  color: #fff;
}

.logo-sub {
  display: block;
  margin-top: 2px;
  font-size: 12px;
  letter-spacing: 2px;
  color: var(--gold);
}

.menu {
  border-right: none;
  background: transparent;
}

.menu :deep(.el-menu-item) {
  color: #c9d2cd;
}

.menu :deep(.el-menu-item:hover) {
  background: rgba(255, 255, 255, .06);
  color: #fff;
}

.menu :deep(.el-menu-item.is-active) {
  color: #fff;
  background: var(--brand);
}

.back-mall {
  margin: 12px 20px 0;
  font-size: 13px;
  color: var(--gold);
}

.back-mall:hover {
  color: #d3ab72;
}

.header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: var(--card);
  border-bottom: 1px solid var(--line);
}

.page-title {
  font-family: var(--serif);
  font-size: 17px;
  font-weight: 700;
}

.right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user {
  color: #8d968f;
  font-size: 14px;
}

.page-card {
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 16px;
  padding: 20px;
  box-shadow: 0 2px 10px rgba(35, 48, 43, .05);
}
</style>