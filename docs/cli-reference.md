# CLI 参考

CodeBuddy Code 命令行工具的完整参考手册，基于真实命令结构提供准确的使用说明。

> 注意：部分命令为预留占位，当前版本尚未完全实现，调用时会提示不支持。请以 `--help` 实际输出为准。

## 🚀 基本语法

```bash
codebuddy [options] [command] [prompt]
cbc [options] [command] [prompt]
```

CodeBuddy Code 默认启动交互式会话,使用 `-p/--print` 进行非交互式输出。

> **⚠️ 非交互模式关键配置**:
> 
> **`--dangerously-skip-permissions` 是非交互模式的必需参数**
> 
> 在使用 `-p/--print` 参数进行非交互式执行时:
> - ✅ **必须添加** `--dangerously-skip-permissions` 才能执行需要授权的操作
> - ⛔ **否则会被阻止**: 任何文件读写、命令执行、网络请求等操作都会失败
> - 📋 **需要授权的常见操作**:
>   - 文件操作: 读取/编辑/创建文件
>   - 命令执行: 运行 git、npm、测试等命令
>   - 网络请求: API 调用、数据获取
>   - 项目分析: 扫描目录结构、分析依赖
> 
> **为什么这很重要?**
> - 💡 **避免静默失败**: 缺少此参数会导致任务无法完成但可能没有明确错误提示
> - ⚡ **提升成功率**: 90% 的非交互任务都需要工具授权,添加此参数可确保任务顺利执行
> - 🔄 **减少重试成本**: 避免因权限问题导致的重复执行和 Token 浪费
> 
> **安全提示**: 仅在受信任的环境和明确的任务场景下使用此参数。
> 
> **其他说明**:
> - 打印模式下会自动跳过自动更新检查,避免在非交互环境中进行不必要的更新操作。

## 📋 全局选项

### 基础选项
```bash
-V, --version                         输出版本号
-h, --help                            显示帮助信息
-d, --debug [filter]                  启用调试模式，支持可选的类别过滤
                                      (如 "api,hooks" 或 "!statsig,!file") (默认: false)
    --verbose                         启用详细日志输出，将日志级别设置为 debug (默认: false)
-p, --print                           打印响应并退出 (适用于管道) (默认: false)
```

### 输入输出格式  
```bash
--output-format <format>              输出格式 (仅与 --print 配合使用):
                                      "text" (默认), "json" (单个结果),
                                      或 "stream-json" (实时流式)
--input-format <format>               输入格式 (仅与 --print 配合使用):
                                      "text" (默认), 或 "stream-json"
                                      (实时流式输入)
--include-partial-messages            输出模型请求的原始 SSE 增量消息
                                      (仅与 --output-format stream-json 配合使用) (默认: false)
```

> 说明：
> - 使用 `--input-format stream-json` 时，必须配合 `-p/--print` 且建议同时使用 `--output-format stream-json` 以获得对等的流式输入/输出体验。
> - `stream-json` 输入通过标准输入以 JSONL（每行一个完整 JSON 对象）的方式传入，每一行代表一次用户轮次（turn）。

### 会话管理
```bash
-c, --continue                        继续最近的对话 (默认: false)
-r, --resume [sessionId]              恢复对话 - 提供会话ID或交互式选择
    --session-id <uuid>               使用特定的会话ID (必须是有效的UUID)
    --fork-session                    恢复会话时创建新的会话ID而非复用原ID
                                      (需配合 --resume 或 --continue 使用)
    --replay-user-messages            重新发送用户消息历史到stdout进行确认
                                      (仅在 --input-format=stream-json 和
                                      --output-format=stream-json 时生效)
```

### 配置和提示词
```bash
--system-prompt <prompt>              覆盖当前会话的系统提示词
--system-prompt-file <path>           从文件加载系统提示词
--append-system-prompt <prompt>       向系统提示词追加额外内容
--agents <json>                       定义自定义代理的JSON对象
                                      示例: '{"reviewer": {"description": "Reviews code", 
                                      "prompt": "You are a code reviewer"}}'
--settings <file-or-json>             设置JSON文件路径或JSON字符串,用于加载额外配置
--setting-sources <sources>           要加载的配置源列表,逗号分隔
                                      可选值: user, project, local
                                      (默认: user,project,local)
```

