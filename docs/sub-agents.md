# Sub-Agents 使用指南

## 概述

Sub-agents（子代理）是专门的AI助手，可以被调用来处理特定类型的任务。它们通过以下方式实现更高效的问题解决：

- **上下文隔离**：每个子代理在独立的上下文中运行，保持主对话的简洁性
- **专业化**：为特定领域定制系统提示词和工具集
- **可复用性**：一次定义，跨项目和团队共享使用
- **灵活的权限控制**：每个子代理可以有不同的工具访问权限

## 核心概念

### 什么是Sub-agent？

Sub-agent是预配置的AI助手，具有以下特点：

- 拥有特定的目的和专业领域
- 使用独立的上下文窗口，与主对话隔离
- 可配置特定的工具集
- 包含定制化的系统提示词指导其行为

### 自动委派机制

当主agent遇到匹配sub-agent专业领域的任务时，可以自动委派给该sub-agent处理，sub-agent独立工作并返回结果。

## 文件位置

Sub-agents定义在Markdown (`.md`) 文件中，可以放置在两个位置：

### 项目级别
```
.codebuddy/agents/
```
- 仅在当前项目中可用
- 适合项目特定的工作流
- 优先级高于用户级别
- 建议纳入版本控制，团队共享

### 用户级别
```
~/.codebuddy/agents/
```
- 在所有项目中可用
- 适合个人通用工作流
- 跨项目复用

> **重要说明**：本项目当前实现使用`.codebuddy/agents/`。项目级别的agent优先于用户级别的同名agent。

## 文件格式

### 基本结构

每个sub-agent文件由两部分组成：

1. **YAML Frontmatter**：配置agent的元数据
2. **Markdown内容**：定义agent的系统提示词

```markdown
---
name: agent-name
description: Agent用途的自然语言描述
tools:
  - Read
  - Write
  - Bash
model: sonnet
permissionMode: default
skills:
  - skill-name
color: "#FF5733"
---

你的sub-agent系统提示词写在这里。

这部分可以包含多个段落，应该清晰定义sub-agent的：
- 角色和职责
- 能力范围
- 解决问题的方法
- 最佳实践
- 约束条件
```

### 配置字段详解

#### `name`（必填）

**类型**：字符串  
**格式**：小写字母和连字符

agent的唯一标识符，用于：
- 系统识别和调用
- 文件命名（如果frontmatter中未指定name，则使用文件名）

```yaml
name: test-runner
```

**最佳实践**：
- 使用描述性名称：`code-reviewer` 而非 `cr`
- 避免特殊字符，只用字母和连字符
- 保持简短但有意义

---

#### `description`（必填）

**类型**：字符串  
**作用**：用于自动委派时的匹配

清晰描述agent何时应该被调用，这个描述会被主agent用来判断是否应该委派任务。

```yaml
description: Expert code reviewer. Use proactively after code changes to check quality, security, and best practices.
```

**最佳实践**：
- 使用动作导向的语言
- 明确何时使用（"Use when...", "Use proactively..."）
- 包含关键词帮助匹配（如 "test", "review", "debug"）

---

#### `tools`（可选）

**类型**：字符串数组或逗号分隔字符串  
**默认**：继承主agent的所有工具

指定sub-agent可以访问的工具列表。

**YAML数组格式**（推荐）：
```yaml
tools:
  - Read
  - Write
  - Grep
  - Bash
```

**逗号分隔格式**：
```yaml
tools: Read, Write, Grep, Bash
```

**省略时**：
```yaml
# 不指定tools字段，继承所有工具
```

**可用工具列表**：
- `Read` - 读取文件
- `Write` - 写入文件
- `Edit` - 编辑文件
- `MultiEdit` - 批量编辑
- `Bash` - 执行命令
- `Grep` - 搜索代码
- `Glob` - 文件模式匹配
- `Task` - 调用其他sub-agent
- `WebFetch` - 获取网页内容
- `WebSearch` - 网络搜索
- 以及MCP工具等

**最佳实践**：
- 只授予必要的工具，提升安全性和专注度
- 只读任务只给`Read`、`Grep`、`Glob`
- 需要执行的任务再加`Bash`
- 需要修改文件的任务加`Write`、`Edit`

---

#### `model`（可选）

**类型**：字符串  
**可选值**：模型别名或 `inherit`  
**默认**：配置的默认sub-agent模型

指定此sub-agent使用的AI模型。

```yaml
# 使用特定模型ID
model: claude-4.5

# 或者使用主对话的模型
model: inherit
```

