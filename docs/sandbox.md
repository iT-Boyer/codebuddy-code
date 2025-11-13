# Sandbox 沙箱使用指南 (Beta)

> ⚠️ **Beta 功能**: Sandbox 功能目前处于 Beta 阶段，API 和功能可能会有变动。

CodeBuddy 支持在隔离的沙箱环境中运行,提供安全的代码执行和项目开发环境。

## 🎯 什么是 Sandbox?

Sandbox (沙箱) 是一个隔离的执行环境,可以安全地运行代码、安装依赖、操作文件,而不影响本地系统。CodeBuddy 支持三种沙箱类型:

- **Seatbelt Sandbox (macOS 沙箱)**: 基于 macOS 内置的 Seatbelt 机制,轻量级进程隔离 (仅 macOS)
- **Container Sandbox (容器沙箱)**: 基于 Docker/Podman,使用本地容器
- **E2B Sandbox (云端沙箱)**: 基于 E2B 云服务,提供远程隔离环境
- **Teleport 模式 (远程连接)**: 连接到已部署的远程沙箱服务,支持跨网络访问

## 🚀 快速开始

### Seatbelt Sandbox (macOS)

```bash
# 基本使用 - 使用默认的 permissive-open 配置
codebuddy --sandbox seatbelt "帮我分析这个项目"

# 使用更严格的配置
codebuddy --sandbox seatbelt --sandbox-profile restrictive-closed "运行测试"

# 允许访问额外目录
codebuddy --sandbox seatbelt --add-dir /path/to/extra/dir "处理文件"
```

**前置要求**:
- macOS 系统 (Seatbelt 是 macOS 独有功能)
- 无需额外安装,使用系统内置的 `sandbox-exec` 命令

**Seatbelt 配置文件类型**:

| 配置文件 | 权限级别 | 网络访问 | 适用场景 |
|---------|---------|---------|---------|
| `permissive-open` (默认) | 宽松 | 允许 | 日常开发,需要网络访问 |
| `permissive-closed` | 宽松 | 禁止 | 离线开发,不需要网络 |
| `restrictive-open` | 严格 | 允许 | 高安全性要求,需要网络 |
| `restrictive-closed` | 严格 | 禁止 | 最高安全性,完全隔离 |

### Container Sandbox (容器)

```bash
# 基本使用 - 自动挂载当前目录
codebuddy --sandbox "帮我分析这个项目"

# 等价于
codebuddy --sandbox container "帮我分析这个项目"

# 管道模式
echo "运行测试" | codebuddy --sandbox --print
```

**前置要求**:
- 安装 Docker 或 Podman
- 确保 Docker daemon 运行中

### E2B Sandbox (云端)

```bash
# 设置 E2B API Key
export E2B_API_KEY=your_api_key

# 基本使用 (需要完整的 API URL)
codebuddy --sandbox https://api.e2b.dev "创建一个 Python web 应用"

# 上传当前工作目录
codebuddy --sandbox https://api.e2b.dev --sandbox-upload-dir "分析这个项目"
```

### Teleport 模式 (远程连接)

Teleport 模式用于连接到 BGA (Background Agent) 后台已创建的远程沙箱环境。这是一种特殊的连接模式,主要用于云端调度场景。

```bash
# 使用 teleport 值连接到远程沙箱
codebuddy --teleport session_abc123XYZ4567890 "连接到远程沙箱"

# 自定义请求头 (用于认证或路由)
codebuddy --teleport session_abc123XYZ4567890 \
  -H "X-Domain: example.com" \
  -H "X-Enterprise-Id: ent123" \
  "执行任务"
```

**Teleport 值格式**:
- 格式: `session_{cliSessionId}`
- `cliSessionId`: 唯一的会话标识符
- 示例: `session_abc123XYZ4567890`

**工作原理**:
1. BGA 后台生成唯一的 `cliSessionId`
2. BGA 在沙箱中将代码 clone 到 `/workspace/{cliSessionId}` 目录
3. BGA 生成 teleport 命令: `codebuddy --teleport session_{cliSessionId}`
4. CLI 解析 teleport 值,连接到指定沙箱并切换到正确的工作目录
5. 以 `root` 用户身份在沙箱中执行命令