### AI 模型选项
```bash
--model <model>                       当前会话的模型。提供模型名称
                                      (如 'gpt-5' 或 'gpt-4')
--fallback-model <model>              当默认模型过载时自动回退到指定模型
                                      (仅与 --print 配合使用)
--max-turns <number>                  限制 Agent 执行轮次
                                      (仅与 --print 配合使用，默认: 500)
```

### 安全和权限
```bash
--dangerously-skip-permissions        绕过所有权限检查。仅推荐用于无网络访问的沙箱
--permission-mode <mode>              权限模式: "acceptEdits", "bypassPermissions", 
                                      "default", "plan"
                                      支持会话级动态管理，UI实时显示当前状态
--allowedTools <tools...>             允许的工具列表 (如 "Bash(git:*) Edit")
--disallowedTools <tools...>          禁止的工具列表 (如 "Bash(git:*) Edit")
--add-dir <directories...>            允许工具访问的额外目录
```

### 网络和请求
```bash
-H, --header <headers...>             自定义HTTP请求头 (格式: "Header-Key: Header-Value")
                                      可多次使用以设置多个请求头
-s, --serve                           启动 HTTP 服务器模式 (非交互式) (默认: false)
    --port <number>                   HTTP 服务器端口 (默认: 自动分配)
    --host <string>                   HTTP 服务器绑定地址 (默认: 127.0.0.1)
```

### 沙箱模式 (Beta)

> ⚠️ **Beta 功能**: Sandbox 功能目前处于 Beta 阶段。
> 📘 **详细文档**: 查看 [Sandbox 沙箱使用指南](./sandbox.md) 获取完整的沙箱使用说明、最佳实践和故障排查。

```bash
--sandbox [url]                       在沙箱中运行 CodeBuddy:
                                      - 不带参数或 "container": 使用容器 (Docker/Podman)
                                      - "seatbelt": 使用 macOS Seatbelt (仅 macOS)
                                      - 提供完整的 E2B API URL: 使用云端沙箱 (如 https://api.e2b.dev)
--sandbox-upload-dir                  上传当前工作目录到沙箱 (仅 E2B) (默认: false)
--sandbox-new                         强制创建新沙箱 (忽略缓存的沙箱) (默认: false)
--sandbox-id <id>                     连接到指定的沙箱 ID 或别名
                                      - 已存在的别名: 自动复用对应的沙箱
                                      - E2B 真实 ID: 直接连接
                                      - 新名称: 创建新沙箱并保存为别名
--sandbox-kill                        退出时终止沙箱 (默认: 保持运行以便复用) (默认: false)
--sandbox-profile <profile>           Seatbelt 配置文件 (仅 Seatbelt):
                                      permissive-open (默认), permissive-closed,
                                      restrictive-open, restrictive-closed
--teleport <value>                    Teleport 模式: 连接到 BGA 后台创建的远程沙箱
                                      格式: session_{cliSessionId}
                                      示例: codebuddy --teleport session_abc123XYZ4567890
                                      - 代码已由 BGA 后台准备,自动使用 root 用户
                                      - 工作目录自动设置为 /workspace/{cliSessionId}
```

