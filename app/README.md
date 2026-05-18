# 学习计划追踪系统

一个专为腾讯 IEG 实习准备（3D空间推理与生成 + 游戏引擎开发）设计的26周学习计划追踪网站。

## 功能特点

- **26周学习计划** — 5个固定分支（数学/理论、课题挑战、图形学、物理仿真、ML/AIGC）
- **自定义分支** — 最多可添加5个自定义分支（总共10个），支持自定义名称
- **子任务级追踪** — 每个任务可独立打勾、编辑、删除
- **Kimi 会话集成** — 点击待办事项跳转 Kimi 学习，支持会话记忆
- **日历视图** — 按月展示学习进度，点击日期跳转对应任务
- **数据持久化** — 后端 SQLite 数据库保存所有数据

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端 | React 18 + TypeScript + Tailwind CSS + shadcn/ui |
| 后端 | Express + SQLite3 |
| 构建 | Vite |

## 本地部署步骤

### 1. 克隆/进入项目目录

```bash
cd ./app
```

### 2. 安装依赖

```bash
npm install
```

### 3. 启动后端服务器

```bash
node server/server.cjs
```

后端默认运行在 `http://localhost:3001`

你会看到输出：`Server on port 3001`

### 4. 启动前端开发服务器

新建一个终端窗口，执行：

```bash
cd /mnt/agents/output/app
npm run dev
```

前端默认运行在 `http://localhost:5173`

#### 快捷方式：一键同时启动前后端

如果你不想开两个终端窗口，可以用 `concurrently` 一键启动：

```bash
cd /mnt/agents/output/app
npm run dev:full
```

这条命令会同时启动后端（:3001）和前端开发服务器（:5173）。

### 5. 浏览器访问

打开浏览器访问 `http://localhost:5173`

---

## 生产环境部署

### 构建前端

```bash
cd /mnt/agents/output/app
npm run build
```

构建输出在 `dist/` 目录。

### 启动生产服务

```bash
node server/server.cjs
```

生产模式下，Express 会自动提供 `dist/` 目录的静态文件，访问 `http://localhost:3001` 即可。

---

## 数据库

数据库文件位置：`data/study_plan.db`（SQLite）

首次启动后端时会自动创建数据库表并导入26周计划数据。

如需重置所有数据，点击页面右上角的刷新图标（↻），或调用 API：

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
A: 后端端口在 `server/server.cjs` 中设置 `PORT` 环境变量。前端端口在 `vite.config.ts` 中配置。

**Q: 自定义分支最多几个？**  
A: 最多5个自定义分支，加上5个固定分支，总共10个。

**Q: 如何在不同设备间同步数据？**  
A: 将后端部署到云服务器，所有设备访问同一个后端地址即可同步。
