# CodeBuddy Code 文档地图

这是 CodeBuddy Code 所有文档页面及其标题的综合地图,便于 LLM 和用户快速导航。

> **注意:** 本文件由自动化流程生成。请勿手动编辑。
> 最后更新时间: 2026-01-06

## 文档结构

本地图采用层级结构:

* **##** 标记文档组(例如 '快速开始')
* **###** 标记独立的文档页面
* **嵌套列表** 显示每个页面内的标题结构
* 每个页面标题链接到完整文档

## 快速开始

### [概述](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/README.md)

* 为什么选择 CodeBuddy Code
  * 用自然语言驱动整个开发运维生命周期
  * 终端原生,无缝集成
  * 开箱即用的强大能力
  * Unix 哲学的 AI 集成
* 快速体验
  * 环境要求
  * 一键安装
  * 开始使用
* 下一步操作
  * 深入了解
  * 配置和扩展
  * 高级用法
  * 获取帮助
* 反馈和支持

### [快速入门](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/quickstart.md)

* 开始之前
  * 系统要求
  * 验证环境
* 极速安装
  * npm 全局安装
  * 原生安装器(Beta)
  * 验证安装
* 首次体验
  * 1. 进入项目目录
  * 2. 启动交互模式
  * 3. 尝试第一个对话
* 核心使用模式
  * 交互式对话模式
  * 单次命令模式
  * 项目级操作
  * 快捷键
* 进阶学习
* 获取帮助

### [安装指南](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/installation.md)

* 目录
* 安装方式
  * 使用包管理器安装
    * npm
    * pnpm
    * yarn
    * bun
    * 验证安装
  * 使用原生二进制安装(Beta)
    * 特性说明
    * 支持平台
    * 从 npm 版本迁移
    * 全新安装
    * 验证安装
* 更新
  * 自动更新
  * 手动更新
* 故障排查
  * 命令不可用
  * 网络问题
* 卸载
  * npm 版本卸载
  * 原生二进制版本卸载
  * 清理配置文件(可选)

### [常见工作流](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/common-workflows.md)

* 图片分析功能
  * 支持的图片类型
  * 使用方式
    * 1. 拖拽上传
    * 2. 文件路径引用
    * 3. 剪贴板粘贴
  * 实用场景
    * UI 实现
    * 错误诊断
    * 架构分析

## 构建与扩展

### [子代理](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/sub-agents.md)

* 架构概述
  * 核心组件
  * 工具集成
* 放置位置
* 文件命名与识别
* Frontmatter 元数据
  * 字段说明
  * 可用工具列表

### [插件系统](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/plugins.md)

* 核心概念
  * 什么是插件?
  * 什么是插件市场?
* 快速开始
  * 方式一: 团队配置自动安装(推荐)
    * 配置示例
    * 配置说明
    * 自动安装流程
    * 优势

### [Skills 技能系统](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/skills.md)

* 什么是 Skills
* Skills vs Slash Commands
* 创建 Skills
  * 目录结构
  * SKILL.md 格式
  * Frontmatter 字段

### [插件市场](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/plugin-marketplaces.md)

* 核心功能
* 使用插件市场
  * 前置要求
  * 添加插件市场
    * 1. 添加 GitHub 市场
    * 2. 添加 Git 仓库市场
    * 3. 添加本地市场(用于开发)
    * 4. 添加 HTTP 市场
  * 从市场安装插件
  * 验证市场安装
* 团队配置
  * 自动安装团队市场

### [Hooks 钩子系统](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/hooks-guide.md)

* 目录
* Hook 事件概述
* 快速开始
  * 前置条件
  * 步骤 1: 打开 hooks 配置
  * 步骤 2: 添加匹配器
  * 步骤 3: 添加 hook
  * 步骤 4: 保存配置

### [MCP 集成](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/mcp.md)

* 概述
* 核心概念
  * MCP 服务器
  * MCP Prompts 集成
  * 传输类型
  * 配置作用域
  * 安全审批机制
  * 工具权限管理

### [Bash Sandboxing 沙箱功能](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/bash-sandboxing.md)

* 概述
* 为什么沙箱很重要
* 工作原理
  * 文件系统隔离
  * 网络隔离
  * 操作系统级强制执行
* 入门指南
  * 启用沙箱
  * 配置沙箱
* 安全优势
  * 防止提示注入攻击
  * 减少攻击面
  * 透明操作
