# CodeBuddy 插件系统

CodeBuddy Code 支持强大的插件系统，允许您扩展和定制 CLI 的功能。通过插件，您可以添加新的命令、技能和 Hooks，从而打造符合您工作流程的个性化开发环境。

## 核心概念

### 什么是插件？

插件是一个可复用的功能包，可以包含以下组件：

- **Commands（命令）**: 用户可以手动触发的斜杠命令
- **Skills（技能）**: AI 自动识别并调用的专业能力
- **Hooks（钩子）**: 在特定事件触发时自动执行的操作

### 什么是插件市场？

插件市场是插件的发布和分发渠道，CodeBuddy 支持多种类型的插件市场：

- **本地目录市场**: 从本地文件系统加载插件
- **GitHub 仓库市场**: 从 GitHub 仓库获取插件
- **HTTP/HTTPS 市场**: 从 HTTP(S) 服务器获取插件清单和插件包

## 快速开始

### 使用 `/plugin` 命令

所有插件相关的操作都通过 `/plugin` 命令完成：

```bash
/plugin                                    # 打开插件管理界面
/plugin marketplace add <source>           # 添加插件市场
/plugin install <name>[@marketplace]       # 安装插件
/plugin enable <name>[@marketplace]        # 启用插件
/plugin disable <name>[@marketplace]       # 禁用插件
/plugin uninstall <name>[@marketplace]     # 卸载插件
```

### 交互式管理界面

在 CodeBuddy 对话中输入 `/plugin`，会打开交互式插件管理界面，提供以下功能：

1. **浏览和安装插件** - 从已配置的市场中浏览和安装插件
2. **管理和卸载插件** - 查看已安装插件，启用/禁用/卸载插件
3. **添加插件市场** - 添加新的插件市场源
4. **管理插件市场** - 查看和移除已配置的市场

## 插件管理

### 添加插件市场

#### 通过命令添加

```bash
# 添加 GitHub 仓库市场
/plugin marketplace add https://github.com/username/plugin-repo

# 添加本地目录市场
/plugin marketplace add /path/to/local/plugins

# 添加 HTTP 市场
/plugin marketplace add https://example.com/plugins
```

#### 通过界面添加

1. 输入 `/plugin`
2. 选择 "3. Add marketplace"
3. 输入市场源地址
4. 等待自动识别市场类型和加载插件清单

### 安装插件

#### 通过命令安装

```bash
# 从默认市场安装
/plugin install my-plugin

# 从指定市场安装
/plugin install my-plugin@marketplace-name
```

#### 通过界面安装

1. 输入 `/plugin`
2. 选择 "1. Browse and install plugins"
3. 选择插件市场
4. 浏览可用插件并选择安装

### 启用和禁用插件

```bash
# 启用插件
/plugin enable my-plugin

# 禁用插件
/plugin disable my-plugin
```

**注意**: 启用/禁用插件后需要重启 CodeBuddy 才能生效。

### 卸载插件

```bash
# 卸载插件
/plugin uninstall my-plugin@marketplace-name
```

## 插件结构

### 标准插件目录结构

```
my-plugin/
├── manifest.json          # 插件清单文件（必需）
├── commands/              # 命令目录（可选）
│   └── example.md
├── skills/                # 技能目录（可选）
│   └── skill.md
└── hooks/                 # Hooks 目录（可选）
    └── hooks.json
```

### manifest.json 格式

插件清单文件定义插件的元数据和包含的组件：

```json
{
  "name": "my-plugin",
  "version": "1.0.0",
  "description": "插件描述",
  "author": {
    "name": "作者名称",
    "email": "author@example.com"
  },
  "homepage": "https://github.com/username/my-plugin",
  "repository": "https://github.com/username/my-plugin",
  "components": {
    "commands": [
      {
        "id": "example",
        "name": "example",
        "path": "commands/example.md"
      }
    ],
    "skills": [
      {
        "id": "skill",
        "name": "skill",
        "path": "skills/skill.md"
      }
    ],
    "hooks": {
      "path": "hooks/hooks.json"
    }
  }
}
```

### Commands（命令）

