<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { MALL_URL } from '../config'

const username = ref('')
const password = ref('')
const router = useRouter()

function login() {
  if (!username.value || !password.value) return
  localStorage.setItem('token', 'fake-token')
  router.push('/books')
}
</script>

<template>
  <div class="login-page">
    <div class="login">
      <h2 class="brand">拾卷</h2>
      <p class="sub">管理后台</p>
      <el-input v-model="username" placeholder="用户名" />
      <el-input
        v-model="password"
        type="password"
        placeholder="密码"
        show-password
        style="margin-top: 12px"
      />
      <el-button
        type="primary"
        style="width: 100%; margin-top: 16px"
        @click="login"
      >
        登录
      </el-button>
      <p class="tip">演示模式：任意输入用户名密码即可</p>
      <el-link :href="MALL_URL" class="mall-link">← 先去商城逛逛</el-link>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--paper);
}

.login {
  width: 340px;
  padding: 36px 32px 28px;
  background: var(--card);
  border: 1px solid var(--line);
  border-radius: 16px;
  box-shadow: 0 14px 30px rgba(35, 48, 43, .12);
  text-align: center;
}

.brand {
  font-family: var(--serif);
  font-size: 32px;
  font-weight: 700;
  letter-spacing: 10px;
  text-indent: 10px;
  color: var(--brand);
}

.sub {
  margin: 4px 0 24px;
  font-size: 13px;
  letter-spacing: 4px;
  color: var(--gold);
}

.tip {
  margin-top: 12px;
  color: #8d968f;
  font-size: 12px;
}

.mall-link {
  margin-top: 14px;
  font-size: 13px;
  color: var(--brand);
}
</style>