* 安全限制
* 高级用法
  * 自定义代理配置
  * 与现有安全工具集成
* 最佳实践
* 开源
* 常见配置示例
* 架构
* 依赖
* 限制
* 参考资源

### [开发容器](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/devcontainer.md)

* 核心特性
* 四步快速开始
* 配置详解
  * 目录结构
  * devcontainer.json
  * Dockerfile
  * init-firewall.sh
* 安全特性
  * 多层安全防护
  * 重要安全提示
  * 无人值守操作
* 自定义选项
* 使用场景
  * 安全的客户项目开发
  * 团队快速入职
  * 一致的 CI/CD 环境
* 相关资源

### [HTTP API](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/http-api.md)

* 启动 HTTP 服务
* API 基础信息
* API 端点列表
  * 1. Agent 接口

### [ACP 协议集成](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/acp.md)

* 快速开始
  * 启动 ACP 模式
* Zed 编辑器集成
  * 配置步骤
  * 配置说明
* ACP 协议特性
  * 工具代理机制
  * 命令列表推送
* 其他编辑器支持
* 故障排除
  * 连接失败
  * 工具调用失败
* 相关链接

### [GitLab CI/CD 集成](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/gitlab-ci-cd.md)

* 概述
* 为什么在 GitLab CI/CD 中使用 CodeBuddy Code?
* 工作原理
* CodeBuddy 能做什么?
* 配置指南
  * 快速配置
  * 手动配置(推荐用于生产环境)
* 使用示例
  * 将 Issue 转化为 MR
  * 获取实现帮助
  * 快速修复 Bug
* 最佳实践
  * CODEBUDDY.md 配置
  * 安全考虑

### [无头模式](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/headless.md)

* 概述
* 基本用法
* 配置选项
* 多轮对话
* 输出格式
  * 文本输出 (默认)
  * JSON 输出
  * 流式 JSON 输出
* 输入格式
  * 文本输入 (默认)
  * 流式 JSON 输入

### [沙箱使用指南](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/sandboxing.md)

* 沙箱类型
* 快速开始
  * Container Sandbox (容器)
  * E2B Sandbox (云端)
  * Teleport 模式 (远程连接)
* 沙箱复用机制
  * 别名系统
  * 默认行为

### [检查点](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/checkpointing.md)

* 概述
* 检查点的工作原理
  * 自动跟踪
  * 回退更改
* 常见使用场景
* 限制
  * Bash 命令的更改不会被跟踪
  * 外部更改不会被跟踪
  * 不能替代版本控制
* 另请参阅

### [故障排查](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/troubleshooting.md)

* 安装与系统要求
  * Node.js 版本要求
  * Windows 平台特殊要求
    * Git Bash 依赖
    * 自动检测逻辑
    * 自定义 Git Bash 路径
  * 搜索工具问题
    * Ripgrep (rg) 未找到
    * 搜索性能优化
  * Windows 安装常见问题

## SDK

### [CodeBuddy Agent SDK](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/sdk.md)

* 目录
* 为什么使用 SDK
  * 超越命令行的能力
  * 精细化控制
  * 扩展能力
* 你可以构建什么
  * 开发工具增强
  * 自动化工作流
  * 企业应用
* 功能概览
* 安装
  * 环境要求
  * 设置 API 密钥
  * 其他环境变量
* 基础用法
  * 简单查询
  * 提取结果
  * 消息类型处理
* 配置选项
  * 权限模式
  * 工作目录
  * 模型选择
  * 资源限制
* 环境隔离(settingSources)
  * 设计理念
  * 为什么这样设计?
  * 默认行为对比
  * 显式加载配置
  * 配置源说明
  * 典型用例
* 权限控制
  * canUseTool 回调
  * 拦截危险操作
* 多轮对话
  * 使用 Session/Client API
  * 中断执行
* Hook 系统
  * PreToolUse Hook
  * Hook 事件类型
* 扩展能力
  * 自定义 Agent
  * MCP 服务器配置
  * 处理 AskUserQuestion
* 错误处理
* 最佳实践
* 相关文档

### [TypeScript SDK 参考](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/sdk-typescript.md)

* 目录
* Requirements
* Installation
  * 环境变量
* Functions
  * query()
  * Query 接口
  * Constants
  * Errors
* Unstable V2 API
  * unstable_v2_createSession()
  * unstable_v2_resumeSession()
  * unstable_v2_prompt()
  * Session 接口
  * SessionOptions
