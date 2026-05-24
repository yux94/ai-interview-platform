# 完整系统架构

## 产品定位

AI 算法工程师面试平台采用前后端分离与微服务架构，为求职者提供简历驱动、JD 驱动、Agent 驱动的技术面试训练。

核心体验：

- 上传简历后自动抽取项目、技术栈、亮点和风险点
- 上传 JD 后分析岗位技能要求与差距
- AI 高级面试官进行多轮追问
- 面试结束后生成评分、改进建议、学习路径
- 支持八股题、项目深挖、Agent/RAG/大模型专项训练
- 支持文本面试与实时语音面试

## 微服务划分

1. 用户服务
   - 注册登录
   - JWT 鉴权
   - 用户资料
   - 管理员权限

2. AI Agent 服务
   - LangGraph 面试状态机
   - 多 Agent 协作
   - Prompt 路由
   - 面试难度动态调节
   - MCP Tool 调用

3. RAG 检索服务
   - 简历、JD、题库、学习材料入库
   - Milvus 向量检索
   - 召回重排
   - 上下文压缩

4. 面试服务
   - 面试会话管理
   - 问题生成
   - 追问生成
   - 回答评分
   - 报告生成

5. 语音服务
   - Whisper ASR
   - CosyVoice TTS
   - 实时语音对话
   - 音频转写存档

6. 模型推理服务
   - OpenAI API
   - DeepSeek
   - Qwen
   - 模型路由
   - 限流、重试、降级

## 高层链路

```mermaid
flowchart LR
  User["求职者/管理员"] --> Web["Next.js Web"]
  Web --> Gateway["API Gateway / BFF"]
  Gateway --> UserSvc["用户服务"]
  Gateway --> InterviewSvc["面试服务"]
  Gateway --> AgentSvc["AI Agent 服务"]
  Gateway --> VoiceSvc["语音服务"]
  InterviewSvc --> RagSvc["RAG 检索服务"]
  AgentSvc --> ModelSvc["模型推理服务"]
  RagSvc --> Milvus["Milvus"]
  UserSvc --> Postgres["PostgreSQL"]
  InterviewSvc --> Postgres
  AgentSvc --> Redis["Redis"]
  VoiceSvc --> ObjectStore["对象存储"]
  ModelSvc --> OpenAI["OpenAI"]
  ModelSvc --> DeepSeek["DeepSeek"]
  ModelSvc --> Qwen["Qwen"]
```

## Agent 状态机

```mermaid
stateDiagram-v2
  [*] --> ResumeContext
  ResumeContext --> JDContext
  JDContext --> QuestionPlanning
  QuestionPlanning --> Interviewing
  Interviewing --> FollowUp
  FollowUp --> Interviewing
  Interviewing --> Evaluation
  Evaluation --> LearningPath
  LearningPath --> [*]
```

## 可观测性

- 日志：结构化 JSON 日志，包含 `request_id`、`user_id`、`interview_id`
- 指标：Prometheus 采集 QPS、延迟、错误率、模型调用耗时
- 链路追踪：OpenTelemetry 贯穿前端、网关、服务、模型调用
- Prompt 版本：所有线上 Prompt 记录 `template_id`、`version`、`variables`

## 高并发策略

- API 服务无状态化，水平扩容
- Redis 缓存用户会话、Agent 状态快照、限流计数
- 面试生成、报告生成、语音转写走异步任务
- 模型服务统一做队列、并发池、降级和熔断
- Milvus 独立扩容，题库和简历知识库分 collection 管理