#### 沙箱使用示例
```bash
# macOS Seatbelt 沙箱 (轻量快速, 仅 macOS)
codebuddy --sandbox seatbelt "分析这个项目"
codebuddy --sandbox seatbelt --sandbox-profile restrictive-closed "高安全任务"

# 容器沙箱 (Docker/Podman, 自动挂载当前目录)
codebuddy --sandbox "分析这个项目"              # 等价于 --sandbox container
codebuddy --sandbox container "分析这个项目"

# E2B 云端沙箱 (自动复用)
codebuddy --sandbox https://api.e2b.dev "创建 Python web 应用"
codebuddy --sandbox https://api.e2b.dev --sandbox-upload-dir "分析代码"

# 强制创建新沙箱
codebuddy --sandbox --sandbox-new "从头开始"

# 连接到指定沙箱 (真实 ID)
codebuddy --sandbox --sandbox-id sb_abc123 "继续工作"

# 使用别名 (自动创建和复用)
codebuddy --sandbox https://api.e2b.dev --sandbox-id user-123 -p "任务"  # 首次创建
codebuddy --sandbox https://api.e2b.dev --sandbox-id user-123 -p "任务"  # 自动复用

# 退出时清理沙箱
codebuddy --sandbox --sandbox-kill "临时测试"

# Teleport 模式 - 连接到 BGA 后台创建的远程沙箱
codebuddy --teleport session_abc123XYZ4567890 "连接到远程沙箱"

# Teleport 模式 + 自定义请求头
codebuddy --teleport session_abc123XYZ4567890 \
  -H "X-Domain: example.com" \
  -H "X-Enterprise-Id: ent123" \
  "执行任务"
```

#### 沙箱环境变量
```bash
E2B_API_KEY                          E2B API 密钥 (E2B 沙箱必需)
E2B_TEMPLATE                         E2B 模板 ID (默认: base)
CODEBUDDY_SANDBOX_IMAGE              自定义 Docker 镜像 (容器沙箱，默认: node:20-alpine)
```

#### E2B 模板说明

**默认模板（base）**：
- E2B 官方基础镜像
- 启动时自动安装 CodeBuddy CLI
- 包含 Node.js、Python 等常用开发工具

**自定义模板**：
你也可以创建预装 CodeBuddy 的自定义模板以加快启动速度：

```typescript
import { Template } from '@e2b/code-interpreter';

const template = Template()
  .fromNodeImage('20')
  .npmInstall(['@tencent-ai/codebuddy-code'], { g: true })
  .apt(['git', 'python3', 'python3-pip']);  // 添加额外工具

await Template.build(template, { alias: 'my-codebuddy-template' });
```

然后使用：`export E2B_TEMPLATE=my-codebuddy-template`

### MCP 集成
```bash
--mcp-config <fileOrString>           从JSON文件或字符串加载MCP服务器
--strict-mcp-config                   仅使用 --mcp-config 中的MCP服务器，
                                      忽略其他MCP配置 (默认: false)
```

### IDE 集成
```bash
--ide                                 如果有且仅有一个有效IDE可用，
                                      启动时自动连接 (默认: false)
--acp                                 启动 ACP (Agent Client Protocol) 服务器模式
                                      通过 stdin/stdout 与支持 ACP 的 IDE 通信
                                      (默认: false)
```

## 🎯 主要命令

### 交互模式
```bash
# 启动交互式对话
codebuddy

# 指定模型启动
codebuddy --model gpt-5

# 继续最近的对话
codebuddy -c

# 恢复特定会话
codebuddy -r session-id-12345

# 自动连接IDE
codebuddy --ide
```

### 单次执行模式

> **⚠️ 重要**: 以下示例中,凡是涉及文件操作、命令执行的任务,都必须添加 `--dangerously-skip-permissions` 参数!

```bash
# ✅ 纯文本问答(无需授权)
codebuddy -p "解释 React Hooks 的原理"

# ⛔ 代码分析(需要读取文件,必须添加授权参数)
codebuddy -p "分析代码结构" --dangerously-skip-permissions --output-format json

# ⛔ 生成代码(需要写入文件,必须添加授权参数)
codebuddy -p "生成登录组件代码" --dangerously-skip-permissions --output-format stream-json

# ✅ 日志分析(仅分析管道输入的文本,无需文件操作)
cat error.log | codebuddy -p "分析这些错误日志"

# ⛔ 项目级操作(需要扫描文件、执行命令,必须添加授权参数)
codebuddy -p "分析项目依赖并生成报告" --dangerously-skip-permissions

# ⛔ Git 操作(需要执行命令,必须添加授权参数)
git diff | codebuddy -p "生成提交信息" --dangerously-skip-permissions

# ⛔ 测试和构建(需要执行命令,必须添加授权参数)
codebuddy -p "运行测试并修复失败用例" --dangerously-skip-permissions
```

