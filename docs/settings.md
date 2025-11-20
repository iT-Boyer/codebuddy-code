# 设置配置

CodeBuddy Code 使用分层配置系统，让您能够在不同级别进行个性化定制，从个人偏好到团队标准，再到项目特定需求。

## 🏗️ 配置层次结构

CodeBuddy Code 使用分层配置系统,设置按以下优先级合并(后者覆盖前者):

```
命令行参数 (最高优先级)
├── 项目本地设置 (./.codebuddy/settings.local.json)
├── 项目共享设置 (./.codebuddy/settings.json)  
└── 用户设置 (~/.codebuddy/settings.json) (最低优先级)
```

### 配置合并策略

不同类型的配置项采用不同的合并策略:

- **普通字段**: 高优先级配置直接覆盖低优先级配置
- **数组字段**: 合并所有层级的数组元素(如 `enabledMcpjsonServers`)
- **Hooks 配置**: 按事件类型和 matcher 合并,支持从多个层级累加 hook 命令

### 配置文件位置

| 级别 | 文件路径 | 用途 | 版本控制 |
|------|----------|------|----------|
| **用户级** | `~/.codebuddy/settings.json` | 个人偏好设置 | 不提交 |
| **项目共享** | `./.codebuddy/settings.json` | 团队共享配置 | 提交到 Git |
| **项目本地** | `./.codebuddy/settings.local.json` | 个人项目设置 | 不提交 (添加到 .gitignore) |

### 配置作用域说明

- **用户级配置**: 影响所有项目的默认行为
- **项目共享配置**: 团队成员共享的项目标准
- **项目本地配置**: 个人在特定项目中的自定义设置

## ⚙️ 配置选项参考

### 完整配置示例
```json
{
  "model": "gpt-5",
  "cleanupPeriodDays": 30,
  "theme": "dark",
  "env": {
    "NODE_ENV": "development",
    "DEBUG": "true"
  },
  "includeCoAuthoredBy": false,
  "permissions": {
    "allow": ["Read", "Edit", "Bash(git:*)"],
    "deny": ["Bash(rm:*)", "Bash(sudo:*)"],
    "additionalDirectories": ["/tmp", "/var/log"],
    "defaultMode": "default"
  },
  "hooks": {
    "PreToolUse": "echo 'About to use tool: $TOOL_NAME'"
  },
  "enableAllProjectMcpServers": false,
  "enabledMcpjsonServers": ["filesystem", "git"],
  "disabledMcpjsonServers": ["dangerous-tool"],
  "autoCompactEnabled": true,
  "autoUpdates": true,
  "apiKeyHelper": "/usr/local/bin/get-api-key.sh"
}
```

### 配置选项详细说明

| 配置键 | 类型 | 默认值 | 描述 |
|--------|------|--------|------|
| `model` | string | - | 默认 AI 模型 (`gpt-5`, `gpt-4`) |
| `cleanupPeriodDays` | number | 30 | 本地聊天记录保留天数 |
| `includeCoAuthoredBy` | boolean | false | Git 提交是否包含 co-authored-by |
| `theme` | string | `dark` | 界面主题 (`light`, `dark`) |
| `autoCompactEnabled` | boolean | - | 开启自动压缩功能 |
| `autoUpdates` | boolean | - | 自动更新设置 |
| `alwaysThinkingEnabled` | boolean | true | 始终启用思考模式 |
| `showTokensCounter` | boolean | true | 是否在界面中显示 Tokens 计数器 |
| `apiKeyHelper` | string | - | 获取认证密钥的脚本路径 |
| `endpoint` | string | - | 自定义服务端点地址 |
| `envRouteMode` | string | - | 环境路由模式配置 |

### 环境变量配置

通过 `env` 对象为每个会话设置环境变量：

```json
{
  "env": {
    "NODE_ENV": "development",
    "API_URL": "https://api.example.com",
    "DEBUG": "codebuddy:*",
    "BASH_DEFAULT_TIMEOUT_MS": "120000",
    "BASH_MAX_TIMEOUT_MS": "600000",
    "BASH_MAX_OUTPUT_LENGTH": "50000"
  }
}
```

