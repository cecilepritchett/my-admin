<script setup>
</script>

<template>
  <div class="layout">
    <aside class="sidebar">
      <h2 class="logo">我的后台</h2>
      <nav>
        <a class="menu-item active">首页</a>
        <a class="menu-item">商品管理</a>
        <a class="menu-item">用户管理</a>
      </nav>
    </aside>

    <div class="main">
      <header class="header">
        <span>首页</span>
        <span class="user">管理员</span>
      </header>

      <main class="content">
        <h3>欢迎回来 👋</h3>
        <p>这里是内容区，明天把它换成表格。</p>
      </main>
    </div>
  </div>
</template>

<style scoped>
.layout {
  display: flex;
  height: 100vh;
}

.sidebar {
  width: 200px;
  background: #1f2d3d;
  color: #fff;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.logo {
  font-size: 18px;
  margin-bottom: 12px;
}

.menu-item {
  display: block;
  padding: 10px 12px;
  border-radius: 6px;
  color: #c0c4cc;
  cursor: pointer;
}

.menu-item:hover {
  background: #2b3a4d;
  color: #fff;
}

.menu-item.active {
  background: #409eff;
  color: #fff;
}

.main {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.header {
  height: 56px;
  background: #fff;
  border-bottom: 1px solid #e5e7eb;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 20px;
}

.user {
  color: #909399;
  font-size: 14px;
}

.content {
  flex: 1;
  padding: 24px;
  overflow: auto;
}

.content h3 {
  margin-bottom: 8px;
}
</style>