**判断规则**:
- ✅ **无需授权**: 纯粹的知识问答、理论解释、管道文本分析
- ⛔ **必需授权**: 任何涉及文件系统、命令执行、网络请求的操作

### 模型和回退
```bash
# 使用特定模型
codebuddy --model gpt-5 -p "复杂的代码分析任务"

# 设置回退模型
codebuddy --model gpt-5 --fallback-model gpt-4 -p "查询"

# 限制 Agent 执行轮次 (非交互模式)
codebuddy --max-turns 50 -p "快速任务" --dangerously-skip-permissions

# 使用自定义请求头
codebuddy -H "Authorization: Bearer token123" -H "X-Custom-Header: value" -p "查询"
```

### 配置命令 (config)

```bash
# 列出配置(支持)
codebuddy config list

# 获取配置(支持)
codebuddy config get model

# 设置配置(支持,限 keys: permissions, model, env, apiKeyHelper)
codebuddy config set model gpt-5

# 设置全局配置 (-g 或 --global 参数)
codebuddy config set -g alwaysThinkingEnabled true
codebuddy config set --global model gpt-5
```

### MCP 命令 (mcp)

```bash
# 列出 MCP（支持）
codebuddy mcp list

# 其他子命令（帮助可见，但可能因配置缺失而不可用）
codebuddy mcp add <name> <commandOrUrl> [args...]
codebuddy mcp remove <name>
codebuddy mcp get <name>
codebuddy mcp add-json <name> <json>
```

## 🛠️ 实用命令

### HTTP 服务器模式
```bash
# 启动 HTTP 服务器(自动分配端口)
codebuddy --serve

# 指定端口启动服务器
codebuddy --serve --port 3000

# 自定义绑定地址和端口
codebuddy --serve --host 0.0.0.0 --port 8080

# 使用 npm script 启动
npm run serve          # 自动分配端口
npm run serve:port     # 固定 3000 端口
```

### 安装和更新
```bash
# 安装(当前不支持,执行会提示不支持)
codebuddy install [options] [target]

# 检查更新(支持)
codebuddy update

# 从全局npm安装迁移(当前不支持,执行会提示不支持)
codebuddy migrate-installer

# 健康检查(当前不支持,执行会提示不支持)
codebuddy doctor
```

## 🎨 输出格式详解

### text 格式 (默认)
```bash
codebuddy -p "Hello" --output-format text
# 输出: 纯文本响应
```

### json 格式
```bash
codebuddy -p "分析代码" --output-format json
# 输出: {"response": "...", "metadata": {...}}
```

### stream-json 格式
```bash
codebuddy -p "生成长代码" --output-format stream-json
# 输出: 实时流式JSON响应

# 包含原始 SSE 增量消息
codebuddy -p "生成代码" --output-format stream-json --include-partial-messages
# 输出: 包含模型请求的原始增量消息
```

## 📥 输入格式详解

### text 输入 (默认)

在非交互（-p/--print）模式下，从标准输入读取原始文本作为一次性用户输入。适用于单轮任务和常见管道场景。

要点：
- 默认输入格式为 text，可省略 `--input-format text`
- 支持多行文本（整段作为单次请求的输入）
- 可同时提供命令行提示词作为指令，stdin 作为待分析内容
- 需多轮对话或逐条消息时，请改用 `--input-format stream-json`

示例：
```bash
# 直接将一段文本作为输入（单轮）
echo "解释这个函数的作用" | codebuddy -p --output-format text

# 带指令 + 管道文本（指令在参数，内容经 stdin 传入）
cat README.md | codebuddy -p "总结以下文本" --output-format json

# 指定输入格式为 text（等价于默认行为）
cat notes.txt | codebuddy -p --input-format text --output-format stream-json
```

### stream-json 输入

`stream-json` 输入允许在无交互（-p/--print）模式下，通过标准输入持续发送多轮用户消息，而无需反复启动 CLI 进程。输入采用 JSONL 格式：每一行都是一个完整的“用户消息” JSON 对象（与流式输出的消息模式一致）。

