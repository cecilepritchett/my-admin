<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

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
  <div class="login">
    <h2>后台登录</h2>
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
    <p class="tip">随便输入，点登录即可</p>
  </div>
</template>

<style scoped>
.login {
  width: 320px;
  margin: 120px auto;
}
.login h2 {
  margin-bottom: 20px;
  text-align: center;
}
.tip {
  margin-top: 12px;
  color: #909399;
  font-size: 12px;
  text-align: center;
}
</style>