* Types
  * Options
  * SettingSource
  * PermissionMode
  * PermissionResult
  * CanUseTool
  * AgentDefinition
  * McpServerConfig
  * HookEvent
  * HookCallback
  * HookJSONOutput
* Message Types
  * Message
  * SystemMessage
  * UserMessage
  * AssistantMessage
  * ResultMessage
  * ContentBlock
  * Usage
* Input Types
  * AskUserQuestionInput
  * AskUserQuestionQuestion
  * AskUserQuestionOption
  * ToolInputMap
* 相关文档

### [Python SDK 参考](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/sdk-python.md)

* 目录
* Requirements
* Installation
  * 环境变量
* Functions
  * query()
* Client Class
  * CodeBuddySDKClient
  * connect()
  * query()
  * receive_response()
  * receive_messages()
  * disconnect()
* Unstable API
  * interrupt()
  * set_permission_mode()
  * set_model()
* Types
  * CodeBuddyAgentOptions
  * PermissionMode
  * PermissionResult
  * CanUseTool
  * AgentDefinition
  * McpServerConfig
  * HookEvent
  * HookMatcher
  * HookCallback
  * SettingSource
  * AppendSystemPrompt
* Message Types
  * Message
  * SystemMessage
  * UserMessage
  * AssistantMessage
  * ResultMessage
  * StreamEvent
  * ContentBlock
* Input Types
  * AskUserQuestionInput
  * AskUserQuestionQuestion
  * AskUserQuestionOption
* Errors
  * CodeBuddySDKError
  * CLIConnectionError
  * CLINotFoundError
  * CLIJSONDecodeError
  * ProcessError
* 相关文档

### [SDK 会话管理](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/sdk-sessions.md)

* 目录
* 概述
* 获取会话 ID
  * 使用 query API
  * 使用 v2 Session API (TypeScript)
  * 使用 Client API (Python)
* 恢复会话
  * 使用 resume 选项
  * 继续最近的会话
* 多轮对话
  * TypeScript: 使用 query API
  * TypeScript: 使用 v2 Session API
  * Python: 使用 CodeBuddySDKClient
* 相关文档

### [SDK Hook 系统](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/sdk-hooks.md)

* 目录
* 概述
  * 支持的事件
* Hook 配置
  * 基本结构
  * HookMatcher 结构
  * Matcher 模式
* 事件类型
  * PreToolUse
  * PostToolUse
  * UserPromptSubmit
  * Stop / SubagentStop
* Hook 输入
  * 公共字段
  * PreToolUse / PostToolUse 输入
  * UserPromptSubmit 输入
  * Stop / SubagentStop 输入
* Hook 输出
  * 基本输出字段
  * PreToolUse 特殊输出
* 示例
  * 完整示例: Bash 命令审计
  * 示例: 限制文件修改范围
* 相关文档

### [SDK 权限控制](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/sdk-permissions.md)

* 目录
* 概述
* 权限模式
  * 可用模式
  * 初始配置
  * 动态修改权限模式
* canUseTool 回调
  * 回调签名
  * 完整示例: 交互式审批
  * 修改工具输入
* 处理 AskUserQuestion
  * 输入结构
  * 返回答案
* 工具白名单/黑名单
  * 配置示例
  * 常用工具名称
* 最佳实践
* 相关文档

## 配置

### [设置配置](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/settings.md)

* 配置层次结构
  * 配置合并策略
  * 配置文件位置
  * 配置作用域说明
* 配置选项参考
  * 完整配置示例
  * 配置选项详细说明
  * 环境变量配置
  * 权限系统
    * 权限配置选项
    * 权限规则语法
    * 权限模式
    * 动态权限模式管理
  * 状态行配置
  * MCP 服务器管理
  * 插件系统配置
* 环境变量
  * 认证相关
  * 运行环境
  * 代理配置
  * 使用示例
* 配置管理命令
  * 基本语法
  * 可用命令
  * 选项
  * 使用示例
  * 支持的配置键
  * 完整示例
* 常见配置场景
  * 团队协作配置
  * 安全配置
  * 开发环境配置
* 下一步

### [模型配置](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/models.md)

* 概述
* 配置文件位置
  * 用户级配置
  * 项目级配置
* 配置优先级
* 配置结构
* 配置字段说明
  * models
  * availableModels
