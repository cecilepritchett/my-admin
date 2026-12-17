<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { MALL_URL } from '../config'
import { login as loginApi } from '../api/auth'

const username = ref('')
const password = ref('')
const loading = ref(false)
const router = useRouter()

async function login() {
  if (loading.value) return
  if (!username.value.trim()) {
    ElMessage.warning('请输入用户名')
    return
  }
  if (!password.value) {
    ElMessage.warning('请输入密码')
    return
  }
  loading.value = true
  try {
    const res = await loginApi({
      username: username.value.trim(),
      password: password.value,
    })
    localStorage.setItem('token', res.data.token)
    localStorage.setItem('username', res.data.username)
    ElMessage.success('登录成功')
    router.push('/books')
  } catch (e) {
    // 具体错误（如“用户名或密码错误”）已由 request.js 响应拦截器统一提示
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login">
      <h2 class="brand">拾卷</h2>
      <p class="sub">管理后台</p>
      <el-input
        v-model="username"
        placeholder="用户名"
        autocomplete="username"
        @keyup.enter="login"
      />
      <el-input
        v-model="password"
        type="password"
        placeholder="密码"
        show-password
        autocomplete="current-password"
        style="margin-top: 12px"
        @keyup.enter="login"
      />
      <el-button
        type="primary"
        :loading="loading"
        style="width: 100%; margin-top: 16px"
        @click="login"
      >
        登录
      </el-button>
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

.mall-link {
  margin-top: 14px;
  font-size: 13px;
  color: var(--brand);
}
</style>
