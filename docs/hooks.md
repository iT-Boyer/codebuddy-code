# Hook 参考指南

> **版本要求**：本文档针对 CodeBuddy Code v1.16.0 及以上版本中提供的 Claude Code Hooks 兼容实现。
> **功能状态**：Hook 功能当前处于 **Beta** 阶段，接口和行为可能在未来版本中调整。

Hook（钩子）允许你在 CodeBuddy Code 的会话生命周期内插入自定义脚本或命令，实现自动化校验、环境初始化、合规检查等高级能力。我们的实现完全兼容 Claude Code Hooks 规范，支持相同的事件类型、输入输出结构以及安全特性。

---

## 目录

- [功能概览](#功能概览)
- [配置文件位置](#配置文件位置)
- [事件类型](#事件类型)
- [Hook 结构](#hook-结构)
- [输入数据结构](#输入数据结构)
- [输出与决策控制](#输出与决策控制)
- [超时、并发与去重](#超时并发与去重)
- [安全须知](#安全须知)
- [调试与排错](#调试与排错)
- [MCP 工具命名](#mcp-工具命名)

---

## 功能概览

- 完整支持 Claude Code Hooks 九大事件：`PreToolUse`、`PostToolUse`、`Notification`、`UserPromptSubmit`、`Stop`、`SubagentStop`、`PreCompact`、`SessionStart`、`SessionEnd`。
- 支持基于正则表达式的 matcher，可按工具名称或事件上下文筛选执行。
- 自动注入 `session_id`、会话转录文件、当前工作目录等上下文信息。
- 支持退出码与 JSON 输出双模式，完全复刻 Claude Code 的决策语义。
- 支持 CLI `/hooks` 面板进行图形化配置，所有外部修改需在面板审核后生效，保障安全。
- 钩子脚本在 60 秒超时后自动终止，不影响其他 hook 执行。

---

## 配置文件位置

设置项 `hooks` 存储于标准的 CodeBuddy 设置文件中：

| 作用域 | 文件路径 | 说明 |
| --- | --- | --- |
| 用户级 | `~/.codebuddy/settings.json` | 适用于所有项目 |
| 项目级 | `<项目根>/.codebuddy/settings.json` | 对项目成员共享的配置 |
| 项目本地 | `<项目根>/.codebuddy/settings.local.json` | 本地未提交配置 |
| 企业策略 | 集成发布的策略文件 | 受企业统一管理 |

### Hooks 配置合并策略

当在多个层级配置 hooks 时,系统会按照以下规则进行智能合并:

- **按事件类型分组**: 同一事件类型(如 `PreToolUse`)的 hooks 配置会从所有层级收集
- **按 matcher 合并**: 相同 matcher 的配置会合并其 hooks 数组
- **累加式执行**: 最终会执行所有层级中匹配的 hook 命令(去重后)

**示例**:

用户级配置 (`~/.codebuddy/settings.json`):
```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write",
        "hooks": [{"type": "command", "command": "/usr/local/bin/global-audit.sh"}]
      }
    ]
  }
}
```

项目级配置 (`<项目根>/.codebuddy/settings.json`):
```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write",
        "hooks": [{"type": "command", "command": "./hooks/project-lint.sh"}]
      }
    ]
  }
}
```

**合并结果**: 执行 `Write` 工具前,会依次运行 `global-audit.sh` 和 `project-lint.sh` 两个脚本。

> **提示**:请始终通过 `/hooks` 面板完成新增或修改。直接编辑 JSON 文件需要重新进入面板确认,系统会在面板中提示"外部修改待审核"。

---

## 事件类型

| 事件 | 触发时机 | matcher 字段 | 典型场景 |
| --- | --- | --- | --- |
| `PreToolUse` | 工具执行前 | 支持（工具名） | 校验命令、二次审批、日志记录 |
| `PostToolUse` | 工具成功执行后 | 支持 | 自动格式化、补充上下文 |
| `Notification` | 权限请求或 60 秒无输入提醒 | 不支持 | 桌面提示、IM 通知 |
| `UserPromptSubmit` | 用户提交消息时<br/>**注：不包括内部命令** | 不支持 | 内容审查、上下文注入 |
| `Stop` | 主代理响应结束时 | 不支持 | 要求继续执行、追加提醒 |
| `SubagentStop` | 子代理（TaskTool）结束时 | 不支持 | 子任务继续执行或补充说明 |
| `PreCompact` | 执行上下文压缩前 | 支持（`manual`/`auto`） | 保留关键信息、防止压缩 |
| `SessionStart` | 会话创建或恢复时 | 支持（`startup`/`resume`/`clear`/`compact`） | 环境初始化、变量注入 |
| `SessionEnd` | 会话结束时 | 支持（`clear`/`logout`/`prompt_input_exit`/`other`） | 清理资源、持久化日志 |

---

## Hook 结构

Settings 文件中的 `hooks` 字段以事件名作为顶级键：

```json
{
  "hooks": {
    "PreToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [
          {
            "type": "command",
            "command": "$CODEBUDDY_CODE_PROJECT_DIR/.codebuddy/hooks/pre-commit.sh",
            "timeout": 30
          }
        ]
      },
      {
        "matcher": "*",
        "hooks": [
          {
            "type": "command",
            "command": "/usr/local/bin/audit-all-tools.sh"
          }
        ]
      }
    ],
    "UserPromptSubmit": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "/usr/local/bin/prompt-guard.py"
          }
        ]
      }
    ]
  }
}
```

- `matcher`：可选。`PreToolUse`/`PostToolUse` 对应工具名匹配，`PreCompact` 对应 `manual`/`auto`，`SessionStart` 等事件对应表格中列出的字段。使用 `*` 匹配所有工具/事件（与空字符串 `""` 或不设置 `matcher` 效果相同）。
- `hooks`：数组，允许并行执行多个命令。
  - `type`：目前仅支持 `command`。
  - `command`：Shell 命令，建议使用完整路径或环境变量。
  - `timeout`：可选，单位秒。默认 60 秒。

> **脚本路径推荐写法**：使用 `CODEBUDDY_CODE_PROJECT_DIR` 或者 `$CLAUDE_PROJECT_DIR` 引用项目根目录内的脚本，以保证跨环境一致性。

---

## 输入数据结构

每次执行会向命令的 **stdin** 写入 JSON。所有事件均包含以下公共字段：

```json
{
  "session_id": "<UUID>",
  "transcript_path": "/Users/.../.codebuddy/projects/.../session.jsonl",
  "cwd": "/Users/.../workspace/genie/packages/agent-cli",
  "hook_event_name": "PreToolUse"
}
```

### 各事件补充字段

- **PreToolUse**：`tool_name`、`tool_input`（结构与具体工具一致）。
- **PostToolUse**：额外包含 `tool_response`。
- **Notification**：包含 `message`。
- **UserPromptSubmit**：包含用户提交的 `prompt`。**注意：内部命令消息不会触发此事件**。
- **Stop/SubagentStop**：包含 `stop_hook_active` 表示是否已因 hook 继续执行。
- **PreCompact**：包含 `trigger`、`custom_instructions`。
- **SessionStart**：包含 `source`。
- **SessionEnd**：包含 `reason`。

---

## 输出与决策控制

Hook 可以通过退出码或向 stdout 输出 JSON 控制系统行为：

### 退出码语义

| 退出码 | 含义 |
| --- | --- |
| `0` | 成功。`stdout` 在 Ctrl+R 展开中可见；对于 `UserPromptSubmit` 与 `SessionStart`，stdout 会自动注入对话上下文。 |
| `2` | 阻塞操作。错误信息（stderr）自动传递给 CodeBuddy Code 处理，具体行为见事件描述。 |
| 其他 | 非阻塞错误。stderr 显示给用户，但流程继续。 |

### JSON 输出模板

```json
{
  "continue": true,
  "stopReason": "自定义提示",
  "suppressOutput": false,
  "systemMessage": "警告信息",
  "hookSpecificOutput": {
    "hookEventName": "PreToolUse",
    "permissionDecision": "allow",
    "permissionDecisionReason": "无需人工确认"
  }
}
```

#### 事件特定字段

| 事件 | 支持的 `hookSpecificOutput` 字段 | 说明 |
| --- | --- | --- |
| `PreToolUse` | `permissionDecision`: `allow` / `deny` / `ask`<br>`permissionDecisionReason` | 控制是否自动批准、阻止或继续询问。
| `PostToolUse` | `additionalContext` | 向 CodeBuddy Code 追加上下文反馈。
| `UserPromptSubmit` | `decision`: `block`<br>`reason` | 阻止处理提示词时需提供理由。
| `Stop`/`SubagentStop` | `decision`: `block`<br>`reason` | 阻止代理结束，要求继续执行。
| `SessionStart` | `additionalContext` | 将字符串注入首条用户消息。

---

## 超时、并发与去重

- **超时**：默认 60 秒，可通过 `timeout` 单独配置。超时仅终止该 command，其余 hook 不受影响。
- **并发**：同一事件下匹配到的多个命令会并行执行。
- **去重**：相同的 `command + timeout` 组合只执行一次，避免重复运行。

---

## 安全须知

Hooks 拥有与当前用户相同的权限，务必谨慎：

- 脚本必须在受信任环境内审查后再启用。
- 使用绝对路径或 `CODEBUDDY_CODE_PROJECT_DIR` 或者 `$CLAUDE_PROJECT_DIR`，防止路径劫持。
- 对外部输入进行校验，避免命令注入。
- 利用 `/hooks` 面板可视化确认变更，防止恶意配置立即生效。
- 针对敏感文件（密钥、`.git/` 等）应在 hook 中显式阻断写入。

---

## 调试与排错

- 运行 `codebuddy --debug` 查看 hook 执行细节。
- `/hooks` 面板可快速检查当前生效配置。
- 常见问题：
  - JSON 字符串未转义（请使用 `\"`）。
  - `matcher` 未正确匹配到工具。
  - 脚本无执行权限或路径错误。
- 所有 hook 进度与结果会在 Ctrl+R 展开区显示，失败时附带 stderr。

---

## MCP 工具命名

通过 MCP 模型上下文协议注册的工具会以 `mcp__<server>__<tool>` 形式出现，例如：

- `mcp__filesystem__read_file`
- `mcp__github__search_repositories`

可以在 `matcher` 中使用正则批量匹配：

```json
{
  "matcher": "mcp__filesystem__.*",
  "hooks": [ { "type": "command", "command": "/path/to/audit-file.py" } ]
}
```

---

通过本文档，你可以快速了解 CodeBuddy Code 中的 Hook 机制及其配置方式。若需快速实践示例，请继续阅读 [Hook 快速上手教程](./hooks-guide.md)。