#### Bash 工具环境变量

以下环境变量用于配置 Bash 工具的行为：

| 环境变量 | 类型 | 默认值 | 描述 |
|---------|------|--------|------|
| `BASH_DEFAULT_TIMEOUT_MS` | number | 120000 | Bash 命令默认超时时间（毫秒） |
| `BASH_MAX_TIMEOUT_MS` | number | 600000 | Bash 命令最大允许超时时间（毫秒） |
| `BASH_MAX_OUTPUT_LENGTH` | number | 50000 | Bash 命令输出的最大长度（字符数） |

**示例**：
```json
{
  "env": {
    "BASH_DEFAULT_TIMEOUT_MS": "180000",
    "BASH_MAX_TIMEOUT_MS": "900000"
  }
}
```

### 权限系统

CodeBuddy Code 使用细粒度权限系统控制工具访问：

#### 权限配置选项

| 配置键 | 类型 | 描述 |
|--------|------|------|
| `allow` | string[] | 允许的工具和操作列表 |
| `deny` | string[] | 禁止的工具和操作列表 |
| `additionalDirectories` | string[] | 允许访问的额外目录 |
| `defaultMode` | string | 默认权限模式 |
| `disableBypassPermissionsMode` | string | 禁用权限绕过模式 |

#### 权限规则语法

```json
{
  "permissions": {
    "allow": [
      "Read",                           // 允许读取文件
      "Edit",                          // 允许编辑文件
      "Bash(git:*)",                   // 允许所有 git 命令
      "Bash(npm:install,npm:test)",    // 允许特定 npm 命令
      "Edit(src/**/*.js)"              // 只允许编辑 src 目录下的 JS 文件
    ],
    "ask": [
      "Bash(curl:*)",                  // 询问后允许 curl 命令
      "WebFetch",                      // 询问后允许网络请求
      "Bash(docker:*)"                 // 询问后允许 Docker 命令
    ],
    "deny": [
      "Bash(rm:*)",                    // 禁止删除命令
      "Bash(sudo:*)",                  // 禁止 sudo 命令
      "Edit(**/*.env)",                // 禁止编辑环境变量文件
      "Read(/etc/**)"                  // 禁止读取系统配置文件
    ],
    "additionalDirectories": ["/tmp", "/var/log"],
    "defaultMode": "default"
  }
}
```

#### 权限模式

| 模式 | 描述 |
|------|------|
| `default` | 标准权限检查 |
| `acceptEdits` | 自动接受编辑操作 |
| `plan` | 仅制定计划，不执行操作 |
| `bypassPermissions` | 绕过权限检查（谨慎使用） |

#### 动态权限模式管理

从当前版本开始，权限模式支持会话级动态切换：

- **CLI 启动时设置**: 使用 `--permission-mode` 参数指定初始权限模式
- **运行时动态更新**: 权限模式会在会话中动态更新，并在UI中实时显示当前状态
- **优先级顺序**: CLI参数 > 设置文件中的 `defaultMode` > 系统默认值(`default`)
- **UI 状态显示**: 当权限模式不是 `default` 时，会在界面中显示当前权限模式状态

```bash
# 启动时设置权限模式
codebuddy --permission-mode acceptEdits

# 权限模式会在会话中保持，并可通过UI查看当前状态
```

### 状态行配置

配置终端底部显示的状态行，可以显示当前会话、模型、成本等信息：

| 配置键 | 类型 | 描述 |
|--------|------|------|
| `statusLine.type` | string | 状态行类型，目前支持 "command" |
| `statusLine.command` | string | 执行的命令路径，支持 ~ 路径扩展 |

```json
{
  "statusLine": {
    "type": "command",
    "command": "~/.codebuddy/statusline-script.sh"
  }
}
```

状态行命令会接收包含会话信息的 JSON 数据作为 stdin 输入，包括：
- `session_id`: 会话ID
- `model`: 当前模型信息
- `workspace`: 工作空间路径信息
- `cost`: 成本统计信息
- `version`: 应用版本

使用 `/statusline` 命令可以快速配置状态行。

### MCP 服务器管理

