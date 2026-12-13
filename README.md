# 拾卷书网 · 管理后台（shijuan-admin）

「拾卷」二手书交易平台的 B 端管理后台，与 C 端商城（shijuan-web）配套。基于 Vue 3 + Vite + Element Plus 构建的单页应用。

## 功能

- **登录与路由守卫**：登录后写入 token，全局前置守卫拦截未登录访问，退出登录清除状态
- **图书管理**：书名搜索（搜索时自动重置页码）、分页展示、新增 / 编辑共用弹窗表单、删除二次确认，删除后自动回退空页
- **用户管理**：通过封装的 Axios 实例请求远程接口，带 loading 态展示用户列表
- **后台布局**：侧边栏菜单 + 顶栏，菜单高亮跟随当前路由

## 技术栈

Vue 3（`<script setup>`）· Vite · Vue Router · Element Plus（unplugin 按需自动导入）· Axios

## 本地运行

```bash
npm install
npm run dev      # 开发服务器
npm run build    # 生产构建，产物在 dist/
```

登录页为演示模式：任意输入用户名密码即可进入。

## 目录结构

```
src/
├── api/request.js      # Axios 实例封装（baseURL / 超时 / 响应拦截）
├── router/index.js     # 路由表 + 登录守卫
├── views/              # 登录 / 图书管理 / 用户管理
├── App.vue             # 后台整体布局（侧边栏 + 顶栏 + 内容区）
└── main.js
```

## 关联项目

- C 端商城：shijuan-web（原生 HTML / CSS / JS，多页静态站点，含移动端响应式适配）

## 部署

构建产物为纯静态文件，`vercel.json` 已配置 SPA 重写规则（history 路由刷新不 404），可直接部署到 Vercel / Netlify 等平台。