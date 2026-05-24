# 数据库设计

数据库：PostgreSQL

## users

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | UUID PK | 用户 ID |
| email | VARCHAR(255) UNIQUE | 邮箱 |
| hashed_password | VARCHAR(255) | 密码哈希 |
| full_name | VARCHAR(120) | 姓名 |
| role | VARCHAR(32) | `candidate` 或 `admin` |
| is_active | BOOLEAN | 是否启用 |
| created_at | TIMESTAMPTZ | 创建时间 |
| updated_at | TIMESTAMPTZ | 更新时间 |

## interview_records

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | UUID PK | 面试记录 ID |
| user_id | UUID FK | 用户 ID |
| title | VARCHAR(200) | 面试标题 |
| target_role | VARCHAR(120) | 目标岗位 |
| mode | VARCHAR(32) | text/voice |
| status | VARCHAR(32) | created/running/finished |
| difficulty | VARCHAR(32) | junior/middle/senior/expert |
| score | NUMERIC(5,2) | 总分 |
| report | JSONB | 评分报告 |
| created_at | TIMESTAMPTZ | 创建时间 |
| updated_at | TIMESTAMPTZ | 更新时间 |

## prompt_templates

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | UUID PK | Prompt ID |
| name | VARCHAR(120) | 模板名称 |
| scenario | VARCHAR(80) | resume/interview/evaluation/rag |
| version | INTEGER | 版本 |
| content | TEXT | Prompt 内容 |
| variables_schema | JSONB | 变量定义 |
| is_active | BOOLEAN | 是否启用 |
| created_at | TIMESTAMPTZ | 创建时间 |

## interview_questions

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | UUID PK | 题目 ID |
| category | VARCHAR(80) | Python/Transformer/RAG 等 |
| level | VARCHAR(32) | easy/medium/hard |
| question | TEXT | 题干 |
| reference_answer | TEXT | 参考答案 |
| scoring_rubric | JSONB | 评分标准 |
| tags | JSONB | 标签 |
| created_at | TIMESTAMPTZ | 创建时间 |

## conversation_histories

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | UUID PK | 对话 ID |
| interview_id | UUID FK | 面试 ID |
| role | VARCHAR(32) | interviewer/candidate/system/tool |
| content | TEXT | 内容 |
| metadata | JSONB | token、模型、工具调用等 |
| created_at | TIMESTAMPTZ | 创建时间 |

## agent_states

| 字段 | 类型 | 说明 |
| --- | --- | --- |
| id | UUID PK | 状态 ID |
| interview_id | UUID FK | 面试 ID |
| graph_name | VARCHAR(120) | LangGraph 图名称 |
| current_node | VARCHAR(120) | 当前节点 |
| state | JSONB | Agent 状态快照 |
| memory | JSONB | 长期记忆摘要 |
| created_at | TIMESTAMPTZ | 创建时间 |
| updated_at | TIMESTAMPTZ | 更新时间 |

