# API 设计

基础路径：`/api/v1`

## 用户系统

### POST `/auth/register`

注册用户。

请求：

```json
{
  "email": "user@example.com",
  "password": "ChangeMe123!",
  "full_name": "Yu Xian"
}
```

响应：

```json
{
  "access_token": "...",
  "token_type": "bearer",
  "user": {
    "id": "...",
    "email": "user@example.com",
    "full_name": "Yu Xian",
    "role": "candidate"
  }
}
```

### POST `/auth/login`

登录。

### GET `/users/me`

获取当前用户，需要 `Authorization: Bearer <token>`。

## 后续模块接口规划

### 简历分析

- `POST /resumes/upload`
- `GET /resumes/{resume_id}/analysis`
- `POST /resumes/{resume_id}/questions`

### JD 分析

- `POST /jobs/analyze`
- `GET /jobs/{job_id}/learning-path`

### AI Mock Interview

- `POST /interviews`
- `POST /interviews/{interview_id}/messages`
- `POST /interviews/{interview_id}/finish`
- `GET /interviews/{interview_id}/report`

### RAG

- `POST /rag/documents`
- `POST /rag/search`

### 语音

- `POST /voice/asr`
- `POST /voice/tts`
- `WebSocket /voice/interviews/{interview_id}`

