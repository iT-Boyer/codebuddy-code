# 管理 CodeBuddy 的记忆

> 了解如何使用不同的记忆位置管理 CodeBuddy Code 跨会话的记忆和最佳实践。

CodeBuddy Code 可以跨会话记住您的偏好,如样式指南和工作流程中的常用命令。

## 确定记忆类型

CodeBuddy Code 提供分层结构的记忆位置,每个位置服务于不同的目的:

| 记忆类型 | 位置 | 目的 | 使用案例示例 | 共享对象 |
|---------|------|------|-------------|---------|
| **项目记忆** | `./CODEBUDDY.md` 或 `./.codebuddy/CODEBUDDY.md` | 项目的团队共享指令 | 项目架构、编码标准、常见工作流程 | 通过源代码控制的团队成员 |
| **用户记忆** | `~/.codebuddy/CODEBUDDY.md` | 所有项目的个人偏好 | 代码样式偏好、个人工具快捷方式 | 仅您(所有项目) |

所有记忆文件在启动时自动加载到 CodeBuddy Code 的上下文中。层次结构中较高的文件优先并首先加载,为更具体的记忆提供基础。

## CODEBUDDY.md 导入

CODEBUDDY.md 文件可以使用 `@path/to/import` 语法导入额外的文件。以下示例导入 3 个文件:

```
查看 @README 了解项目概述,查看 @package.json 了解此项目的可用 npm 命令。

# 额外指令
- git 工作流程 @docs/git-instructions.md
```

允许相对路径和绝对路径。特别是,导入用户主目录中的文件是团队成员提供不检入仓库的个人指令的便捷方式。以前 CODEBUDDY.local.md 具有类似的目的,但现在已弃用,改用导入,因为它们在多个 git 工作树中工作得更好。

```
# 个人偏好
- @~/.codebuddy/my-project-instructions.md
```

为避免潜在的冲突,导入在 markdown 代码范围和代码块内不被评估。

```
此代码范围不会被视为导入: `@anthropic-ai/claude-code`
```

导入的文件可以递归导入额外的文件,最大深度为 5 跳。您可以通过运行 `/memory` 命令查看加载了哪些记忆文件。

## CodeBuddy 如何查找记忆