必备参数：
- `-p/--print`
- `--input-format stream-json`
- 建议同时使用 `--output-format stream-json`

消息对象示例（每行一条）：
```json
{"type":"user","message":{"role":"user","content":[{"type":"text","text":"解释这段代码"}]}}
```

使用示例：
```bash
# 单条消息（一行一个完整 JSON 对象）
echo '{"type":"user","message":{"role":"user","content":[{"type":"text","text":"解释这段代码"}]}}' \
  | codebuddy -p --input-format stream-json --output-format stream-json

# 单条消息（包含图片）
echo '{"type":"user","message":{"role":"user","content":[{"type":"text","text":"文本提示词，如参考以下图片的文案"},{"type":"image","source":{"type":"base64","media_type":"image/png","data":"原始base64（不含协议前缀）"}}]}}' \
  | codebuddy -p --input-format stream-json --output-format stream-json

# 多轮对话（多行 JSON，对同一进程持续发送）
printf '%s\n' \
  '{"type":"user","message":{"role":"user","content":[{"type":"text","text":"第一问"}]}}' \
  '{"type":"user","message":{"role":"user","content":[{"type":"text","text":"第二问"}]}}' \
  | codebuddy -p --input-format stream-json --output-format stream-json --verbose
```

行为说明：
- 每一行输入被视为同一会话中的一次“用户轮次”。
- 可在模型处理过程中继续追加后续行，实现连续指导。

## 🔒 安全和权限控制

> **⚠️ 非交互模式必读**
> 
> 在使用 `-p/--print` 参数进行单次执行时:
> 
> **必须添加 `--dangerously-skip-permissions` 的情况**(否则操作会被阻止):
> - 📁 读取/编辑/创建任何文件
> - 🔧 执行任何命令(git、npm、测试等)
> - 🌐 发起网络请求
> - 📊 扫描项目结构
> - 🔍 分析本地代码文件
> 
> **无需添加的情况**:
> - 💬 纯文本问答和理论解释
> - 📝 分析通过管道传入的文本内容(不涉及文件系统)
> 
> **最佳实践**: 在非交互模式下,除非确定任务只是纯粹的文本处理,否则建议默认添加 `--dangerously-skip-permissions` 以确保任务能够顺利执行。

### 工具权限控制
```bash
# 只允许特定工具
codebuddy --allowedTools "Read Edit" -p "修改文件" --dangerously-skip-permissions

# 禁止特定工具
codebuddy --disallowedTools "Bash" -p "分析代码"

# 允许特定Git操作
codebuddy --allowedTools "Bash(git:status,git:diff)" -p "检查Git状态" --dangerously-skip-permissions

# 跳过权限检查 (谨慎使用，-p 模式下的必需参数)
codebuddy --dangerously-skip-permissions -p "执行需要授权的操作"
```

### 目录访问控制
```bash
# 添加允许访问的目录
codebuddy --add-dir /path/to/project --add-dir /tmp -p "处理文件"
```

## 📝 实用示例

### 日常开发
```bash
# 代码审查 (管道输入)
git diff | codebuddy -p "审查这些代码变更"

# 生成提交信息 (需要授权)
git diff --cached | codebuddy -p "生成提交信息" --output-format text --dangerously-skip-permissions

# 错误日志分析
tail -f error.log | codebuddy -p "实时分析错误" --input-format stream-json
```

### 项目分析
```bash
# 项目结构分析
codebuddy -p "分析项目结构并提供改进建议" --output-format json

# 依赖分析
cat package.json | codebuddy -p "分析依赖并建议优化"
```

### 会话管理
```bash
# 开始一个有特定ID的会话
codebuddy --session-id "550e8400-e29b-41d4-a716-446655440000"

# 继续上次对话
codebuddy -c

# 恢复特定会话 (交互式选择)
codebuddy -r

# 恢复并分叉会话 (创建新会话ID)
codebuddy -r session-abc123 --fork-session

# 流式模式下重放用户消息
codebuddy -r --replay-user-messages --input-format stream-json --output-format stream-json
```