控制 Model Context Protocol (MCP) 服务器的启用和禁用：

| 配置键 | 类型 | 描述 |
|--------|------|------|
| `enableAllProjectMcpServers` | boolean | 自动批准项目 .mcp.json 中的所有 MCP 服务器 |
| `enabledMcpjsonServers` | string[] | 明确启用的 MCP 服务器列表 |
| `disabledMcpjsonServers` | string[] | 明确禁用的 MCP 服务器列表 |

```json
{
  "enableAllProjectMcpServers": false,
  "enabledMcpjsonServers": ["filesystem", "git"],
  "disabledMcpjsonServers": ["experimental-tool"]
}
```

### 插件系统配置

CodeBuddy 支持通过配置文件统一管理插件市场和插件，特别适合团队协作场景。

#### 插件市场配置

通过 `extraKnownMarketplaces` 字段配置额外的插件市场：

```json
{
  "extraKnownMarketplaces": {
    "team-marketplace": {
      "source": {
        "source": "github",
        "repo": "your-org/team-plugins-marketplace"
      }
    },
    "custom-marketplace": {
      "source": {
        "source": "git",
        "url": "https://git.example.com/plugins-marketplace"
      }
    }
  }
}
```

**配置说明**：
- 键名为市场名称（如 `team-marketplace`）
- `source.source`: 市场类型，支持 `github` 和 `git`
- `source.repo`: GitHub 仓库路径（格式：`owner/repo`）
- `source.url`: Git 仓库 URL

#### 插件启用配置

通过 `enabledPlugins` 字段配置启用的插件：

```json
{
  "enabledPlugins": {
    "my-plugin@marketplace-name": true,
    "another-plugin@marketplace-name": false
  }
}
```

**配置说明**：
- 键名格式：`插件名@市场名`
- 值为 `true` 表示启用，`false` 表示禁用
- 配置的插件会在 CodeBuddy 启动时自动安装

#### 团队协作配置示例

在项目的 `.codebuddy/settings.json` 中配置团队统一使用的插件：

```json
{
  "extraKnownMarketplaces": {
    "company-plugins": {
      "source": {
        "source": "github",
        "repo": "company/codebuddy-plugins"
      }
    }
  },
  "enabledPlugins": {
    "code-review@company-plugins": true,
    "commit-template@company-plugins": true
  }
}
```

团队成员启动 CodeBuddy 时，会自动：
1. 安装 `company-plugins` 市场
2. 安装并启用 `code-review` 和 `commit-template` 插件

详细说明请参考: [插件系统文档](plugins.md)



## 🌍 环境变量

CodeBuddy Code 支持通过环境变量进行配置。

### 认证相关

| 环境变量 | 描述 |
|----------|------|
| `CODEBUDDY_API_KEY` | **推荐使用**。API 密钥,可以是 CodeBuddy 平台的 API Key,也可以是第三方模型提供商(如 OpenRouter)的 API Key。仅用于模型接口调用,大部分情况下配置此项即可 |
| `CODEBUDDY_AUTH_TOKEN` | CodeBuddy 平台认证令牌,用于所有 CodeBuddy 平台接口调用(包括模型接口、Token 刷新接口、计费接口、配置下发接口、admin 管控接口等)。如果希望获得与本地登录认证后使用 CLI 等价的完整功能,可以配置此项 |
| `CODEBUDDY_CUSTOM_HEADERS` | 自定义 HTTP 请求头。多个 header 使用 `\n` 或换行符分隔,格式: `Header1: value1\nHeader2: value2` |

**使用场景说明**:
- **CODEBUDDY_API_KEY**: 大部分场景推荐使用,仅用于模型接口调用,不会调用 Token 刷新、计费查询等其他平台接口。可以配置 CodeBuddy 平台的 API Key,也可以配合 `CODEBUDDY_BASE_URL` 使用第三方模型服务
- **CODEBUDDY_AUTH_TOKEN**: 如果需要 CodeBuddy 平台的完整功能(Token 刷新、计费查询、配置下发、admin 管控等),可以使用此环境变量,效果等价于本地登录认证后使用 CLI。配置的必须是 CodeBuddy 平台的 API Key

