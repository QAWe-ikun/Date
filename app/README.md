# 学习计划追踪系统

一个专为腾讯 IEG 实习准备（3D空间推理与生成 + 游戏引擎开发）设计的26周学习计划追踪网站。

## 功能特点

- **26周学习计划** — 5个固定分支（数学/理论、课题挑战、图形学、物理仿真、ML/AIGC）
- **自定义分支** — 最多可添加5个自定义分支（总共10个），支持自定义名称
- **子任务级追踪** — 每个任务可独立打勾、编辑、删除
- **Kimi 会话集成** — 点击待办事项跳转 Kimi 学习，支持会话记忆
- **日历视图** — 按月展示学习进度，点击日期跳转对应任务
- **云同步** — 通过 Token 注册设备，多台设备间同步学习进度
- **数据持久化** — 后端 SQLite 数据库保存所有数据

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React 19 + TypeScript + Tailwind CSS + shadcn/ui |
| 后端 | Express + sql.js (WASM SQLite) |
| 构建 | Vite |
| 部署 | Docker + localtunnel / ngrok |

## Docker 部署

### 1. 构建并启动

```bash
cd app
docker compose up --build -d
```

### 2. 查看日志

```bash
docker compose logs -f
```

### 3. 停止

```bash
docker compose down
```

数据库数据保存在 Docker 卷 `app-data` 中，`docker compose down` 不会删除数据。如需清除：

```bash
docker compose down -v
```

---

## 内网穿透部署（从外网访问本地服务）

如果你想让手机、平板或其他电脑通过公网访问本地部署的学习计划，可以使用内网穿透工具。

### 方式一：localtunnel（推荐，零注册）

```bash
# 使用 npx 运行 localtunnel（无需全局安装）
npx localtunnel --port 3001
```

执行后会输出一个公网 URL，例如：

```
your url is: https://hot-falcons-invent.loca.lt
```

任何设备都能通过这个链接访问。

**常用参数：**

```bash
# 固定子域名（如果可用）
npx localtunnel --port 3001 --subdomain myplan

# 打印请求日志
npx localtunnel --port 3001 --print-requests
```

> **注意：** 每次重启 localtunnel 会分配不同的地址。关闭终端后链接失效。

### 方式二：云服务器部署：云服务器部署

1. 购买云服务器（阿里云 ECS / 腾讯云 CVM 等）
2. 安装 Docker：`curl -fsSL https://get.docker.com | sh`
3. 克隆项目到服务器
4. 在服务器上运行：`docker compose up --build -d`
5. 访问 `http://服务器IP:3001`

如需域名访问，可在云服务器上配置 Nginx 反向代理：

```nginx
server {
    listen 80;
    server_name your-domain.com;
    location / {
        proxy_pass http://localhost:3001;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

## 数据库

数据库文件位置：`data/study_plan.db`（SQLite）

首次启动后端时会自动创建数据库表并导入26周计划数据。

如需重置所有数据，点击页面右上角的刷新图标，或调用 API：

```bash
curl -X POST http://localhost:3001/api/reset
```

---

## API 路由

| 方法 | 路由 | 说明 |
|------|------|------|
| GET | `/api/weeks` | 获取26周计划数据 |
| GET | `/api/completions` | 获取所有完成状态 |
| POST | `/api/completions/toggle` | 切换任务完成状态 |
| GET | `/api/edits` | 获取所有编辑内容 |
| POST | `/api/edits` | 保存编辑内容 |
| GET | `/api/custom-branches` | 获取自定义分支 |
| POST | `/api/custom-branches` | 添加自定义分支 |
| PUT | `/api/custom-branches/:id` | 重命名分支 |
| DELETE | `/api/custom-branches/:id` | 删除分支 |
| GET | `/api/custom-tasks` | 获取自定义任务 |
| POST | `/api/custom-tasks` | 添加自定义任务 |
| DELETE | `/api/custom-tasks` | 删除自定义任务 |
| GET | `/api/kimi-urls` | 获取Kimi会话URL |
| POST | `/api/kimi-urls` | 保存Kimi会话URL |
| DELETE | `/api/kimi-urls/:key` | 删除Kimi会话URL |
| GET | `/api/active-branches` | 获取分支激活状态 |
| POST | `/api/active-branches` | 激活分支 |
| DELETE | `/api/active-branches` | 取消激活分支 |
| POST | `/api/reset` | 重置所有数据 |

---

## 常见问题

**Q: 前端页面刷新后数据丢失？**  
A: 确保后端服务器正在运行（`node server/server.cjs`）。前端优先连接后端API，如果API不可用会自动回退到localStorage，数据不会丢失。

**Q: 如何修改端口？**  
A: 后端端口通过 `PORT` 环境变量设置，例如 `PORT=8080 node server/server.cjs`。

**Q: 自定义分支最多几个？**  
A: 最多5个自定义分支，加上5个固定分支，总共10个。

**Q: localtunnel 地址会变吗？**  
A: 每次重新运行 localtunnel 会分配新的地址。如果需要固定地址，可以使用 `--subdomain` 参数（需域名可用）或改用 ngrok。