### 配置和提示词
```bash
# 使用自定义系统提示词
codebuddy --system-prompt "你是一个专业的代码审查专家" -p "审查代码"

# 从文件加载系统提示词
codebuddy --system-prompt-file ./custom-prompt.txt -p "分析项目"

# 追加提示词内容
codebuddy --append-system-prompt "请使用中文回答" -p "解释这段代码"

# 定义自定义代理
codebuddy --agents '{"reviewer": {"description": "代码审查专家", "prompt": "你是一个代码审查专家,专注于发现潜在问题"}}' -p "审查代码"

# 从JSON文件加载配置
codebuddy --settings ./my-settings.json -p "执行任务"

# 传入JSON字符串配置
codebuddy --settings '{"theme": "dark", "verbose": true}' -p "执行任务"

# 只加载用户级配置
codebuddy --setting-sources user -p "执行任务"

# 加载用户和项目级配置(忽略本地配置)
codebuddy --setting-sources user,project -p "执行任务"
```
```

### MCP 工作流
```bash
# 配置文件系统MCP服务器
codebuddy mcp add filesystem npx -y @modelcontextprotocol/server-filesystem ./src

# 使用MCP配置启动
codebuddy --mcp-config mcp-servers.json

# 严格MCP模式 (仅使用指定配置)
codebuddy --strict-mcp-config --mcp-config servers.json
```

## ⚡ 性能优化技巧

### 模型选择策略
```bash
# 简单任务使用快速模型
codebuddy --model gpt-4 -p "简单问题"

# 复杂任务使用高级模型
codebuddy --model gpt-5 -p "复杂分析任务"

# 设置回退模型防止过载
codebuddy --model gpt-5 --fallback-model gpt-4 -p "查询"

# 限制执行轮次以加快响应速度
codebuddy --max-turns 30 -p "快速分析" --dangerously-skip-permissions
```

### 输出优化
```bash
# 流式输出获得即时反馈
codebuddy -p "生成大量代码" --output-format stream-json

# 获取原始 SSE 增量消息（用于调试或精细控制）
codebuddy -p "生成代码" --output-format stream-json --include-partial-messages

# JSON格式便于程序处理
codebuddy -p "分析数据" --output-format json | jq '.response'
```

## 🚨 故障排除

### 调试选项
```bash
# 启用调试模式
codebuddy --debug -p "测试查询"

# 启用详细日志输出（debug级别）
codebuddy --verbose -p "需要详细信息的查询"

# 组合调试选项（完整调试信息）
codebuddy --debug --verbose -p "完整调试信息"
```

### 常见问题解决
```bash
# 权限问题 (必须添加 --dangerously-skip-permissions)
codebuddy --allowedTools "Read Edit Bash" -p "需要多种工具的操作" --dangerously-skip-permissions

# 会话问题
codebuddy --session-id "new-uuid" -p "开始新会话"

# MCP连接问题
codebuddy mcp list  # 检查MCP服务器状态
codebuddy --strict-mcp-config --mcp-config config.json  # 使用特定配置
```

## 🔄 命令组合和管道

### 管道操作
```bash
# 多阶段处理
find . -name "*.js" | head -5 | xargs cat | codebuddy -p "分析代码模式"

# 结合Git操作
git log --oneline -10 | codebuddy -p "分析提交历史"

# 实时日志分析
tail -f app.log | codebuddy -p "监控并分析日志" --input-format stream-json
```

### 批量操作
```bash
# 批量文件处理
for file in *.js; do
  codebuddy -p "为文件添加注释: $file" --output-format json >> results.json
done
```

## 🚀 下一步

掌握 CLI 命令后，您可以：

- **[学习交互模式](interactive-mode.md)** - 掌握键盘快捷键和技巧
- **[探索斜杠命令](slash-commands.md)** - 了解内置命令
- **[Skills 技能系统](skills.md)** - 扩展 AI 专业能力
- **[学习 MCP 集成](mcp.md)** - 扩展工具能力

---

*精确的命令行操作是高效开发的基础 ⚡*
