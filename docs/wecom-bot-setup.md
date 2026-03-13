# 远程控制接入配置指南

本文档介绍如何通过 CodeBuddy CLI 的远程控制功能，将 CodeBuddy Agent 接入各类 IM 平台，实现远程消息驱动。

目前支持的接入方式：

- [企业微信 AI Bot（长连接）](#企业微信-ai-bot长连接) — 通过企业微信 AI Bot WebSocket 长连接接入，配置简单，无需公网 IP

---

## 企业微信 AI Bot（长连接）

通过 `/remote-control` 面板接入企业微信 AI Bot。采用 **WebSocket 长连接主动建立**，不需要公网 IP，也不需要 Cloudflare Tunnel 或 Webhook 回调配置。

> 如需通过企业微信自建应用或微信客服接入，请参阅 [gateway-wechat-setup.md](./gateway-wechat-setup.md)。

---

## 前提条件

- 已注册企业微信
- CodeBuddy CLI 已安装并登录

---

## 1. 创建企业微信智能机器人

### 1.1 进入创建页面

打开企业微信客户端，进入「工作台」→「智能机器人」→ 点击创建，选择「手动创建」。

> 如果在工作台中未找到「智能机器人」入口，请将企业微信更新到最新版本。

### 1.2 填写基本信息

填写机器人名称、头像、应用简介等基本信息。

![填写基本信息](./assets/remote-control/wecom_create_bot_1.png)

### 1.3 切换到 API 模式

在页面底部，点击「API 模式创建」切换到 API 模式。

![切换 API 模式](./assets/remote-control/wecom_create_bot_2.png)

![API 模式创建页面](./assets/remote-control/wecom_create_bot_3.png)

### 1.4 获取 Bot ID 和 Secret

切换到 API 模式后，页面会显示「API 配置」区域，选择连接方式为「使用长连接」。

在配置区域中找到并记录以下信息：

- **Bot ID**：机器人的唯一标识（如 `aibVGv7I...`）
- **Secret**：点击「点击获取」获取访问密钥

![API 配置 - 获取 Bot ID 和 Secret](./assets/remote-control/wecom_create_bot_4.png)

> 注意：Secret 仅显示一次，请妥善保存。如遗失可在详情页重新生成。

### 1.5 保存机器人

确认 Bot ID 和 Secret 已记录后，点击页面底部的「保存」按钮完成创建。

---

## 2. 配置环境变量

在启动 CodeBuddy CLI 前，设置以下环境变量：

```bash
export CODEBUDDY_WECOM_BOT_ID="<你的 Bot ID>"
export CODEBUDDY_WECOM_BOT_SECRET="<你的 Bot Secret>"
```

### 可选配置

| 环境变量 | 必填 | 默认值 | 说明 |
|---------|------|--------|------|
| `CODEBUDDY_WECOM_BOT_ID` | 是 | — | AI Bot ID |
| `CODEBUDDY_WECOM_BOT_SECRET` | 是 | — | AI Bot Secret |
| `CODEBUDDY_WECOM_BOT_WS_URL` | 否 | `wss://openws.work.weixin.qq.com` | WebSocket 服务地址（私有化部署时使用） |

---

## 3. 启动连接

### 3.1 启动 CodeBuddy CLI

```bash
codebuddy
```

### 3.2 通过 /remote-control 面板连接

进入交互模式后，执行：

```
/remote-control
```

此命令会打开远程控制面板，列出所有可用的连接方式。使用上下方向键选择 `wecom-bot`，按 Enter 发起连接：

```
Remote Control

  Select a client to connect or disconnect.

  1. • wecom-bot  [disconnected]  (Enter to connect)
  2. Cancel
```

连接成功后面板会自动关闭。如果环境变量未配置，面板会停留并显示具体的错误信息，例如：

```
Error: WeChat Work AI Bot is not configured. Missing environment variables: CODEBUDDY_WECOM_BOT_ID, CODEBUDDY_WECOM_BOT_SECRET
```

再次执行 `/remote-control` 可查看连接状态（`connected` 表示已连接），或选择对应条目断开连接。

---

## 4. /remote-control 面板说明

`/remote-control` 打开交互式面板，支持以下操作：

| 操作 | 说明 |
|------|------|
| 上下方向键 / `j` `k` | 选择客户端条目 |
| Enter | 连接（`disconnected` 状态）或断开（`connected`/`connecting` 状态） |
| Esc | 退出面板（操作进行中时不响应） |

---

## 5. 验证接入

连接建立后，可通过以下方式与 Bot 交互：

**方式一：直接对话**

1. 打开企业微信客户端（桌面端或移动端）
2. 在消息列表中找到你创建的机器人
3. 直接发送消息（如「你好」），确认 Bot 有回复

**方式二：群会话中 @Bot**

1. 将机器人添加到群聊中
2. 在群会话中通过 @机器人名称 发送消息
3. Bot 会响应被 @ 的消息

---

## 6. 工作原理

```
企业微信用户发送消息
        ↓
企业微信服务器 (wss://openws.work.weixin.qq.com)
        ↓ WebSocket 长连接推送
CodeBuddy CLI (WecomBotClient)
        ↓
CodeBuddy Agent 处理消息，生成回复
        ↓
通过同一 WebSocket 连接回复消息
        ↓
企业微信用户收到 Bot 回复
```

- **连接方式**：WebSocket 长连接，CLI 主动连接到企业微信服务器，无需公网 IP
- **认证方式**：启动时发送 `aibot_subscribe` 帧，携带 `bot_id` + `secret` 完成鉴权
- **消息接收**：服务器通过 `aibot_msg_callback` 帧推送用户消息
- **消息回复**：通过 `aibot_respond_msg` 帧以流式方式返回 Agent 回复
- **心跳保活**：每 30 秒发送一次 `ping` 帧保持连接活跃
- **自动重连**：连接断开后按指数退避策略自动重连（最长 60 秒）

---

## 7. 与 /gateway 方案的对比

| 对比项 | `/wecom-bot`（AI Bot 长连接） | `/gateway`（Webhook 回调） |
|-------|--------------------------|------------------------|
| 连接方式 | CLI 主动建立 WebSocket 长连接 | 企业微信推送 HTTP 回调 |
| 网络要求 | 无需公网 IP | 企业微信自建应用方式需要公网固定 IP |
| 配置复杂度 | 简单，仅需 2 个环境变量 | 较复杂，需配置回调 URL 和签名验证 |
| 启动方式 | 执行 `/remote-control` 选择 `wecom-bot` | 执行 `/gateway` 启动 |
| 适用场景 | 企业微信 AI Bot 场景 | 企业微信自建应用 / 微信客服场景 |
| 消息通道 | WebSocket 长连接实时推送 | HTTP 回调 + Tunnel 转发 |

---

## 常见问题

### 环境变量未配置时的提示

如果未设置必需的环境变量，在 `/remote-control` 面板中选择 `wecom-bot` 后，面板会停留并显示错误：

```
Error: WeChat Work AI Bot is not configured. Missing environment variables: CODEBUDDY_WECOM_BOT_ID, CODEBUDDY_WECOM_BOT_SECRET
```

配置好环境变量后重新选择即可。

### 连接失败

- 确认 `CODEBUDDY_WECOM_BOT_ID` 和 `CODEBUDDY_WECOM_BOT_SECRET` 填写正确
- 确认 AI Bot 应用状态正常（未被停用）
- 检查网络是否可以访问 `wss://openws.work.weixin.qq.com`
- 查看 CLI 终端输出的错误日志

### CLI 重启后需要重新连接

`/remote-control` 连接状态不会持久化。每次重启 CodeBuddy CLI 后，需要重新执行 `/remote-control` 并选择 `wecom-bot` 建立连接。

如需每次启动自动连接，可将环境变量和启动命令写入 shell 启动脚本：

```bash
# ~/.zshrc 或 ~/.bashrc
export CODEBUDDY_WECOM_BOT_ID="<你的 Bot ID>"
export CODEBUDDY_WECOM_BOT_SECRET="<你的 Bot Secret>"
```

### 消息无响应

- 执行 `/remote-control` 确认 `wecom-bot` 状态为 `connected`
- 如状态为 `disconnected`，选择 `wecom-bot` 重新连接
- 检查 CLI 终端日志是否有错误信息
