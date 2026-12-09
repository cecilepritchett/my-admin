<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute()
const router = useRouter()

function logout() {
  localStorage.removeItem('token')
  router.push('/login')
}
</script>
<!-- 
prop	表格这一列去每行数据里读哪个字段（就是字段名）
el-table-column	表格里的「一列」：label 表头，prop 取哪个字段，width 列宽
el-menu-item	左侧菜单里的「一个可点击的按钮」，index 是它的编号
el-container	页面大盒子，内部自带 flex，自动帮元素排版
el-aside	侧边栏，常写固定宽度 width="200px"
el-header	顶部栏
el-main	主内容区
:data="books"	把数组交给表格，数组有几项表格就有几行
#default="{ row }"	自定义列内容，row = 当前这一行的数据
el-tag	彩色小标签，type 控制颜色
 -->
<template>
  <el-container class="layout">
    <el-aside width="200px" class="aside">
      <div class="logo">图书后台</div>
      <el-menu :default-active="route.path" router class="menu">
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