* 使用场景
  * 1. 添加自定义模型
  * 2. 覆盖内置模型配置
  * 3. 限制可用模型列表
  * 4. 项目特定配置
* 热重载
* 标签系统
* 合并策略
* 示例配置
  * API 端点 URL 格式说明
  * OpenRouter 平台配置示例
  * DeepSeek 平台配置示例
  * 完整示例
* 故障排查
  * 配置未生效
  * 模型未在列表中显示
  * 热重载未触发

### [Memory 记忆系统](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/memory.md)

* 确定记忆类型
* CODEBUDDY.md 导入
* CodeBuddy 如何查找记忆
* 使用 `#` 快捷方式快速添加记忆
* 使用 `/memory` 直接编辑记忆
* 设置项目记忆
* 兼容性说明
  * 向后兼容
  * 推荐使用 CODEBUDDY.md
* 记忆最佳实践
  * 具体明确
  * 使用结构组织
  * 定期审查
  * 记忆粒度建议
  * 使用 @import 管理大型规范
  * 分层记忆策略
  * 设置语言偏好
* 记忆管理命令
  * 快速添加记忆
  * 打开记忆编辑器
  * 查看已加载的记忆
  * 初始化项目记忆
* 记忆文件格式
  * 基本格式
  * 使用导入
  * 导入深度限制
* 常见问题
  * 如何迁移 AGENTS.MD 到 CODEBUDDY.md?
  * 记忆文件会自动同步吗?
  * 如何避免记忆冲突?
  * 如何让 CodeBuddy 默认使用中文?
  * 可以为不同项目设置不同语言吗?
  * 记忆文件的大小限制是什么?

### [身份和访问管理](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/iam.md)

* 认证方法
  * CodeBuddy 平台认证
  * 第三方模型服务认证
  * 认证配置
* 访问控制和权限
  * 权限系统
  * 配置权限
  * 权限模式
  * 工作目录
  * 工具特定的权限规则
  * 权限配置示例
  * 使用 hooks 进行额外的权限控制
* 设置优先级
* 凭据管理
  * 使用 apiKeyHelper
* 安全最佳实践
  * 最小权限原则
  * 保护敏感文件
  * 使用沙箱
  * 审查权限日志
  * 团队配置共享
* 常见问题
  * 如何临时绕过权限?
  * 如何为特定项目设置不同的权限?
  * 如何查看当前权限配置?

### [安全](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/security.md)

* 安全方法
  * 安全基础
  * 基于权限的架构
  * 内置保护
  * 用户责任
* 防范提示注入
  * 核心保护
  * 隐私保护
  * 额外保护措施
* MCP 安全
* 沙箱安全
  * 沙箱隔离级别
  * 沙箱配置
  * 沙箱限制
* 安全最佳实践
  * 处理敏感代码
  * 团队安全
  * 权限配置最佳实践
  * 环境隔离
  * 代码审查流程
  * 敏感数据保护
  * 审计和监控
* 报告安全问题
* 安全检查清单

### [状态行配置](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/statusline.md)

* 创建自定义状态行
* 工作原理
* JSON 输入结构
* 示例脚本
  * 简单状态行
  * Git 感知状态行
  * 带颜色的中文状态行
  * 显示成本和统计信息
  * Python 示例
  * Node.js 示例
  * 助手函数方法
  * 完整的中文示例
* 高级示例
  * 显示当前时间和会话时长
  * 根据成本显示不同颜色
* 提示
* 常用 ANSI 颜色代码
* 故障排查
  * 状态行不显示
  * 中文或 emoji 显示乱码
  * 颜色不显示
  * Git 信息不显示
  * 脚本执行缓慢
* 配置示例
  * 用户级配置
  * 项目级配置
* 实用工具推荐

### [优化终端配置](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/terminal-config.md)

* 主题和外观
* 换行输入
  * 配置 Shift+Enter (推荐)
  * 配置 Option+Enter
* 通知设置
  * iTerm 2 系统通知
  * 自定义通知 Hook
* 处理大量输入
* Vim 模式

### [IDE 集成](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/ide-integrations.md)

## 参考

### [CLI 参考](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/cli-reference.md)

* 基本语法
* 全局选项
  * 基础选项
  * 输入输出格式
  * 会话管理
  * 配置和提示词
  * AI 模型选项
  * 安全和权限
  * 网络和请求

### [交互模式](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/interactive-mode.md)