### 运行环境

| 环境变量 | 描述 |
|----------|------|
| `CODEBUDDY_BASE_URL` | 自定义模型服务的基础 URL 地址,通常与 `CODEBUDDY_API_KEY` 配合使用。要求:兼容 OpenAI 接口协议 |
| `CODEBUDDY_INTERNET_ENVIRONMENT` | 网络环境配置 |
| `ENV_PRODUCT_CLI_ACCOUNT_TYPE` | CLI 账户类型 |

### 代理配置

| 环境变量 | 描述 |
|----------|------|
| `HTTP_PROXY` / `http_proxy` | HTTP 代理服务器地址（例如: `http://proxy.example.com:8080`），支持大小写格式 |
| `HTTPS_PROXY` / `https_proxy` | HTTPS 代理服务器地址（例如: `https://proxy.example.com:8080`），支持大小写格式 |

### 使用示例

#### 基础认证配置

```bash
# 设置认证令牌
export CODEBUDDY_AUTH_TOKEN="your-auth-token"

# 设置 API 密钥
export CODEBUDDY_API_KEY="your-api-key"

# 设置代理服务器(支持大小写格式)
export HTTP_PROXY="http://proxy.example.com:8080"
export HTTPS_PROXY="https://proxy.example.com:8080"
# 或使用小写格式
# export http_proxy="http://proxy.example.com:8080"
# export https_proxy="https://proxy.example.com:8080"

# 设置自定义请求头 (多个 header 使用 \n 分隔)
export CODEBUDDY_CUSTOM_HEADERS="X-Custom-Header: value1\nX-Another-Header: value2"

# 启动 CodeBuddy
codebuddy
```

#### 海外版使用 API KEY

海外版用户可以直接使用 API KEY 方式使用 CodeBuddy Code,无需设置 `CODEBUDDY_INTERNET_ENVIRONMENT` 变量:

```bash
# 设置 API KEY (推荐方式,大部分情况下配置此项即可)
export CODEBUDDY_API_KEY="your-api-key"

# 启动 CodeBuddy
codebuddy
```

> **获取 API KEY**: 海外版用户可以访问 https://www.codebuddy.ai/profile/access-keys 获取 API KEY。

#### 中国版使用 API KEY

中国版用户需要配置 `CODEBUDDY_INTERNET_ENVIRONMENT=internal` 环境变量:

```bash
# 设置中国版环境标识
export CODEBUDDY_INTERNET_ENVIRONMENT=internal

# 设置 API KEY (推荐方式,大部分情况下配置此项即可)
export CODEBUDDY_API_KEY="your-api-key"

# 启动 CodeBuddy
codebuddy
```

也可以在一行命令中完成配置:

```bash
CODEBUDDY_INTERNET_ENVIRONMENT=internal \
CODEBUDDY_API_KEY="your-api-key" \
codebuddy
```

> **获取 API KEY**: 中国版用户可以访问 https://copilot.tencent.com/profile/ 获取 API KEY。

#### iOA 账号使用 API KEY

iOA 账号用户可以通过 API KEY 方式使用 CodeBuddy Code,需要配置以下环境变量:

```bash
# 设置 iOA 环境标识
export CODEBUDDY_INTERNET_ENVIRONMENT=iOA

# 设置 API KEY
export CODEBUDDY_API_KEY="your-api-key"

# 启动 CodeBuddy
codebuddy
```

也可以在一行命令中完成配置:

```bash
CODEBUDDY_INTERNET_ENVIRONMENT=iOA \
CODEBUDDY_API_KEY="your-api-key" \
codebuddy
```

> **获取 API KEY**: iOA 账号用户可以访问 https://tencent.sso.copilot.tencent.com/profile/access-keys 获取 API KEY。
> 
> **注意**: 请妥善保管您的 API KEY,不要在代码仓库或公开场所泄露。

#### 使用 OpenRouter 自定义模型

