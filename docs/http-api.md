# CodeBuddy Code HTTP API 完整文档

本文档提供了 CodeBuddy Code HTTP 服务的完整接口文档。当使用 `--serve` 参数启动时，可以通过这些 API 与 CodeBuddy Code 进行交互。

## 启动 HTTP 服务

```bash
codebuddy --serve [--port PORT] [--host HOST]
```

- `--port`：指定服务端口，默认为随机可用端口
- `--host`：指定服务监听地址，默认为 `127.0.0.1`

服务启动后会在控制台显示服务端点地址，例如：`http://127.0.0.1:3000`

### 网络监听地址说明

默认情况下，HTTP 服务绑定在 `127.0.0.1`（本地回环地址），**只能从本机访问**。如果需要从局域网内其他设备（如手机、其他电脑）访问，必须通过 `--host` 参数指定绑定地址：

```bash
# 监听所有网络接口（允许局域网访问）
codebuddy --serve --host 0.0.0.0 --port 8080

# 绑定到指定网络接口
codebuddy --serve --host 192.168.1.100 --port 8080
```

**安全说明：**

- 当 `--host` 设置为非回环地址（非 `127.0.0.1` / `::1`）时，服务会**自动强制开启密码认证**，防止未授权访问
- 密码会在启动时输出到控制台，也可通过环境变量 `CODEBUDDY_GATEWAY_AUTH=none` 关闭认证（不推荐）
- 本地回环地址（`127.0.0.1`、`::1`、`::ffff:127.0.0.1`）的请求免认证
- 服务不支持 HTTPS，如需加密传输，建议通过反向代理（Nginx、Caddy）或 Cloudflare Tunnel 实现

> **常见问题**：使用局域网 IP 访问时浏览器报 `ERR_EMPTY_RESPONSE`，通常是因为服务监听在 `127.0.0.1` 而未绑定到 `0.0.0.0`。详见 [故障排查](troubleshooting.md#serve-模式网络访问问题)。

## API 基础信息

- **Base URL**: `http://127.0.0.1:{PORT}`
- **Content-Type**: `application/json`
- **HTTP Method**：主要使用 `POST` 方法,OAuth 回调使用 `GET`
- **响应格式**: JSON 或 HTML（OAuth 回调）
- **自定义请求头**：在 HTTP 请求中添加自定义请求头（非标准 HTTP 头）将被转发到模型服务，用于扩展功能和集成

## API 端点列表

### 1. Agent 接口

#### 运行 Agent
```http
POST /agent
```

**请求体：**
```json
{
  "prompt": "string",
  "debug": "boolean | string",
  "verbose": "boolean",
  "print": "boolean",
  "outputFormat": "text | json | stream-json",
  "inputFormat": "text | stream-json",
  "dangerouslySkipPermissions": "boolean",
  "permissionMode": "acceptEdits | bypassPermissions | default | plan",
  "allowedTools": ["string"],
  "disallowedTools": ["string"],
  "mcpConfig": "string",
  "continue": "boolean",
  "resume": "string",
  "model": "string",
  "fallbackModel": "string",
  "addDir": ["string"],
  "ide": "boolean",
  "strictMcpConfig": "boolean",
  "sessionId": "string"
}
```

**响应：** 根据 `outputFormat` 参数返回不同格式：

**text** （默认）：返回纯文本响应
```
Content-Type: text/plain

Here is the generated code for your Express.js server:

const express = require('express');
const app = express();
// ... 其他代码
```

**json**：返回 JSON 格式的完整结果
```json
{
  "output": "Here is the generated code for your Express.js server:\n\nconst express = require('express');\nconst app = express();\n// ... 其他代码",
  "usage": {
    "inputTokens": 100,
    "outputTokens": 200,
    "totalTokens": 300
  },
  "model": "gpt-5"
}
```

**stream-json**：返回 Server-Sent Events 流式响应
```
Content-Type: text/event-stream

event: next
data: {"type": "system", "subtype": "init", "session_id": "abc123", ...}

event: next  
data: {"type": "assistant", "message": {"content": [{"type": "text", "text": "I'll help you create..."}]}}

event: done
data: {}
```

**描述：** 执行 AI Agent 请求，支持所有 CLI 参数作为请求参数

**自定义请求头处理：**
- 在 HTTP 请求中传递的任何非标准 HTTP 头都会被保留
- 标准 HTTP 头（如 `Host`, `User-Agent`, `Content-Type` 等）会被过滤出去
- 保留的自定义头会优先级最高地转发给模型服务请求
- 示例：
```bash
curl -X POST http://127.0.0.1:3000/agent \
  -H "Content-Type: application/json" \
  -H "X-Custom-Header: custom-value" \
  -H "X-API-Version: v2" \
  -d '{"prompt": "Say hello"}'
```
在上述请求中，`X-Custom-Header` 和 `X-API-Version` 会被转发到模型服务。

---

### 2. 配置管理接口

#### 设置配置项
```http
POST /config/set
```

**请求体：**
```json
{
  "key": "theme",
  "value": "dark",
  "global": false
}
```

**响应：** 无内容 （204 No Content)

