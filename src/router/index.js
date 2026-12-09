import { createRouter, createWebHistory } from 'vue-router'
import BookView from '../views/BookView.vue'
import UserView from '../views/UserView.vue'
import LoginView from '../views/LoginView.vue'

const routes = [
  { path: '/', redirect: '/books' },
  { path: '/books', component: BookView },
  { path: '/users', component: UserView },
  { path: '/login', component: LoginView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

// 路由守卫：没有 token 就回登录页
router.beforeEach((to, from, next) => {
  const token = localStorage.getItem('token')
  if (to.path !== '/login' && !token) {
    next('/login')
  } else {
    next()
  }
})

export default router