**前置要求**:
- 有效的 teleport 值 (由 BGA 后台生成)
- 正确的认证凭证 (通过 E2B_API_KEY 或 CODEBUDDY_AUTH_TOKEN)
- 网络连通性到 BGA 后台服务

**特点**:
- 代码已由 BGA 后台准备,无需上传
- 自动使用 root 用户执行命令
- 工作目录自动设置为 `/workspace/{cliSessionId}`
- 支持自定义 HTTP 请求头进行认证和路由

## 📦 沙箱复用机制

E2B Sandbox 支持智能复用,提升启动速度和资源利用率。

### 别名系统 - 调度场景最佳实践

**适用场景**: 多用户调度系统，需要为每个用户/项目分配独立沙箱

```bash
# 调度系统为用户 123 分配别名
codebuddy --sandbox https://api.e2b.dev --sandbox-id user-123 -p "分析代码"
# → 首次使用: 创建新沙箱 sb_abc123，建立映射 user-123 → sb_abc123

# 用户 123 再次请求
codebuddy --sandbox https://api.e2b.dev --sandbox-id user-123 -p "修复bug"
# → 自动复用: 通过别名找到 sb_abc123，直接复用

# 用户 456 的请求 (独立沙箱)
codebuddy --sandbox https://api.e2b.dev --sandbox-id user-456 -p "开发功能"
# → 创建新沙箱 sb_def456，建立映射 user-456 → sb_def456
```

**别名映射存储**: `~/.codebuddy/sandbox-state.json`
```json
{
  "e2b": {
    "aliasMapping": {
      "user-123": "sb_abc123",
      "user-456": "sb_def456",
      "project-foo": "sb_xyz789"
    }
  }
}
```

**识别规则**:
1. **优先查询别名映射**: 检查 `--sandbox-id` 是否在映射表中
   - 存在 → 复用对应的真实沙箱
   - 不存在 → 进入步骤 2
2. **尝试作为真实 ID 连接**: 直接连接到 E2B
   - 成功 → 使用该沙箱
   - 失败 → 视为新别名，创建新沙箱并保存映射

这种设计支持**任意字符串**作为别名，包括 `sb_` 开头的名称。

### 默认行为 - 自动复用

```bash
# 第一次启动 - 创建新沙箱
$ cd ~/projectA
$ codebuddy --sandbox https://api.e2b.dev "Hello"
[Sandbox] Creating new E2B sandbox...
[Sandbox] Created new sandbox: sb_abc123
[Sandbox] Uploading project to /workspace/home-user-projectA...
> Hello! How can I help you?

# 再次启动 - 自动复用
$ codebuddy --sandbox https://api.e2b.dev "继续工作"
[Sandbox] Reusing sandbox: sb_abc123
[Sandbox] Project: /home/user/projectA → /workspace/home-user-projectA
> Sure, let's continue...

# 切换项目 - 同一沙箱
$ cd ~/projectB
$ codebuddy --sandbox https://api.e2b.dev "新项目"
[Sandbox] Reusing sandbox: sb_abc123
[Sandbox] Uploading project to /workspace/home-user-projectB...
> I'm ready to work on this new project!
```

### 多项目管理

一个沙箱可以托管多个项目,每个项目自动隔离在不同目录:

```
沙箱内部结构:
/workspace/
  ├── home-user-projectA/    # 项目 A
  ├── home-user-projectB/    # 项目 B
  └── var-www-website/       # 项目 C
```

## ⚙️ 高级参数

### Seatbelt 专用参数

```bash
# 指定 Seatbelt 配置文件
--sandbox-profile <profile>      # permissive-open (默认), permissive-closed,
                                 # restrictive-open, restrictive-closed

# 示例
codebuddy --sandbox seatbelt --sandbox-profile permissive-closed "离线任务"
codebuddy --sandbox seatbelt --sandbox-profile restrictive-open "高安全任务"
```

