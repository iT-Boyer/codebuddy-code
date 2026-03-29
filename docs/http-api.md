# CodeBuddy Code HTTP API <sup>Beta</sup>

> **Beta**: 此 API 处于 Beta 阶段，接口可能会有调整。欢迎反馈意见。

CodeBuddy Code 提供两套公开接口，面向开发者构建 Agent 应用：

- **REST API** (`/api/v1/*`) — 无状态 HTTP 请求/响应，适合 Webhook 接入、管理操作、简单查询
- **ACP** (`/api/v1/acp`) — 有状态流式协议（JSON-RPC over SSE），适合构建完整 Agent 客户端应用

## 快速开始

### 启动 HTTP 服务

```bash
codebuddy --serve --port 8080 --session-id my-session
```

### API 文档（Swagger UI）

服务启动后访问：

- **交互式文档**: `http://127.0.0.1:8080/api/docs`
- **OpenAPI 规范**: `http://127.0.0.1:8080/api/openapi.json`

Swagger UI 提供所有公开端点的交互式测试界面。

### 验证服务正常

```bash
curl http://127.0.0.1:8080/api/v1/health
# {"data":{"status":"ok","uptime":12.3,"platforms":["generic","wecom","wechat-kf"]}}
```

## API 分层

| 层级 | 路由前缀 | 兼容性承诺 | 说明 |
|------|---------|-----------|------|
| **公开 REST API** | `/api/v1/*` | 语义化版本，不做破坏性变更 | 本文档覆盖的内容 |
| **公开 ACP 协议** | `/api/v1/acp` | 遵循 ACP 规范 | 完整对话能力，参见 [ACP 文档](https://agentclientprotocol.com) |
| **内部 RPC** | `/internal/*` | 不保证兼容性 | CLI 内部使用，不对外开放 |

## 认证

支持两种模式（环境变量 `CODEBUDDY_GATEWAY_AUTH` 控制）：

| 模式 | 值 | 说明 |
|------|---|------|
| 无认证 | `none`（默认） | 本地开发用，不需要认证 |
| 密码认证 | `password` | 远程访问时自动开启 |

密码认证支持以下方式（任一通过即可）：

```bash
# Bearer Token
curl -H "Authorization: Bearer YOUR_PASSWORD" http://host:port/api/v1/sessions

# URL 参数
curl http://host:port/api/v1/sessions?password=YOUR_PASSWORD
```

## 响应格式

所有 `/api/v1/*` 端点使用统一的信封格式：

```jsonc
// 成功
{
    "data": { ... }
}

// 错误
{
    "error": {
        "code": "AUTH_REQUIRED",      // 机器可读错误码
        "message": "Authentication required"  // 人类可读描述
    }
}
```

## 端点概览

### 系统

| 方法 | 端点 | 说明 |
|------|------|------|
| GET | `/api/v1/health` | 健康检查 |
| GET | `/api/v1/info` | 环境信息（版本、OS、CWD 等） |

### 认证

| 方法 | 端点 | 说明 |
|------|------|------|
| GET | `/api/v1/auth/status` | 获取认证状态 |
| POST | `/api/v1/auth/login` | 密码登录，返回 token |

### Runs（Agent 执行）

| 方法 | 端点 | 说明 |
|------|------|------|
| POST | `/api/v1/runs` | 发起 Agent 执行（异步，返回 runId） |
| GET | `/api/v1/runs/:runId` | 查询执行状态 |
| GET | `/api/v1/runs/:runId/stream` | SSE 流式获取执行结果 |
| POST | `/api/v1/runs/:runId/cancel` | 取消执行 |

### Webhooks（第三方平台接入）

| 方法 | 端点 | 说明 |
|------|------|------|
| GET | `/api/v1/webhooks/:platform` | 平台 URL 验证（企微等） |
| POST | `/api/v1/webhooks/:platform` | 平台消息 Webhook 入口 |

支持的平台：`generic`、`wecom`（企业微信）、`wechat-kf`（微信客服）

### 会话

| 方法 | 端点 | 说明 |
|------|------|------|
| GET | `/api/v1/sessions` | 获取会话列表 |
| DELETE | `/api/v1/sessions/:id` | 删除会话 |
| POST | `/api/v1/sessions/:id/rename` | 重命名会话 |

### PTY（终端）

| 方法 | 端点 | 说明 |
|------|------|------|
| POST | `/api/v1/pty` | 创建 PTY 会话 |
| GET | `/api/v1/pty` | 列出 PTY 会话 |
| GET | `/api/v1/pty/:id` | 查询 PTY 会话 |
| DELETE | `/api/v1/pty/:id` | 销毁 PTY 会话 |
| WebSocket | `/api/v1/pty/:id/ws` | PTY 双向数据传输 |

### 实例

| 方法 | 端点 | 说明 |
|------|------|------|
| GET | `/api/v1/instances` | 获取实例列表 |
| POST | `/api/v1/instances` | 添加远程实例 |
| DELETE | `/api/v1/instances/:id` | 删除实例 |

### Channels（远程控制）

| 方法 | 端点 | 说明 |
|------|------|------|
| GET | `/api/v1/channels` | 获取客户端列表 |
| POST | `/api/v1/channels/:type/:id/start` | 启动客户端 |
| POST | `/api/v1/channels/:type/:id/stop` | 停止客户端 |
| POST | `/api/v1/channels/wechat` | 创建微信实例 |
| POST | `/api/v1/channels/wecom` | 创建企微实例 |

### 工作区

| 方法 | 端点 | 说明 |
|------|------|------|
| GET | `/api/v1/workspace/browse` | 浏览目录 |
| POST | `/api/v1/workspace/switch` | 切换工作目录 |

### 文件

| 方法 | 端点 | 说明 |
|------|------|------|
| GET | `/api/v1/files?path=...` | 本地图片文件服务 |
| GET | `/api/v1/files/suggest?query=...` | 文件路径补全 |

### ACP（Agent Client Protocol）

| 方法 | 端点 | 说明 |
|------|------|------|
| POST | `/api/v1/acp/connect` | 建立 ACP 连接，返回 connectionId 和 sessionToken |
| GET | `/api/v1/acp` | SSE 通知订阅（需要 acp-connection-id Header） |
| POST | `/api/v1/acp` | 发送 JSON-RPC 请求（newSession、prompt、cancelRun 等） |
| DELETE | `/api/v1/acp` | 断开连接 |

### 任务模板

| 方法 | 端点 | 说明 |
|------|------|------|
| GET | `/api/v1/tasks/templates` | 获取任务模板 |
| POST | `/api/v1/tasks/templates/refresh` | 刷新（触发 AI 推荐） |

## 使用示例

### 健康检查

```bash
curl http://127.0.0.1:8080/api/v1/health
```

### 发起 Agent 执行

```bash
# 发送消息
curl -X POST http://127.0.0.1:8080/api/v1/runs \
  -H "Content-Type: application/json" \
  -d '{"text": "帮我分析代码性能", "sender": {"id": "dev", "name": "Developer"}}'

# 响应: {"data": {"runId": "uuid-xxx", "status": "accepted"}}

# 通过 SSE 流获取结果
curl http://127.0.0.1:8080/api/v1/runs/uuid-xxx/stream
```

### PTY 终端管理

```bash
# 创建终端
curl -X POST http://127.0.0.1:8080/api/v1/pty \
  -H "Content-Type: application/json" \
  -d '{"cols": 120, "rows": 40}'

# 列出终端
curl http://127.0.0.1:8080/api/v1/pty

# 销毁终端
curl -X DELETE http://127.0.0.1:8080/api/v1/pty/SESSION_ID
```

### 会话管理

```bash
# 获取会话列表
curl http://127.0.0.1:8080/api/v1/sessions

# 重命名会话
curl -X POST http://127.0.0.1:8080/api/v1/sessions/SESSION_ID/rename \
  -H "Content-Type: application/json" \
  -d '{"name": "性能优化讨论"}'
```

## 错误码

| 错误码 | HTTP 状态 | 说明 |
|--------|----------|------|
| `AUTH_REQUIRED` | 401 | 需要认证 |
| `AUTH_INVALID` | 401 | 认证无效 |
| `AUTH_RATE_LIMITED` | 429 | 登录尝试过多 |
| `NOT_FOUND` | 404 | 资源不存在 |
| `BAD_REQUEST` | 400 | 请求参数错误 |
| `RATE_LIMITED` | 429 | 请求频率过高 |
| `INTERNAL_ERROR` | 500 | 服务器内部错误 |
| `SESSION_NOT_FOUND` | 404 | 会话不存在 |
| `SESSION_DELETE_CURRENT` | 400 | 不能删除当前会话 |
| `TERMINAL_NOT_FOUND` | 404 | PTY 不存在 |
| `RUN_NOT_FOUND` | 404 | 执行不存在 |
| `PLATFORM_UNSUPPORTED` | 400 | 不支持的 Webhook 平台 |
| `SIGNATURE_INVALID` | 403 | 签名验证失败 |