```bash
# 使用 OpenRouter 服务,一行命令启动自定义模型
CODEBUDDY_API_KEY=sk-or-v1-9a951951428092casdffs702bsdf2513c292680cd621b9d0e39cf \
CODEBUDDY_BASE_URL=https://openrouter.ai/api/v1 \
codebuddy --model openai/gpt-5-codex

# 或者先设置环境变量
export CODEBUDDY_API_KEY="sk-or-v1-your-openrouter-api-key"
export CODEBUDDY_BASE_URL="https://openrouter.ai/api/v1"
codebuddy --model openai/gpt-5-codex
```

> **说明**: 当配置 `CODEBUDDY_API_KEY` 后:
> - 仅会用于模型接口调用
> - 不再调用 Token 刷新接口、计费接口等其他服务接口
> - 可以配置 CodeBuddy 平台的 API Key,也可以配合 `CODEBUDDY_BASE_URL` 使用第三方模型服务
> - `CODEBUDDY_BASE_URL` 配置的模型服务需兼容 OpenAI 接口协议

## 🔧 配置管理命令

使用 `codebuddy config` 命令管理配置：

### 基本语法
```bash
codebuddy config [command] [options]
```

### 可用命令

| 命令 | 语法 | 描述 |
|------|------|------|
| `get` | `codebuddy config get <key>` | 获取配置值 |
| `set` | `codebuddy config set [options] <key> <value>` | 设置配置值 |
| `list` | `codebuddy config list` (别名: `ls`) | 列出所有配置 |
| `add` | `codebuddy config add <key> <values...>` | 向数组配置添加项目 |
| `remove` | `codebuddy config remove <key> [values...]` (别名: `rm`) | 移除配置或数组项 |

### 选项

| 选项 | 描述 | 适用命令 |
|------|------|----------|
| `-g, --global` | 设置全局配置 | `set` |

### 使用示例

#### 查看配置
```bash
# 列出所有配置
codebuddy config list

# 获取特定配置值
codebuddy config get model
codebuddy config get permissions
```

#### 设置配置
```bash
# 设置项目级模型（不需要 -g 标志）
codebuddy config set model gpt-5

# 设置全局模型（需要 -g 标志）
codebuddy config set -g model gpt-4

# 设置项目级权限配置（不需要 -g 标志）
codebuddy config set permissions '{"allow": ["Read", "Edit"], "deny": ["Bash(rm:*)"]}'

# 设置项目级环境变量（不需要 -g 标志）
codebuddy config set env '{"NODE_ENV": "development", "DEBUG": "true"}'

# 设置全局专用配置（需要 -g 标志）
codebuddy config set -g cleanupPeriodDays 30
codebuddy config set -g includeCoAuthoredBy false
```

#### 数组操作
```bash
# 添加环境变量
codebuddy config add env '{"DEBUG": "true"}'

# 移除配置
codebuddy config remove model
```

### 支持的配置键

根据代码实现，配置键按作用域分为两类：

#### 全局配置键（需要 `-g/--global` 标志）

| 配置键 | 类型 | 描述 |
|--------|------|------|
| `model` | string | AI 模型设置 |
| `cleanupPeriodDays` | number | 本地聊天记录保留天数 |
| `theme` | string | 界面主题设置 |
| `env` | object | 环境变量 |
| `includeCoAuthoredBy` | boolean | Git 提交是否包含 co-authored-by |
| `permissions` | object | 权限配置 |
| `hooks` | object | 工具执行钩子 |
| `statusLine` | object | 状态行配置 |
| `enableAllProjectMcpServers` | boolean | 自动启用所有项目 MCP 服务器 |
| `enabledMcpjsonServers` | string[] | 启用的 MCP 服务器列表 |
| `disabledMcpjsonServers` | string[] | 禁用的 MCP 服务器列表 |
| `autoCompactEnabled` | boolean | 自动压缩功能 |
| `autoUpdates` | boolean | 自动更新设置 |
| `alwaysThinkingEnabled` | boolean | 始终启用思考模式 |
| `showTokensCounter` | boolean | 是否在界面中显示 Tokens 计数器 |
| `apiKeyHelper` | string | API 密钥助手脚本路径 |
| `endpoint` | string | 自定义服务端点地址 |
| `envRouteMode` | string | 环境路由模式配置 |