**描述：** 设置指定配置项的值

#### 获取配置项
```http
POST /config/get
```

**请求体：**
```json
{
  "key": "theme",
  "global": false
}
```

**响应：** 配置项的值 （类型根据配置项而定）
```json
"dark"
```

#### 添加到配置项（数组类型）
```http
POST /config/add
```

**请求体：**
```json
{
  "key": "array_config_key",
  "values": ["value1", "value2"],
  "global": false
}
```

**响应：** 无内容 （204 No Content)

#### 从配置项移除（数组类型）
```http
POST /config/remove
```

**请求体：**
```json
{
  "key": "array_config_key",
  "values": ["value1", "value2"],
  "global": false
}
```

**响应：** 无内容 （204 No Content)

#### 列出所有配置
```http
POST /config/list
```

**请求体：**
```json
{
  "global": false
}
```

**响应：**
```json
{
  "theme": "dark",
  "model": "gpt-5",
  "permissions": {}
}
```

---

### 3. MCP (Model Context Protocol) 接口

#### 添加 MCP 服务器
```http
POST /mcp/add
```

**请求体：**
```json
{
  "name": "server_name",
  "commandOrUrl": "command-or-url",
  "transport": "stdio|sse|http",
  "scope": "local|project|user",
  "args": ["arg1", "arg2"],
  "env": ["KEY1=value1", "KEY2=value2"],
  "header": ["Header1: Value1"],
  "description": "Server description"
}
```

**响应：** 无内容 （204 No Content)

#### 移除 MCP 服务器
```http
POST /mcp/remove
```

**请求体：**
```json
{
  "name": "server_name",
  "scope": "local|project|user"
}
```

**响应：** 无内容 （204 No Content)

#### 获取 MCP 服务器信息
```http
POST /mcp/get
```

**请求体：**
```json
{
  "name": "server_name",
  "scope": "local|project|user"
}
```

**响应：** 无内容 （在控制台输出服务器信息）

#### 列出 MCP 服务器
```http
POST /mcp/list
```

**请求体：**
```json
{
  "scope": "local|project|user"
}
```

**响应：** 无内容 （在控制台输出服务器列表）

#### 更新 MCP 服务器
```http
POST /mcp/update
```

**请求体：**
```json
{
  "name": "server_name",
  "scope": "local|project|user",
  "commandOrUrl": "new-command-or-url",
  "transport": "stdio|sse|http",
  "args": ["new_arg1", "new_arg2"],
  "env": ["NEW_KEY=value"],
  "header": ["New-Header: Value"],
  "description": "Updated description"
}
```

**响应：** 无内容 （204 No Content)

#### 通过 JSON 添加 MCP 服务器
```http
POST /mcp/add-json
```

**请求体：**
```json
{
  "name": "server_name",
  "scope": "local|project|user",
  "json": {
    "transport": "stdio",
    "command": "command",
    "args": ["arg1"],
    "env": {"KEY": "value"},
    "headers": {"Header": "Value"},
    "description": "Description"
  }
}
```

**响应：** 无内容 （204 No Content)

#### 列出 MCP 工具
```http
POST /mcp/listTools
```

**请求体：**
```json
{
  "name": "server_name",
  "scope": "local|project|user"
}
```

**响应：**
```json
[
  {
    "name": "tool_name",
    "description": "Tool description",
    "inputSchema": {}
  }
]
```

#### 获取 MCP 位置信息
```http
POST /mcp/getLocations
```

**响应：**
```json
[
  {
    "scope": "local",
    "path": "/path/to/mcp/config"
  }
]
```

#### 启动 OAuth 认证
```http
POST /mcp/startOAuth
```

**请求体：**
```json
{
  "name": "server_name",
  "scope": "local|project|user"
}
```

**响应：**
```json
{
  "authorizationUrl": "https://example.com/oauth/authorize"
}
```

#### 检查 OAuth 令牌
```http
POST /mcp/checkOAuthTokens
```

