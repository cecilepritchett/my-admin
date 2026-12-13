# 拾卷（shijuan）· 二手书交易平台

一个项目包含 C 端商城 + B 端管理后台，同域部署、双向互链。

- **C 端商城**（`/mall/index.html`）：原生 HTML / CSS / JS 多页静态站点，含首页轮播、好书推荐、图书详情、登录页，移动端响应式适配（多档媒体查询断点）
- **B 端管理后台**（`/login`）：Vue 3 + Vite + Element Plus 单页应用

## 功能

### C 端商城
- 首页轮播（自动播放、悬停暂停、圆点切换）
- 登录态：登录后 localStorage 保存昵称，全站头部显示昵称 + 退出
- 头部"管理后台"入口直达 B 端

### B 端后台
- **视觉与 C 端统一**：沿用商城设计变量（墨绿主色 / 宣纸底色 / 衬线标题 / 朱红价格），登录页独立全屏品牌页
- **书目与商城同步**：图书管理内置 C 端全部 26 本在售书目（含封面图，封面可点击预览）
- **登录与路由守卫**：登录后写入 token，全局前置守卫拦截未登录访问，退出登录清除状态
- **图书管理**：书名搜索（搜索时自动重置页码）、分页展示、新增 / 编辑共用弹窗表单、删除二次确认，删除后自动回退空页
- **用户管理**：通过封装的 Axios 实例请求同域 mock 接口（`public/mock/users.json`），带 loading 态与失败提示；用户为平台真实感数据（昵称 / 手机号 / 邮箱 / 角色 / 注册时间）
- **后台布局**：侧边栏菜单 + 顶栏，菜单高亮跟随当前路由，"返回商城"直达 C 端

## 技术栈

Vue 3（`<script setup>`）· Vite · Vue Router · Element Plus（unplugin 按需自动导入）· Axios · 原生 HTML / CSS / JS

## 本地运行

```bash
npm install
npm run dev      # 一个服务同时提供 C 端与 B 端
```

- 商城入口：http://localhost:5173/mall/index.html
- 后台入口：http://localhost:5173/login（演示模式：任意用户名密码即可登录）

## 目录结构

```
├── public/mall/        # C 端商城（静态页面，构建时原样拷贝）
│   ├── index.html      # 首页
│   ├── shu.html        # 图书详情
│   ├── jindian.html    # 好书推荐
│   ├── login.html      # 登录
│   ├── config.js       # 后台入口地址（同域相对路径，无需修改）
│   ├── common.js       # 公共头部逻辑（登录态 + 后台入口）
│   ├── css/  img/
├── src/                # B 端 Vue 应用
│   ├── api/request.js  # Axios 实例封装（拦截器 / 超时 / 错误处理）
│   ├── router/index.js # 路由表 + 登录守卫
│   ├── config.js       # 商城地址（同域相对路径，无需修改）
│   ├── views/          # 登录 / 图书管理 / 用户管理
│   └── App.vue         # 后台整体布局
└── vercel.json         # SPA 重写规则（history 路由刷新不 404）
```

## 部署

构建产物为纯静态文件，一次部署同时上线 C 端与 B 端。`vercel.json` 已配置 SPA 重写；静态文件优先于重写规则，`/mall/*` 不受影响。