#### 项目配置键（可在项目级设置）

| 配置键 | 类型 | 描述 |
|--------|------|------|
| `permissions` | object | 权限配置 |
| `model` | string | AI 模型设置 |
| `theme` | string | 界面主题设置 |
| `env` | object | 环境变量 |
| `showTokensCounter` | boolean | 是否在界面中显示 Tokens 计数器 |
| `apiKeyHelper` | string | API 密钥助手脚本路径 |
| `endpoint` | string | 自定义服务端点地址 |
| `envRouteMode` | string | 环境路由模式配置 |

> **注意**: 
> - 全局配置键只能使用 `-g/--global` 标志设置到用户级配置
> - 项目配置键可以在项目级设置，不需要 `-g` 标志
> - 如果尝试在错误的作用域设置配置键，会收到相应的错误提示

### 完整示例

```bash
# 查看当前所有配置
codebuddy config list

# 设置全局默认模型（需要 -g 标志）
codebuddy config set -g model gpt-5

# 设置项目级模型（不需要 -g 标志）
codebuddy config set model gpt-4

# 配置全局权限系统（需要 -g 标志）
codebuddy config set -g permissions '{
  "allow": ["Read", "Edit", "Bash(git:*)"],
  "deny": ["Bash(rm:*)", "Bash(sudo:*)"],
  "defaultMode": "default"
}'

# 设置项目级环境变量（不需要 -g 标志）
codebuddy config set env '{
  "NODE_ENV": "development",
  "DEBUG": "myapp:*"
}'

# 设置全局环境变量（需要 -g 标志）
codebuddy config set -g env '{
  "DEBUG": "codebuddy:*",
  "API_URL": "https://api.example.com"
}'

# 设置全局配置项（需要 -g 标志）
codebuddy config set -g cleanupPeriodDays 7
codebuddy config set -g includeCoAuthoredBy true
codebuddy config set -g autoUpdates false

# 验证设置
codebuddy config get model
codebuddy config get permissions
```

## 📋 常见配置场景

### 团队协作配置

**项目共享配置** (`./.codebuddy/settings.json`):
```json
{
  "model": "gpt-5",
  "permissions": {
    "allow": ["Read", "Edit", "Bash(git:*)", "Bash(npm:*)"],
    "ask": ["WebFetch", "Bash(docker:*)"],
    "deny": ["Bash(rm:*)", "Bash(sudo:*)"]
  },
  "env": {
    "NODE_ENV": "development"
  }
}
```

**个人本地配置** (`./.codebuddy/settings.local.json`):
```json
{
  "model": "gpt-4",
  "env": {
    "DEBUG": "myapp:*"
  }
}
```

### 安全配置

限制敏感操作和文件访问：

```json
{
  "permissions": {
    "allow": ["Read", "Edit(src/**)", "Bash(git:status,git:diff)"],
    "ask": ["WebFetch", "Bash(curl:*)"],
    "deny": [
      "Edit(**/*.env)",
      "Edit(**/*.key)",
      "Edit(**/*.pem)",
      "Bash(wget:*)",
      "Read(/etc/**)",
      "Read(~/.ssh/**)"
    ],
    "defaultMode": "default"
  }
}
```

### 开发环境配置

针对不同开发阶段的配置：

```json
{
  "model": "gpt-5",
  "cleanupPeriodDays": 7,
  "permissions": {
    "allow": [
      "Read", "Edit", 
      "Bash(npm:*)", "Bash(yarn:*)",
      "Bash(git:*)", "Bash(docker:ps,docker:logs)"
    ],
    "additionalDirectories": ["/tmp", "./logs"]
  },
  "enabledMcpjsonServers": ["filesystem", "git"]
}
```


## 🚀 下一步

配置完成后，您可以：

- **[学习斜杠命令](slash-commands.md)** - 掌握所有内置功能
- **[探索 MCP 扩展](mcp.md)** - 添加自定义工具和服务
- **[查看故障排除](troubleshooting.md)** - 解决常见问题

---

*合适的配置让 CodeBuddy Code 更懂您的需求 ⚙️*
