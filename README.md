# AI Algorithm Interview Platform

面向 AI 算法工程师、大模型工程师、Agent 工程师的智能面试训练平台。

当前交付模块：`Module 1 - 用户系统`

## 已实现

- FastAPI 后端应用骨架
- 用户注册、登录、JWT 鉴权、当前用户信息接口
- PostgreSQL 数据模型
- Next.js + TailwindCSS 前端入口、登录、注册和控制台视图
- Docker Compose 本地开发编排
- 系统架构、数据库设计、API 设计文档

## 目录

```text
.
├── backend/              # FastAPI 服务
├── frontend/             # Next.js 前端
├── docs/                 # 架构、数据库、API 文档
├── infra/k8s/            # Kubernetes 基础部署清单
├── docker-compose.yml
└── README.md
```

## 本地启动

1. 复制环境变量：

```bash
cp .env.example .env
```

2. 启动依赖与服务：

```bash
docker compose up --build
```

3. 访问：

- 前端：http://localhost:3000
- 后端：http://localhost:8000/docs

## 后端本地开发

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

## 前端本地开发

```bash
cd frontend
npm install
npm run dev
```

## 后续模块顺序

1. 用户系统
2. 简历分析模块
3. JD 分析模块
4. AI Mock Interview
5. Agent/RAG 能力
6. 语音面试
7. 面试题库与训练中心
8. 观测、Prompt 管理、MCP Tool 调用