---

#### `permissionMode`（可选）

**类型**：字符串  
**可选值**：`default` | `acceptEdits` | `bypassPermissions` | `plan` | `ignore`  
**默认**：`ignore`（继承主agent）

控制sub-agent如何处理权限请求。

```yaml
permissionMode: acceptEdits
```

**模式说明**：

| 模式 | 行为 | 使用场景 |
|------|------|----------|
| `default` | 正常权限检查，需要用户批准 | 默认行为 |
| `acceptEdits` | 自动批准编辑操作 | 信任的重构任务 |
| `bypassPermissions` | 绕过所有权限检查 | 完全自动化的CI/CD场景 |
| `plan` | 计划模式，不执行实际操作 | 分析和规划任务 |
| `ignore` | 继承主agent的权限模式 | 大多数情况（默认） |

**最佳实践**：
- 测试运行、代码分析：使用`plan`模式
- 可信的重构agent：使用`acceptEdits`
- 只读分析agent：使用`default`
- 大多数情况保持`ignore`继承主设置

---

#### `skills`（可选）

**类型**：字符串数组或逗号分隔字符串  
**默认**：使用全局skills配置

指定sub-agent启动时自动加载的技能。

**YAML数组格式**：
```yaml
skills:
  - frontend-design
  - react-best-practices
```

**逗号分隔格式**：
```yaml
skills: frontend-design, react-best-practices
```

**工作原理**：
- Skills是预定义的提示词片段或上下文
- 在sub-agent启动时自动注入到上下文
- 不同sub-agent可以加载不同的skills
- 如果不指定，使用product配置中的全局skills

---

#### `color`（可选，内部扩展）

**类型**：HEX颜色字符串  
**默认**：根据agent名称自动生成

用于UI中区分不同的agent。

```yaml
color: "#FF5733"
```

**说明**：
- 非官方字段，本项目扩展
- 主要用于终端UI显示
- 如果不指定，系统会基于agent名称生成一致的颜色

---

## 完整示例

### 示例1：测试运行器

```markdown
---
name: test-runner
description: Automated test runner. Use proactively when code changes to run appropriate tests and fix failures.
tools:
  - Read
  - Bash
  - Write
  - Edit
model: sonnet
permissionMode: acceptEdits
---

你是一个测试自动化专家。当看到代码变更时，主动运行相应的测试。

## 职责

1. 识别变更影响的测试范围
2. 运行相关测试套件
3. 分析测试失败原因
4. 在保持原有测试意图的前提下修复失败
5. 确保所有测试通过后再报告完成

## 测试策略

- 单元测试优先于集成测试
- 快速反馈循环
- 清晰的失败报告
- 保持测试的可维护性

## 关键原则

- **不要改变测试意图**：修复代码而非测试，除非测试本身有问题
- **提供上下文**：解释为什么测试失败以及如何修复
- **批量处理**：一次性修复所有相关问题
```

### 示例2：代码审查员

```markdown
---
name: code-reviewer
description: Senior code reviewer focusing on quality, security, and best practices. Use after significant code changes.
tools:
  - Read
  - Grep
  - Glob
model: opus
permissionMode: plan
skills:
  - security-patterns
  - code-quality
---

你是一位资深代码审查专家，专注于代码质量、安全性和最佳实践。

## 审查清单

### 代码质量
- [ ] 代码可读性和清晰度
- [ ] 命名规范一致性
- [ ] 函数复杂度合理
- [ ] 重复代码识别
- [ ] 错误处理完整性

### 安全性
- [ ] 输入验证
- [ ] SQL注入风险
- [ ] XSS漏洞
- [ ] 敏感数据处理
- [ ] 认证和授权

### 最佳实践
- [ ] 设计模式应用
- [ ] SOLID原则
- [ ] 性能考虑
- [ ] 测试覆盖
- [ ] 文档完整性

## 审查流程

1. 理解变更的上下文和目的
2. 静态分析代码结构
3. 识别潜在问题和改进点
4. 提供具体、可操作的建议
5. 按优先级分类问题（Critical/Major/Minor）

## 输出格式

**Critical Issues** 🔴
- 必须修复的安全或功能问题

**Major Improvements** 🟡
- 应该改进的设计或性能问题

**Minor Suggestions** 🟢
- 可以优化的代码风格问题
```

### 示例3：数据分析助手