CodeBuddy Code 递归读取记忆:从当前工作目录开始,CodeBuddy Code 递归到(但不包括)根目录 */*,并读取它找到的任何 CODEBUDDY.md。这在大型仓库中工作特别方便,您在 *foo/bar/* 中运行 CodeBuddy Code,在 *foo/CODEBUDDY.md* 和 *foo/bar/CODEBUDDY.md* 中都有记忆。

CodeBuddy 还会发现当前工作目录下子树中嵌套的 CODEBUDDY.md。它们不会在启动时加载,而是仅在 CodeBuddy 读取这些子树中的文件时才包含。

## 使用 `#` 快捷方式快速添加记忆

添加记忆的最快方式是在输入开始时使用 `#` 字符:

```
# 始终使用描述性变量名
```

系统会提示您选择要将此内容存储在哪个记忆文件中。

## 使用 `/memory` 直接编辑记忆

在会话期间使用 `/memory` 斜杠命令在系统编辑器中打开任何记忆文件,以进行更广泛的添加或组织。

## 设置项目记忆

假设您想要设置一个 CODEBUDDY.md 文件来存储重要的项目信息、约定和常用命令。项目记忆可以存储在 `./CODEBUDDY.md` 或 `./.codebuddy/CODEBUDDY.md` 中。

使用以下命令为您的代码库引导 CODEBUDDY.md:

```
> /init 
```

<Tip>
  提示:

  * 包含常用命令(构建、测试、lint)以避免重复搜索
  * 记录代码风格偏好和命名约定
  * 添加项目特定的重要架构模式
  * CODEBUDDY.md 记忆可用于与团队共享的指令和您的个人偏好
</Tip>

## 兼容性说明

### 向后兼容

CodeBuddy Code 保持与旧版本的兼容性:

* **AGENTS.md 支持**: 如果项目中存在 `AGENTS.md` 文件,项目级记忆将使用 AGENTS.md,否则使用 CODEBUDDY.md
* **自动检测**: 系统会自动检测项目中是否存在 AGENTS.md 文件

### 推荐使用 CODEBUDDY.md

虽然我们保持对 AGENTS.md 的支持,但建议新项目使用 CODEBUDDY.md 作为记忆文件名,以保持与 CodeBuddy Code 品牌的一致性。

## 记忆最佳实践

### 具体明确

* **推荐**: "使用 2 空格缩进"
* **避免**: "正确格式化代码"

### 使用结构组织

将每个记忆格式化为项目符号,并在描述性 markdown 标题下分组相关记忆:

```markdown
## CodeBuddy Added Memories

### 代码风格
- 使用 2 空格缩进
- 函数名使用驼峰命名法
- 常量使用全大写加下划线

### 测试要求
- 单元测试覆盖率 ≥ 80%
- 所有 API 端点必须有集成测试

### 常用命令
- 构建: `npm run build`
- 测试: `npm test`
- Lint: `npm run lint`
```

### 定期审查

随着项目的发展更新记忆,以确保 CodeBuddy 始终使用最新的信息和上下文。

### 记忆粒度建议

**适合记忆的内容**:
- 长期有效的偏好与规范
- 团队约定和编码标准
- 项目架构决策
- 常用命令和工作流程
- 特定于项目的最佳实践

**不适合记忆的内容**:
- 临时性的任务说明
- 频繁变化的配置
- 敏感信息(密钥、密码等)
- 过于详细的实现细节

### 使用 @import 管理大型规范

对于大型团队规范或文档,建议使用导入而不是直接复制:

```markdown
## CodeBuddy Added Memories

### 团队规范
@./docs/coding-standards.md
@./docs/git-workflow.md
@./docs/testing-guidelines.md

### 项目特定
- 使用 React 18+ 特性
- 状态管理使用 Zustand
```

### 分层记忆策略

利用记忆的层次结构:

**用户级记忆** (`~/.codebuddy/CODEBUDDY.md`):
```markdown
## CodeBuddy Added Memories

### 语言偏好
- 请始终使用中文回答我的问题
- 代码注释也使用中文
- 提交信息(commit message)使用中文

### 个人偏好
- 我喜欢详细的注释
- 倾向使用函数式编程风格
- 优先考虑代码可读性

### 个人工具
- 使用 VSCode 作为主编辑器
- 偏好 pnpm 而非 npm
```

**项目级记忆** (`./CODEBUDDY.md`):
```markdown
## CodeBuddy Added Memories

### 项目架构
- 使用微服务架构
- 前端使用 React + TypeScript
- 后端使用 Node.js + Express

### 团队约定
- PR 需要至少 2 人审查
- 遵循 Conventional Commits 规范
```

### 设置语言偏好

CodeBuddy Code 支持通过用户级记忆设置默认的交互语言,这样您就不需要每次都指定使用哪种语言。

**设置中文为默认语言:**

1. **方法一:使用快捷方式**

在 CodeBuddy Code 中输入:
```
# 请始终使用中文回答我的问题
```

然后选择"用户记忆"保存。

2. **方法二:使用 /memory 命令**

```bash
/memory
```

选择"用户记忆",在打开的编辑器中添加:

```markdown
## CodeBuddy Added Memories

### 语言偏好
- 请始终使用中文回答我的问题
- 所有解释、说明、建议都使用中文
- 代码注释使用中文
- Git 提交信息使用中文
- 文档和 README 使用中文
```

3. **方法三:直接编辑文件**

编辑 `~/.codebuddy/CODEBUDDY.md` 文件,添加上述内容。

**效果:**

设置后,所有会话中 CodeBuddy 都会默认使用中文回答,无需每次说明:

```bash
# 设置前 - 需要每次指定
$ codebuddy
> Please help me refactor this code (请用中文回答)

# 设置后 - 自动使用中文
$ codebuddy  
> 请帮我重构这段代码
CodeBuddy: 好的,我来帮您重构这段代码...
```

**项目级语言设置:**

如果您的项目是中文项目,也可以在项目记忆中设置:

```markdown
## CodeBuddy Added Memories

### 项目语言
- 这是一个中文项目
- 所有文档、注释、提交信息都使用中文
- README 和 API 文档使用中文
```

这样团队成员都会自动使用中文与 CodeBuddy 交互。

## 记忆管理命令

### 快速添加记忆

使用 `#` 开头快速添加:
```
# 使用 ES6+ 语法
```

### 打开记忆编辑器

```
/memory
```

### 查看已加载的记忆

```
/memory
```

此命令会显示所有已加载的记忆文件及其内容。

### 初始化项目记忆

```
/init
```

为当前项目创建初始的 CODEBUDDY.md 文件。

## 记忆文件格式

### 基本格式

```markdown
## CodeBuddy Added Memories

- 第一条记忆
- 第二条记忆

### 分类标题(可选)

- 此分类下的记忆
```

### 使用导入

```markdown
## CodeBuddy Added Memories

@./docs/team-conventions.md

### 项目特定
- 项目默认分支为 main
- 使用 Prettier 格式化代码
```

### 导入深度限制

* 最大导入深度: 5 跳
* 支持相对路径和绝对路径
* 支持 `~` 表示用户主目录

## 常见问题

### 如何迁移 AGENTS.md 到 CODEBUDDY.md?

1. 将 `AGENTS.md` 重命名为 `CODEBUDDY.md`
2. 更新任何引用 AGENTS.md 的文档
3. 提交更改到版本控制

### 记忆文件会自动同步吗?

* **项目记忆**: 通过 git 与团队同步(如果检入版本控制)
* **用户记忆**: 仅存储在本地,不会同步
* **本地项目记忆**: 仅存储在本地,不会同步(已弃用)

### 如何避免记忆冲突?

* 使用项目记忆存储团队共享的规则
* 使用用户记忆存储个人偏好
* 当两者冲突时,用户记忆优先级更高

### 如何让 CodeBuddy 默认使用中文?

在用户级记忆中添加语言偏好:

```bash
# 方法一:快捷方式
# 请始终使用中文回答我的问题

# 方法二:编辑记忆文件
/memory
```

在打开的 `~/.codebuddy/CODEBUDDY.md` 中添加:

```markdown
## CodeBuddy Added Memories

### 语言偏好
- 请始终使用中文回答我的问题
- 代码注释使用中文
- 提交信息使用中文
```

保存后,所有新会话都会自动使用中文。详见[设置语言偏好](#设置语言偏好)章节。

### 可以为不同项目设置不同语言吗?

可以。使用项目级记忆为特定项目设置语言:

```markdown
## CodeBuddy Added Memories

### 项目语言
- 这是一个英文项目,请使用英文交互
- 文档和注释使用英文
```

项目级语言设置会覆盖用户级设置。

### 记忆文件的大小限制是什么?

没有硬性限制,但建议:
* 保持记忆文件简洁,专注于关键信息
* 使用 @import 引用大型文档而非直接包含
* 定期清理过时的记忆

## 相关资源

* [设置配置](settings.md) - 配置 CodeBuddy Code 行为
* [斜杠命令](slash-commands.md) - 了解所有可用命令
* [最佳实践](best-practices.md) - CodeBuddy Code 使用技巧

---

*通过有效的记忆管理,让 CodeBuddy Code 更好地理解您的需求和偏好*