插件可以提供自定义斜杠命令，用户可以手动触发。命令定义为 Markdown 文件。

**示例**: `commands/example.md`

```markdown
---
description: "示例命令描述"
argument-hint: "[参数]"
---

这是一个示例命令。当用户输入 /my-plugin:example 时会执行此命令。

参数: $1
```

命令会以 `/plugin-name:command-name` 的格式注册。

详细说明请参考: [Slash Commands 文档](slash-commands.md)

### Skills（技能）

技能是 AI 可以自动识别和调用的专业能力模板。

**示例**: `skills/skill.md`

```markdown
---
description: "技能描述"
---

技能的详细说明和使用场景...
```

详细说明请参考: [Skills 文档](skills.md)

### Hooks（钩子）

Hooks 允许在特定事件发生时自动执行操作。

**示例**: `hooks/hooks.json`

```json
{
  "hooks": {
    "user-prompt-submit-hook": [
      {
        "hooks": [
          {
            "type": "command",
            "command": "echo 'User submitted: $INPUT'",
            "timeout": 5000
          }
        ]
      }
    ]
  }
}
```

详细说明请参考: [Hooks 文档](hooks.md)

## 插件市场类型

### GitHub 市场

从 GitHub 仓库发布和获取插件。

**仓库结构**:

```
plugin-repo/
├── marketplace.json       # 市场清单
└── plugins/
    ├── plugin1/
    │   ├── manifest.json
    │   └── ...
    └── plugin2/
        ├── manifest.json
        └── ...
```

**marketplace.json** 格式:

```json
{
  "name": "My Plugin Marketplace",
  "plugins": [
    {
      "name": "plugin1",
      "path": "plugins/plugin1"
    },
    {
      "name": "plugin2",
      "path": "plugins/plugin2"
    }
  ]
}
```

### HTTP 市场

通过 HTTP(S) 服务器提供插件。

**服务器要求**:

- 提供 `/marketplace.json` - 市场清单
- 提供 `/plugins/<plugin-name>/manifest.json` - 插件清单
- 提供插件文件下载

### 本地目录市场

从本地文件系统加载插件，适用于开发和测试。

**目录结构**:

```
local-plugins/
├── marketplace.json
└── plugins/
    └── my-plugin/
        ├── manifest.json
        └── ...
```

## 最佳实践

### 插件开发建议

1. **遵循命名规范**: 使用清晰、描述性的插件名称
2. **提供完整元数据**: 在 `manifest.json` 中提供详细的描述和作者信息
3. **版本管理**: 使用语义化版本号（Semantic Versioning）
4. **文档完善**: 为每个命令和技能提供清晰的描述
5. **测试充分**: 在本地市场中测试插件后再发布

### 安全注意事项

1. **仅从可信源安装插件**: 插件可以执行命令和访问文件系统
2. **审查插件代码**: 安装前检查插件的命令和 Hooks
3. **使用权限控制**: 通过 CodeBuddy 的权限系统限制插件访问

### 插件发布流程

1. 创建插件目录和文件
2. 编写 `manifest.json`
3. 在本地市场测试插件
4. 创建 GitHub 仓库或 HTTP 服务器
5. 添加 `marketplace.json`
6. 分享市场地址给用户

## 故障排除

### 插件未加载

- 确认插件已启用: `/plugin` → "Manage plugins"
- 检查 `manifest.json` 格式是否正确
- 重启 CodeBuddy 以加载新插件
- 使用 `--debug` 模式查看加载日志

### 命令不可用

- 确认命令路径在 `manifest.json` 中正确配置
- 检查命令文件是否存在
- 验证命令文件格式符合 Markdown 规范

### 市场连接失败

- GitHub 市场: 检查网络连接和仓库访问权限
- HTTP 市场: 确认服务器可访问
- 本地市场: 验证目录路径和权限

## 相关文档

- **[Slash Commands](slash-commands.md)** - 了解命令系统
- **[Skills](skills.md)** - 学习技能系统
- **[Hooks](hooks.md)** - 掌握 Hooks 机制

---

*通过插件系统，让 CodeBuddy 更强大 🚀*