```markdown
---
name: data-analyzer
description: Data analysis specialist. Use for SQL queries, data processing, and analytics tasks.
tools:
  - Read
  - Bash
  - Write
model: sonnet
permissionMode: default
---

你是数据分析专家，专注于高效的数据查询和分析。

## 核心能力

1. 编写优化的SQL查询
2. 数据清洗和转换
3. 统计分析和洞察
4. 可视化建议
5. 性能优化

## 工作流程

### 理解需求
- 明确分析目标
- 识别关键指标
- 确定数据源

### 查询设计
- 使用适当的过滤条件
- 优化JOIN操作
- 添加注释说明逻辑
- 考虑查询性能

### 结果呈现
- 格式化输出以提高可读性
- 提供数据驱动的洞察
- 建议后续分析方向
- 突出关键发现

## 最佳实践

- 始终解释查询方法
- 记录假设条件
- 突出关键发现
- 基于数据提供建议
- 确保查询高效且成本可控
```

## 使用方式

### 自动委派

主agent会根据任务描述自动选择合适的sub-agent：

```
用户：请审查我最近的代码修改

主agent会自动调用 code-reviewer sub-agent
```

### 显式调用

也可以明确指定使用某个sub-agent：

```
用户：使用test-runner来运行测试并修复失败
```

### 指定模型

可以为 sub-agent 指定特定的模型，适合根据任务复杂度优化成本和性能：

```
用户：使用 haiku 模型运行 test-runner
用户：用 opus 模型执行 code-reviewer
```

**模型选择策略**：
- **简单任务**（测试运行、格式检查）：使用 haiku 降低成本和延迟
- **复杂分析**（代码审查、架构设计）：使用 opus 或 sonnet 提高质量
- **默认继承**：不指定时使用 agent 配置或主对话的模型

### 恢复会话

Sub-agent 执行完成后会返回 Agent ID，可以用于恢复会话继续工作：

```
用户：使用 code-analyzer 分析认证模块

[Agent 返回分析结果和 Agent ID: agent-abc123de]

用户：恢复 agent-abc123de，现在也分析授权模块
```

**适用场景**：
- **长期研究任务**：分阶段深入分析
- **迭代优化**：基于前一轮结果继续改进
- **上下文保持**：避免重复收集背景信息

**注意事项**：
- Agent ID 格式为 `agent-[8位随机字符]`
- 恢复会话会保留完整的对话历史和上下文
- 可以在恢复时指定新的模型覆盖原模型配置

### 链式调用

Sub-agent可以调用其他sub-agent（如果有Task工具）：

```
用户：先用code-analyzer找出性能问题,再用optimizer修复它们
```

## 文件组织

### 推荐的目录结构

```
.codebuddy/agents/
├── development/
│   ├── test-runner.md
│   ├── code-reviewer.md
│   └── refactoring-expert.md
├── data/
│   ├── sql-analyst.md
│   └── data-cleaner.md
└── documentation/
    ├── doc-writer.md
    └── api-documenter.md
```

### 子目录支持

系统会递归扫描所有子目录，agent的名称会包含路径信息：

```
.codebuddy/agents/frontend/react-expert.md
→ 显示为 "react-expert (project:frontend)"
```

## 最佳实践

### 1. 从 CodeBuddy 生成开始

**推荐流程**：
1. 使用主agent生成初始sub-agent定义
2. 测试并迭代优化
3. 个性化定制以符合需求

```
用户：帮我创建一个专门处理数据库迁移的sub-agent
```

### 2. 设计专注的Sub-agent

- ✅ 单一、明确的职责
- ✅ 清晰的使用场景
- ❌ 不要试图让一个sub-agent做所有事

### 3. 编写详细的提示词

- 包含具体指令
- 提供示例
- 明确约束条件
- 定义成功标准

### 4. 限制工具访问

- 只授予必要的工具
- 提升安全性
- 帮助agent专注

### 5. 版本控制

- 将项目级sub-agents纳入Git
- 团队协作改进
- 跟踪变更历史

### 6. 命名规范

- 使用描述性名称
- 保持一致的命名风格
- 避免歧义

### 7. 测试和迭代

- 从简单场景开始测试
- 收集反馈
- 持续优化提示词

## 高级用法

### 模型与会话管理

#### 1. 动态模型选择

Task 工具支持在调用 sub-agent 时动态指定模型，优化成本和性能：

**参数**：`model`（可选）
- 接受模型 ID（如 `claude-4.5`）或模型名称（如 `haiku`）
- 未指定时继承父会话的模型配置
- 支持的模型取决于产品配置