### 沙箱创建和连接

```bash
# 强制创建新沙箱 (忽略缓存)
codebuddy --sandbox --sandbox-new "从头开始"

# 连接到指定沙箱 ID (真实 ID)
codebuddy --sandbox --sandbox-id sb_abc123 "继续上次的工作"

# 使用别名 (自定义名称，自动创建和复用)
codebuddy --sandbox https://api.e2b.dev --sandbox-id user-123 -p "任务"     # 用户ID
codebuddy --sandbox https://api.e2b.dev --sandbox-id project-foo -p "任务"  # 项目名
codebuddy --sandbox https://api.e2b.dev --sandbox-id team-backend -p "任务" # 团队名

# 退出时终止沙箱 (默认保持运行以便复用)
codebuddy --sandbox --sandbox-kill "完成后清理"
```

### 环境变量配置

```bash
# E2B 配置
export E2B_API_KEY=your_api_key              # 必需
export E2B_TEMPLATE=base                     # 模板名称 (默认: base)
export E2B_TIMEOUT_MS=3600000                # 超时时间 (默认: 1小时)
export E2B_ALLOW_INTERNET_ACCESS=true        # 允许互联网访问 (默认: true)

# Container Sandbox 配置
export CODEBUDDY_SANDBOX_IMAGE=node:20-alpine  # Docker 镜像
```

## 📊 沙箱管理命令

### 列出所有沙箱

```bash
$ codebuddy sandbox list
E2B Sandboxes:
* sb_abc123 (2 projects, last used 2m ago)
    - /home/user/projectA → /workspace/home-user-projectA
    - /home/user/projectB → /workspace/home-user-projectB
  sb_xyz789 (1 project, last used 2h ago)
    - /var/www/website → /workspace/var-www-website

* Current sandbox: sb_abc123
```

### 查看沙箱详情

```bash
# 查看当前沙箱
$ codebuddy sandbox info
{
  "sandboxId": "sb_abc123",
  "templateName": "base",
  "createdAt": "2025-10-19T10:00:00Z",
  "lastUsedAt": "2025-10-19T12:30:00Z",
  "projects": {
    "home-user-projectA": {
      "localPath": "/home/user/projectA",
      "remotePath": "/workspace/home-user-projectA",
      "lastSyncedAt": "2025-10-19T10:00:00Z"
    }
  }
}

# 查看指定沙箱
$ codebuddy sandbox info sb_xyz789
```

### 终止沙箱

```bash
# 终止指定沙箱
$ codebuddy sandbox kill sb_abc123
Sandbox sb_abc123 killed successfully
```

### 清理失效沙箱

清理状态文件中已停止或过期的沙箱记录:

```bash
$ codebuddy sandbox clean
Cleaned up 3 stopped/expired sandboxes from state file
```

## 🔍 工作原理

### 项目目录映射

CodeBuddy 使用目录路径 hash 来管理项目映射:

```bash
本地路径: /Users/yangsubo/projectA
↓ hash 算法 (getCompressedWorkDir)
沙箱路径: /workspace/Users-yangsubo-projectA
```

### 状态持久化

沙箱状态保存在 `~/.codebuddy/sandbox-state.json`:

```json
{
  "e2b": {
    "currentSandboxId": "sb_abc123",
    "sandboxes": {
      "sb_abc123": {
        "sandboxId": "sb_abc123",
        "templateName": "base",
        "createdAt": "2025-10-19T10:00:00Z",
        "lastUsedAt": "2025-10-19T12:30:00Z",
        "projects": {
          "Users-yangsubo-projectA": {
            "localPath": "/Users/yangsubo/projectA",
            "remotePath": "/workspace/Users-yangsubo-projectA",
            "lastSyncedAt": "2025-10-19T10:00:00Z"
          }
        }
      }
    }
  }
}
```

## 💡 最佳实践

### 0. 选择合适的沙箱类型