* 键盘快捷键
  * 通用控制
  * 多行输入
  * 快速命令
  * 编辑快捷键
* Vim 编辑器模式
  * 模式切换
  * 导航 (NORMAL 模式)
  * 编辑 (NORMAL 模式)
* 命令历史
  * 使用 Ctrl+R 反向搜索
* 后台 Bash 命令
  * 后台运行的工作原理
  * 使用 `!` 前缀的 Bash 模式
* 权限模式
  * 可用模式
  * 切换权限模式
  * 权限规则
* 相关文档

### [斜杠命令](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/slash-commands.md)

* 内置斜杠命令 (Built-in Slash Commands)
* 自定义斜杠命令 (Custom Slash Commands)
  * 创建自定义命令
  * Frontmatter 与元数据

### [Hook 参考](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/hooks.md)

* 目录
* 功能概览
* 配置
* 结构
* 项目特定的 Hook 脚本
* 插件 Hooks
* 基于提示词的 Hooks
* Hook 事件
* Hook 输入
* Hook 输出
* 使用 MCP 工具
* 安全注意事项
* Hook 执行详情
* 调试

### [插件参考文档](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/plugins-reference.md)

* 概述
* 一、插件组件参考
  * 1. Commands (命令)
  * 2. Agents (代理)
  * 3. Skills (技能)

## 发布说明

### [版本历史](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/README.md)

* 关于 Release Notes
* 版本历史

### [v2.28.1](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.28.1.md)

* 问题修复

### [v2.28.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.28.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.27.3](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.27.3.md)

* 改进优化
* 问题修复

### [v2.27.2](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.27.2.md)

* 问题修复

### [v2.27.1](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.27.1.md)

* 改进优化
* 问题修复

### [v2.27.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.27.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.26.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.26.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.25.1](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.25.1.md)

* 新功能
* 改进优化
* 问题修复

### [v2.25.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.25.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.24.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.24.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.23.5](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.23.5.md)

* 改进优化
* 问题修复

### [v2.23.4](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.23.4.md)

* 改进优化
* 问题修复

### [v2.23.3](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.23.3.md)

* 改进优化

### [v2.23.2](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.23.2.md)

* 新功能

### [v2.23.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.23.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.22.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.22.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.21.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.21.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.20.1](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.20.1.md)

* 问题修复
* 改进优化

### [v2.20.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.20.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.19.2](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.19.2.md)

* 改进优化

### [v2.19.1](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.19.1.md)

* 改进优化
* 问题修复

### [v2.19.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.19.0.md)

* 新功能
* 改进优化

### [v2.18.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.18.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.17.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.17.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.16.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.16.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.15.1](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.15.1.md)

* 改进优化
* 问题修复

### [v2.15.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.15.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.14.1](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.14.1.md)

* 改进优化

### [v2.14.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.14.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.13.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.13.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.12.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.12.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.11.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.11.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.10.1](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.10.1.md)

* 问题修复

### [v2.10.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.10.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.9.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.9.0.md)

* 新功能

### [v2.8.6](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.8.6.md)

* 改进优化
* 问题修复

### [v2.8.5](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.8.5.md)

* 文档增强

### [v2.8.4](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.8.4.md)

* 改进优化
* 问题修复

### [v2.8.3](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.8.3.md)

* 改进优化
* 问题修复

### [v2.8.2](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.8.2.md)

* 改进优化

### [v2.8.1](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.8.1.md)

* 改进优化
* 问题修复

### [v2.8.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.8.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.7.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.7.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.6.1](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.6.1.md)

* 改进优化
* 问题修复

### [v2.6.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.6.0.md)

* 新功能

### [v2.5.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.5.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.4.0](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.4.0.md)

* 新功能
* 改进优化
* 问题修复

### [v2.3.1](https://cnb.cool/codebuddy/codebuddy-code/-/git/raw/main/docs/release-notes/v2.3.1.md)

* 改进优化
* 问题修复

---

## 文档统计

* **总计文档页面**: 79
* **文档分类**: 6 个主要类别
  * 快速开始 (4 个页面)
  * 构建与扩展 (15 个页面)
  * SDK (6 个页面)
  * 配置 (9 个页面)
  * 参考 (5 个页面)
  * 发布说明 (40 个页面)

---

*本文档地图帮助 AI 和开发者快速定位和访问 CodeBuddy Code 的所有文档资源。*