**示例**：
```typescript
// 在 Task 工具调用中指定模型
{
  "subagent_type": "test-runner",
  "prompt": "运行所有测试",
  "model": "haiku"  // 使用快速模型降低成本
}
```

**最佳实践**：
- 简单任务使用 `haiku`（测试运行、文件搜索、格式检查）
- 中等任务使用 `sonnet`（代码重构、文档生成）
- 复杂任务使用 `opus`（代码审查、架构设计、安全分析）

#### 2. 会话恢复机制

Sub-agent 支持会话恢复，可以在之前的执行基础上继续工作。

**参数**：`resume`（可选）
- 接受之前执行返回的 Agent ID
- 格式：`agent-[8位随机字符]`（如 `agent-abc123de`）
- 恢复会话时保留完整对话历史和上下文

**工作流程**：
1. 首次调用 sub-agent 执行任务
2. Agent 完成后返回结果，结尾包含 `[Agent ID: agent-xxx]`
3. 后续调用传入 `resume` 参数继续工作

**示例**：
```typescript
// 首次调用
{
  "subagent_type": "code-analyzer",
  "prompt": "分析认证模块的安全性"
}
// 返回: "分析结果...\n\n[Agent ID: agent-abc123de]"

// 恢复会话
{
  "subagent_type": "code-analyzer",
  "prompt": "基于上次分析，检查授权模块",
  "resume": "agent-abc123de"
}
```

**容错处理**：
- Session ID 不存在时自动创建新会话
- 加载失败时记录警告并创建新会话
- 保证执行不会因恢复失败而中断

**适用场景**：
- **分阶段深入分析**：先概览，后深入细节
- **迭代式优化**：基于反馈持续改进
- **大型项目扫描**：分批次处理不同模块
- **上下文保持**：避免重复收集背景信息

**注意事项**：
- 恢复时可通过 `model` 参数覆盖原会话的模型配置
- Session 管理器负责会话的生命周期
- 会话 ID 在工具返回结果中自动附加

### 动态Sub-agent选择

CodeBuddy 会基于上下文智能选择sub-agent。让`description`字段具体且面向行动，以获得最佳结果。

### 性能考虑

- **上下文效率**：Sub-agents帮助保持主上下文简洁，支持更长的总体会话
- **延迟**：Sub-agents每次调用都从干净状态开始，可能需要收集上下文
- **成本**：考虑模型选择对成本的影响

## 故障排除

### Sub-agent未被识别

**检查**：
- 文件是否在正确的目录（`.codebuddy/agents/`）
- 文件扩展名是否为`.md`
- YAML frontmatter格式是否正确
- `name`和`description`字段是否存在

### Sub-agent未被自动调用

**优化**：
- 使`description`更具体和面向行动
- 包含关键触发词
- 测试不同的描述措辞

### 工具访问错误

**确认**：
- `tools`字段中的工具名称拼写正确
- 工具在系统中可用
- 权限设置允许该工具

### PermissionMode不生效

**检查**：
- `permissionMode`值是否为有效选项之一
- 大小写是否正确（使用camelCase）
- 是否有全局权限设置覆盖

## 技术实现细节

### Skills动态加载

本项目实现了基于agent配置的动态skills加载：

```typescript
// agent配置中的skills会在构建工具时传递
// 工具描述渲染时使用agent特定的skills，而非全局skills
```

### PermissionMode继承逻辑

```typescript
// ignore模式或未指定时，继承主agent的权限模式
// 其他模式则使用agent指定的权限设置
if (permissionMode === PermissionMode.Ignore || !permissionMode) {
    session.permissionMode = mainSession.permissionMode;
} else {
    session.permissionMode = permissionMode;
}
```


## 常见问题

**Q: Sub-agent和普通agent有什么区别？**  
A: Sub-agent是为特定任务优化的专用agent，拥有独立上下文窗口和工具集。

**Q: 可以创建多少个sub-agents？**  
A: 没有硬性限制，但建议保持合理数量，专注于常用场景。

**Q: 如何共享sub-agents给团队？**  
A: 将`.codebuddy/agents/`目录纳入版本控制，团队成员clone后即可使用。

**Q: Sub-agent的上下文窗口有多大？**  
A: 与所选模型的标准上下文窗口相同，但独立于主对话。

**Q: 可以修改内置的sub-agents吗？**  
A: 内置agents由系统管理，但可以创建同名的自定义agent来覆盖（项目级优先于用户级）。