```bash
# macOS 用户 - 优先选择 Seatbelt (轻量快速)
codebuddy --sandbox seatbelt "快速开发任务"

# 需要跨平台或完全隔离 - 使用容器
codebuddy --sandbox container "需要容器隔离"

# 云端协作或无本地环境 - 使用 E2B
codebuddy --sandbox https://api.e2b.dev "云端开发"

# 连接到远程部署的沙箱服务 - 使用 Teleport
codebuddy --teleport session_abc123XYZ4567890 "远程开发"
```

### 1. 项目隔离

不同项目建议使用不同目录启动,自动隔离:

```bash
# 项目 A
cd ~/work/projectA
codebuddy --sandbox "开发功能 X"

# 项目 B
cd ~/work/projectB
codebuddy --sandbox "修复 bug Y"
```

### 2. 长期开发

利用沙箱复用,无需每次重新安装环境:

```bash
# 第一天
codebuddy --sandbox "搭建开发环境"
# ... 安装依赖、配置工具 ...

# 第二天 - 秒级启动,环境保留
codebuddy --sandbox "继续开发"
```

### 3. 临时任务

使用 `--sandbox-kill` 自动清理:

```bash
codebuddy --sandbox --sandbox-kill "快速测试一个想法"
```

### 4. 定期清理

清理不再使用的沙箱:

```bash
# 查看所有沙箱
codebuddy sandbox list

# 清理失效的
codebuddy sandbox clean

# 手动终止特定沙箱
codebuddy sandbox kill sb_old123
```

## ⚠️ 注意事项

### Seatbelt Sandbox

- **平台限制**: 仅支持 macOS 系统
- **文件写入**: 默认仅允许写入项目目录、临时目录和缓存目录
- **网络限制**: closed 配置会阻止所有网络访问(除 localhost 调试端口)
- **进程继承**: 子进程会继承沙箱策略
- **性能**: 几乎无性能损耗,启动即时

### Container Sandbox

- **挂载模式**: 容器沙箱自动挂载当前目录,文件修改实时同步
- **网络隔离**: Docker 容器与主机网络隔离
- **资源限制**: 受 Docker 配置限制

### E2B Sandbox

- **上传延迟**: 首次上传项目需要时间,文件越多越慢
- **文件同步**: 不支持自动同步,需要重新上传或手动同步
- **费用**: E2B 云服务可能产生费用,请查看官方定价
- **超时**: 沙箱有最大运行时间限制 (默认 1 小时)

### 交互式命令支持

E2B 和 Container Sandbox 都支持交互式 PTY,可以运行:

```bash
# 交互式编辑器
codebuddy --sandbox "用 vim 编辑 main.py"

# 交互式工具
codebuddy --sandbox "运行 htop 查看进程"

# Shell 会话
codebuddy --sandbox "打开 bash shell"
```

## 🔧 故障排查

### Seatbelt 不可用

```bash
Error: Seatbelt sandbox is only available on macOS
```

**解决**: Seatbelt 仅支持 macOS,其他系统请使用 `--sandbox container` 或 `--sandbox https://api.e2b.dev`

### 权限被拒绝

```bash
Sandbox: <operation> denied by Seatbelt policy
```

**解决**:
1. 使用更宽松的配置: `--sandbox-profile permissive-open`
2. 或添加允许的目录: `--add-dir /path/to/directory`

### Docker 未运行

```bash
Error: Neither Docker nor Podman is available
```

**解决**: 启动 Docker Desktop 或 Podman 服务

### E2B API Key 缺失

```bash
Error: E2B_API_KEY environment variable is required
```

**解决**: 设置环境变量
```bash
export E2B_API_KEY=your_key_here
```

### 沙箱连接失败

```bash
Failed to connect to sandbox sb_abc123
```

**解决**: 沙箱可能已过期,使用 `--sandbox-new` 创建新的

### 查看调试日志

```bash
codebuddy --sandbox --debug "测试命令"
```

## 📚 相关文档

- [CLI 参考](./cli-reference.md) - 完整命令行参数说明
- [E2B 官方文档](https://e2b.dev/docs) - E2B 云服务文档