**请求体：**
```json
{
  "name": "server_name",
  "scope": "local|project|user"
}
```

**响应：**
```json
{
  "hasValidTokens": true
}
```

#### 使 OAuth 令牌失效
```http
POST /mcp/invalidateOAuth
```

**请求体：**
```json
{
  "name": "server_name",
  "scope": "local|project|user",
  "credentialScope": "all|client|tokens|verifier"
}
```

**响应：** 无内容 （204 No Content)

---

### 4. MCP OAuth 回调接口

#### OAuth 回调处理
```http
GET /mcp/oauth/callback?code={code}&state={state}
```

**查询参数：**
- `code`: OAuth 授权码
- `state`: OAuth 状态参数
- `error`：错误代码（可选）
- `error_description`：错误描述（可选）

**响应：** HTML 页面显示认证结果

**描述：** 处理 OAuth 认证服务器的回调请求，用于 MCP 服务器的 OAuth 认证流程

---

### 5. Doctor 诊断接口

#### 运行诊断
```http
POST /doctor
```

**响应：** 无内容 （在控制台输出诊断信息）

**描述：** 运行系统诊断，显示环境信息、配置状态和潜在问题

---

### 6. Update 更新接口

#### 检查并执行更新
```http
POST /update
```

**响应：** 无内容 （在控制台输出更新信息）

**描述：** 检查新版本并执行自动更新

---

## 架构说明

HTTP 服务提供以下功能模块：

- **Agent 执行** (`/agent`) - AI Agent 交互
- **配置管理** (`/config`) - 系统配置操作  
- **MCP 管理** (`/mcp`) - MCP 服务器管理
- **OAuth 认证** (`/mcp/oauth`) - MCP OAuth 流程
- **系统诊断** (`/doctor`) - 环境检查
- **版本更新** (`/update`) - 自动更新

**注意：** 沙箱管理功能仅适用于 CLI 模式，不支持 HTTP API。

## 通用响应格式

### 成功响应
大部分接口成功时返回数据或无内容（204 No Content）

### 错误响应
```json
{
  "error": {
    "code": "ERROR_CODE",
    "message": "Error description",
    "details": {}
  }
}
```

## 使用示例

### 基本 Agent 调用
```bash
curl -X POST http://127.0.0.1:3000/agent \
  -H "Content-Type: application/json" \
  -d '{"prompt": "创建一个简单的 Express.js 服务器"}'
```

### 带参数的 Agent 调用
```bash
curl -X POST http://127.0.0.1:3000/agent \
  -H "Content-Type: application/json" \
  -d '{
    "prompt": "分析代码性能",
    "model": "claude-3-5-sonnet-20241022",
    "permissionMode": "plan",
    "allowedTools": ["Read", "Grep"]
  }'
```

### 配置管理
```bash
# 设置配置
curl -X POST http://127.0.0.1:3000/config/set \
  -H "Content-Type: application/json" \
  -d '{"key": "theme", "value": "dark", "global": false}'

# 获取配置
curl -X POST http://127.0.0.1:3000/config/get \
  -H "Content-Type: application/json" \
  -d '{"key": "theme", "global": false}'
```

### MCP 服务器管理
```bash
# 添加 MCP 服务器
curl -X POST http://127.0.0.1:3000/mcp/add \
  -H "Content-Type: application/json" \
  -d '{
    "name": "my-server",
    "commandOrUrl": "node server.js",
    "transport": "stdio",
    "scope": "local"
  }'

# 列出 MCP 服务器
curl -X POST http://127.0.0.1:3000/mcp/list \
  -H "Content-Type: application/json" \
  -d '{"scope": "local"}'
```

## 注意事项

1. **服务生命周期**: HTTP 服务仅在 `codebuddy --serve` 进程运行期间可用
2. **端口冲突**：如果指定端口被占用，服务启动会失败
3. **权限控制**：当 `--host` 设置为非回环地址时会自动启用密码认证；本地回环地址（`127.0.0.1`）请求免认证
4. **并发限制**: Agent 接口可能会因为模型调用限制而有并发约束
5. **状态管理**：某些操作（如沙箱管理）依赖于服务端的状态存储
6. **错误处理**：客户端应该实现适当的错误处理和重试机制
7. **OAuth 流程**: MCP OAuth 认证需要浏览器支持，回调地址为 `/mcp/oauth/callback`

## 更多信息

- [主文档](README.md)
- [CLI 参考手册](cli-reference.md)
- [配置指南](settings.md)
- [MCP 集成指南](mcp.md)
- [沙箱使用指南](sandbox.md) （仅限 CLI 模式）
