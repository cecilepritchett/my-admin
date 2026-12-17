# 拾卷（shijuan）· 二手书交易平台

一个仓库包含 **C 端商城 + B 端管理后台**；管理后台已接入独立的 Spring Boot 后端（`../shijuan-server`，端口 8081）：

- **C 端商城**（`/mall/index.html`）：原生 HTML / CSS / JS 多页静态站点，含首页轮播、好书推荐、图书详情、登录页，移动端响应式适配
- **B 端管理后台**（`/login`）：Vue 3 + Vite + Element Plus 单页应用，登录、图书管理、用户管理
- **后端服务**：Spring Boot 3 + MyBatis + MySQL + JWT，仓库 `D:\projects\shijuan-server`

## 功能

### B 端后台

- **真实登录**：登录页调用 `POST /api/auth/login`，后端 BCrypt 校验密码，成功后返回 JWT；token 与用户名存 localStorage。密码错误提示"用户名或密码错误"
- **全局路由守卫**：没有 token 访问后台页面自动跳 `/login`；接口返回 401（token 过期/被篡改）时清理登录态并跳回登录页；刷新页面登录态不丢
- **图书管理（真实后端接口）**：
  - 服务端分页：`GET /api/books?page=&pageSize=&keyword=`，只返回当前页数据与总数 `total`，不再把全部图书写死在前端
  - 搜索防抖 300ms：关键字变化后回到第 1 页重新请求
  - 新增 / 编辑共用弹窗：调用 `POST /api/books`、`PUT /api/books/{id}`，表单校验（书名、作者必填，价格 ≥ 0）
  - 上下架：状态列开关调用 `PATCH /api/books/{id}/status`
  - 删除：`DELETE /api/books/{id}`，删除当前页最后一本时自动回退上一页
  - 表格有 loading、空状态（`el-empty`）
- **用户管理**：仍为同域 mock 接口（`public/mock/users.json`），未接后端
- **后台布局**：侧边栏菜单 + 顶栏显示登录用户名，退出登录清理 token 与用户名

### C 端商城

- 首页轮播、好书推荐、图书详情页、登录页
- 热销榜与"好书推荐"链接携带图书 id（`shu.html?id=1` 等）
- 详情页从后端公开接口 `GET /api/public/books/{id}` 读取最新书名、作者、价格与封面（需后端在运行；接口不可用时保留静态兜底内容）
- 头部"管理后台"入口直达 B 端；登录态：登录后 localStorage 保存昵称

## 技术栈

Vue 3（`<script setup>`）· Vite · Vue Router · Element Plus · Axios · 原生 HTML / CSS / JS
后端：Spring Boot 3.3 · MyBatis · MySQL 8 · JWT · BCrypt（详见 `D:\projects\shijuan-server\README.md`）

## 本地运行

### 1. 启动后端（8081）

```powershell
# 首次需要导入数据库（MySQL 服务 MySQL84 已启动）
& "D:\MySQL\MySQL Server 8.4\bin\mysql.exe" -uroot -p123456 --default-character-set=utf8mb4 -e "source D:/projects/shijuan-server/sql/shijuan_db.sql"

$env:JAVA_HOME = "C:\Program Files\Java\jdk-21.0.10"
cd D:\projects\shijuan-server
java -jar target\shijuan-server-1.0.0.jar
# 或：D:\apache-maven-3.8.6\bin\mvn.cmd spring-boot:run
```

> 为什么不占用 8080：本机 8080 被 Tomcat 9 的进销存项目占用。

### 2. 启动前端（5173）

```powershell
cd D:\projects\shijuan
npm install
npm run dev
```

Vite 已配置代理：`/api/*` → `http://127.0.0.1:8081`。

- 商城入口：http://localhost:5173/mall/index.html
- 后台入口：http://localhost:5173/login
- 演示账号：**admin / admin123**（真实校验，来自 `admin_user` 表）

### 3. 生产构建

```powershell
npm run build      # 产物在 dist/
npm run preview    # 本地预览（同样带 /api 代理）
```

## 目录结构

```
├── public/mall/        # C 端商城（静态页面，构建时原样拷贝）
│   ├── index.html      # 首页（热销榜/推荐链接带 id）
│   ├── shu.html        # 图书详情（按 ?id= 调后端公开接口取最新价格）
│   ├── jindian.html    # 好书推荐
│   ├── login.html      # 商城登录
│   ├── config.js       # 后台入口地址（同域相对路径）
│   ├── common.js       # 公共头部逻辑（登录态 + 后台入口）
│   └── css/  img/
├── public/mock/users.json  # 用户管理使用的静态 mock 数据
├── src/
│   ├── api/request.js  # Axios 实例封装（携带 token / 业务错误 / 401 跳登录）
│   ├── api/auth.js     # 登录接口
│   ├── api/book.js     # 图书增删改查、上下架接口
│   ├── router/index.js # 路由表 + 登录守卫
│   ├── config.js       # 商城地址（同域相对路径）
│   ├── views/          # LoginView / BookView / UserView
│   └── App.vue         # 后台整体布局
├── vite.config.js      # /api 代理到 127.0.0.1:8081
└── vercel.json         # SPA 重写规则
```

## 验收清单

1. 打开 http://localhost:5173/login ，输入错误密码 → 提示"用户名或密码错误"；`admin / admin123` → 进入图书管理
2. 刷新页面（F5）→ 仍停留在后台，顶栏显示 `admin`；手动改坏 localStorage 里的 token → 下一次请求 401，自动回登录页
3. 图书列表：第 1 页 5 条、总数 26；翻到第 2 页请求 `GET /api/books?page=2&pageSize=5`；搜索"自渡"停顿 300ms 后回到第 1 页并筛选出 4 条
4. 新增/编辑图书 → 刷新页面数据仍在（已落 MySQL）；重启后端后数据仍在
5. 状态列开关切换在售/下架 → 调用 `PATCH /api/books/{id}/status`
6. 第 2 页只有 1 条数据时删除它 → 自动回退到第 1 页
7. 后台把《自渡》价格改为 9.99 → 打开 http://localhost:5173/mall/shu.html?id=1 → "平台价"显示 ¥9.99
8. 不带 token 调 `http://localhost:8081/api/books` → HTTP 401

## 部署（Nginx 示例）

前端 `dist` 托管在 Nginx，`/api/` 反向代理到后端 8081：

```nginx
server {
    listen 80;
    server_name your.domain.com;

    root   /var/www/shijuan/dist;
    index  index.html;

    location / {
        try_files $uri $uri/ /index.html;   # Vue Router history 模式刷新不 404
    }

    location /api/ {
        proxy_pass http://127.0.0.1:8081;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```
