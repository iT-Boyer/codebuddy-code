"use client"

import { useI18n } from "./i18n-context"
import { useState, useEffect } from "react"

export interface ContentItem {
  type: "description_installation" | "description_code" | "multipletab_exampls" | "interactive_demo"
  title: string
  description: string
  [key: string]: any
}

// Pre-loaded content from MD files (this would be generated at build time)
const preloadedContent = {
  en: {
    whatsnew: [
      {
        type: "description_installation",
        title: "Your Intelligent Coding Companion",
        description: "From idea to implementation in a single command. Search million-line codebases instantly. Turn complex workflows into one prompt. Your tools. Your workflow. Your codebase, evolving at thought speed.",
        installation: {
          command: "npm install -g @tencent-ai/codebuddy-code",
          copyable: true,
        },
      },
      {
        type: "description_code",
        title: "CodeBuddy.md",
        description: "An open-standard markdown file that functions as a comprehensive playbook for AI development assistants.",
        details: "This centralized configuration eliminates the need for multiple tool-specific instruction files by providing a single source of truth for project setup, coding standards, testing procedures, and deployment guidelines that work across diverse AI coding platforms.",
        code: `# Setup commands
- Install deps: \`npm install\`
- Start dev server: \`npm dev\`
- Run tests: \`npm test\`

## Code style
- TypeScript strict mode
- Simple queries, no templating
- Use functional patterns where possible`,
        copyable: true,
        actions: [
          { text: "Explore Examples", href: "#examples" },
          { text: "How to use", href: "#guide" },
        ],
      },
      {
        type: "multipletab_exampls",
        title: "Deep coding at terminal speed",
        description: "Codebuddy Code integrates the full power of large models directly into your terminal, providing deep codebase awareness and the ability to edit files and execute commands seamlessly in your environment.",
        tabs: [
          {
            id: "understanding",
            title: "Advanced Code Intelligence",
            description: "Analyzes your entire codebase automatically with agentic semantic search, giving targeted, context-aware insights for smarter development.",
            icon: "🔍",
            features: [
              "Scans and understands your whole codebase using semantic analysis",
              "Maps dependencies and relationships without manual input", 
              "Delivers actionable, context-aware recommendations for edits and improvements",
            ],
          },
          {
            id: "changes", 
            title: "Automated, Coordinated Changes",
            description: "Applies wide-reaching refactors and updates across your codebase, validating changes to maintain consistency and prevent merge conflicts.",
            icon: "⚡",
            features: [
              "Performs cross-file refactors and code updates with precision",
              "Maintains project consistency and prevents merge issues",
              "Integrates with your test suite to verify each change",
            ],
          },
          {
            id: "integration",
            title: "Seamless Integration & Control", 
            description: "Lets you preview changes before application and configures workflows from SDK or GitHub Actions—always in sync with your tools and standards.",
            icon: "🔧",
            features: [
              "Previews every change before final approval",
              "Easily customized via SDK or GitHub Actions to match your workflow",
              "Integrates natively with existing development environments including VS Code and JetBrains IDEs",
            ],
          },
        ],
        examples: [
          {
            id: "example-01",
            title: "Example 01",
            description: "Example 01",
            terminalContent: `$ codebuddy 
> Interactive Minecraft Pixel Art Converter

Build a web application that converts PNG images to Minecraft-style pixel art. The application should:

1. Create a drag-and-drop upload area for PNG files
2. Convert images to blocky, pixelated Minecraft aesthetic in real-time
3. Provide adjustable block size controls (8px to 64px)
4. Include Minecraft-inspired color palette options
5. Add before/after comparison view with zoom controls
6. Include download button to export pixel art as PNG/JPG
7. Support mobile-responsive design with touch-friendly interface

The application should create authentic Minecraft block-style visuals, process images locally for privacy, and provide an intuitive user experience that transforms any photo into nostalgic, blocky pixel art.

⏺ Update Todos
  ⎿  ☐ Create new project directory and basic structure
     ☐ Set up HTML with drag-and-drop upload area
     ☐ Create CSS for Minecraft-style UI and responsive design
     ☐ Implement image upload and canvas processing
     ☐ Add pixelation algorithm with adjustable block sizes
     ☐ Implement Minecraft color palette conversion
     ☐ Create before/after comparison view with zoom controls
     ☐ Add download functionality for PNG/JPG export
     ☐ Test mobile responsiveness and touch interface

⏺ Write(index.html)
  ⎿  Wrote 77 lines to index.html

...A few moments later...
 
⏺ The emoji webcam page is ready! The page will:
 
1. Request webcam access when loaded
2. Convert video to emoji art in real-time
3. Lets you save an snapshot
4. Allow adjusting resolution and brightness
5. Show a fallback message if webcam access is denied
6. Automatically resize to fit your window

Click "Result" to try the Emoji Webcam`,
            contentData: `<div class="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
              <h4 class="text-blue-400 font-semibold mb-2">Minecraft Pixel Art Converter Ready!</h4>
              <div class="text-gray-300 text-sm space-y-2">
                <p>✓ Drag & drop upload interface created</p>
                <p>✓ Real-time pixelation algorithm implemented</p>
                <p>✓ Minecraft color palette applied</p>
                <p>✓ Before/after comparison view ready</p>
                <p>✓ Download functionality enabled</p>
              </div>
            </div>`,
          },
          {
            id: "example-02",
            title: "Example 02", 
            description: "Example 02",
            terminalContent: `Create a single HTML file that builds a WebGL-based Jump Jump (跳一跳) web app. The features should include:

1. WebGL Rendering – Use WebGL for smooth 2D/3D platform and player rendering.
2. Jump Physics – Press & hold to charge, release to jump; handle gravity, collisions, and landing detection.
3. Procedural Platforms – Generate platforms dynamically with increasing difficulty.
4. Touch Controls – Support mobile tap & hold, with mouse/keyboard fallback on desktop.
5. Scoring System – Track distance, combos, and high scores with a clean HUD.
6. Visual & Audio Effects – Add particle effects, smooth animations, and optional jump/land sounds.
7. Performance Optimized – Mobile-friendly, lightweight, and responsive for low-latency gameplay.
8. Data Persistence – Save high scores and settings using localStorage.
9. Single HTML Delivery – Bundle all code, shaders, and assets into one standalone HTML file.

Summary: A lightweight, mobile-first WebGL Jump Jump game with smooth physics, procedural platforms, scoring, and polished visuals — all in a single HTML file.

● Todo
  ⎿ ◻ Create project directory structure
    ◻ Set up WebGL context and basic rendering pipeline
    ◻ Implement physics system (gravity, jump mechanics, collision)
    ◻ Create procedural platform generation system
    ◻ Add touch/mouse controls with charge mechanics
    ◻ Implement camera system with smooth following
    ◻ Create scoring and combo system
    ◻ Add visual effects (shaders, particles, animations)
    ◻ Implement audio system with sound effects
    ◻ Add localStorage for persistent data
    ◻ Create WeChat-style UI and HUD
    ◻ Add debug mode and performance optimizations

Write(index.html)
  ⎿  Wrote 102 lines to index.html

... A few moments later...

Click "Result" to try the Jump Jump Game

The Jump Jump Game is ready!`,
            contentData: `<div class="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
              <h4 class="text-green-400 font-semibold mb-2">Jump Jump Game Complete!</h4>
              <div class="text-gray-300 text-sm space-y-2">
                <p>✓ WebGL rendering engine implemented</p>
                <p>✓ Physics system with gravity and collisions</p>
                <p>✓ Touch controls with charge mechanics</p>
                <p>✓ Procedural platform generation</p>
                <p>✓ Scoring system with high score persistence</p>
                <p>✓ Audio effects and visual feedback</p>
              </div>
            </div>`,
          },
        ],
      },
      {
        type: "interactive_demo",
        title: "What Can You Do with CodeBuddy Code?",
        description: "Explore the powerful capabilities that make CodeBuddy Code your ultimate development companion.",
        examples: [
          {
            id: "onboarding-demo",
            title: "Project Analysis Demo",
            description: "See how CodeBuddy analyzes a project",
            terminalContent: `$ codebuddy analyze --deep

🔍 Analyzing codebase structure...
📦 Found 247 files across 12 directories
🔗 Mapped 34 dependencies
✅ Analysis complete in 2.3s

Project Overview:
- Next.js 14 application
- TypeScript with strict mode
- Tailwind CSS for styling
- 15 React components
- 8 API routes

🎯 Recommendations:
- Consider extracting shared utilities
- Add error boundaries to components
- Optimize bundle size with code splitting`,
            contentData: `<div class="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
              <h4 class="text-blue-400 font-semibold mb-2">Analysis Results</h4>
              <div class="text-gray-300 text-sm space-y-2">
                <p>✓ Codebase structure analyzed</p>
                <p>✓ Dependencies mapped</p>
                <p>✓ Performance recommendations generated</p>
              </div>
            </div>`,
          },
          {
            id: "workflow-demo",
            title: "Issue to PR Demo",
            description: "Complete workflow demonstration", 
            terminalContent: `$ codebuddy workflow "Fix user authentication bug"

🎫 Reading GitHub issue #123...
🔍 Analyzing authentication flow...
📝 Identifying root cause in auth middleware...
🔧 Generating fix for session validation...
📋 Writing comprehensive tests...
🧪 Running test suite... ✅ All tests pass
📤 Creating pull request...
✅ PR #124 created successfully!

Files modified:
✓ middleware/auth.ts - Fixed session validation
✓ tests/auth.test.ts - Added edge case tests
✓ docs/auth.md - Updated documentation

🔗 PR: https://github.com/project/repo/pull/124`,
            contentData: `<div class="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
              <h4 class="text-green-400 font-semibold mb-2">Workflow Complete</h4>
              <div class="text-gray-300 text-sm space-y-2">
                <p>✓ GitHub issue analyzed</p>
                <p>✓ Authentication bug fixed</p>
                <p>✓ Tests added and passing</p>
                <p>✓ Pull request created</p>
                <p>✓ Documentation updated</p>
              </div>
            </div>`,
          },
        ],
      },
    ],
  },
  zh: {
    whatsnew: [
      {
        type: "description_installation",
        title: "您的智能编程伙伴",
        description: "从想法到实现，只需一个命令。瞬间搜索百万行代码库。将复杂工作流程转化为一个提示。您的工具。您的工作流程。您的代码库，以思维的速度进化。",
        installation: {
          command: "npm install -g @tencent-ai/codebuddy-code",
          copyable: true,
        },
      },
      {
        type: "description_code",
        title: "CodeBuddy.md",
        description: "一个开放标准的markdown文件，作为AI开发助手的综合手册。",
        details: "这个集中化配置消除了对多个工具特定指令文件的需求，为项目设置、编码标准、测试程序和部署指南提供了单一真实来源，适用于各种AI编码平台。",
        code: `# 设置命令
- 安装依赖: \`npm install\`
- 启动开发服务器: \`npm dev\`
- 运行测试: \`npm test\`

## 代码风格
- TypeScript严格模式
- 简单查询，无模板
- 尽可能使用函数式模式`,
        copyable: true,
        actions: [
          { text: "探索示例", href: "#examples" },
          { text: "如何使用", href: "#guide" },
        ],
      },
      {
        type: "multipletab_exampls",
        title: "终端速度的深度编码",
        description: "Codebuddy Code将大型模型的全部功能直接集成到您的终端中，提供深度代码库感知能力，并能够在您的环境中无缝编辑文件和执行命令。",
        tabs: [
          {
            id: "understanding",
            title: "高级代码智能",
            description: "使用代理语义搜索自动分析您的整个代码库，为更智能的开发提供有针对性的、上下文感知的洞察。",
            icon: "🔍",
            features: [
              "使用语义分析扫描和理解您的整个代码库",
              "无需手动输入即可映射依赖关系和关系",
              "为编辑和改进提供可操作的、上下文感知的建议",
            ],
          },
          {
            id: "changes",
            title: "自动化协调变更",
            description: "在您的代码库中应用广泛的重构和更新，验证变更以保持一致性并防止合并冲突。",
            icon: "⚡",
            features: [
              "精确执行跨文件重构和代码更新",
              "保持项目一致性并防止合并问题",
              "与您的测试套件集成以验证每个变更",
            ],
          },
          {
            id: "integration",
            title: "无缝集成与控制",
            description: "让您在应用前预览变更，并通过SDK或GitHub Actions配置工作流程——始终与您的工具和标准保持同步。",
            icon: "🔧",
            features: [
              "在最终批准前预览每个变更",
              "通过SDK或GitHub Actions轻松自定义以匹配您的工作流程",
              "与现有开发环境（包括VS Code和JetBrains IDE）原生集成",
            ],
          },
        ],
        examples: [
          {
            id: "example-01",
            title: "示例 01",
            description: "示例 01",
            terminalContent: `$ codebuddy 
> 交互式Minecraft像素艺术转换器

构建一个将PNG图像转换为Minecraft风格像素艺术的Web应用程序。应用程序应该：

1. 为PNG文件创建拖放上传区域
2. 实时将图像转换为块状、像素化的Minecraft美学
3. 提供可调节的块大小控制（8px到64px）
4. 包含Minecraft风格的调色板选项
5. 添加带缩放控制的前后对比视图
6. 包含下载按钮以导出像素艺术为PNG/JPG
7. 支持移动响应式设计和触摸友好界面

应用程序应创建真实的Minecraft块风格视觉效果，为隐私在本地处理图像，并提供直观的用户体验，将任何照片转换为怀旧的块状像素艺术。

⏺ 更新待办事项
  ⎿  ☐ 创建新项目目录和基本结构
     ☐ 设置带拖放上传区域的HTML
     ☐ 为Minecraft风格UI和响应式设计创建CSS
     ☐ 实现图像上传和画布处理
     ☐ 添加可调节块大小的像素化算法

⏺ 写入(index.html)
  ⎿  写入77行到index.html

...几分钟后...

⏺ Minecraft像素艺术转换器已准备就绪！

点击"Result"试用Minecraft像素艺术转换器`,
            contentData: `<div class="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
              <h4 class="text-blue-400 font-semibold mb-2">Minecraft像素艺术转换器已就绪！</h4>
              <div class="text-gray-300 text-sm space-y-2">
                <p>✓ 拖放上传界面已创建</p>
                <p>✓ 实时像素化算法已实现</p>
                <p>✓ Minecraft调色板已应用</p>
                <p>✓ 前后对比视图已就绪</p>
                <p>✓ 下载功能已启用</p>
              </div>
            </div>`,
          },
          {
            id: "example-02",
            title: "示例 02",
            description: "示例 02",
            terminalContent: `创建一个构建基于WebGL的跳一跳web应用程序的单个HTML文件。功能应包括：

1. WebGL渲染 – 使用WebGL进行流畅的2D/3D平台和玩家渲染
2. 跳跃物理 – 按住蓄力，释放跳跃；处理重力、碰撞和着陆检测
3. 程序化平台 – 动态生成难度递增的平台
4. 触摸控制 – 支持移动端点按住，桌面端鼠标/键盘后备
5. 计分系统 – 跟踪距离、连击和高分，带有清洁的HUD

● 待办事项
  ⎿ ◻ 创建项目目录结构
    ◻ 设置WebGL上下文和基本渲染管道
    ◻ 实现物理系统（重力、跳跃机制、碰撞）
    ◻ 创建程序化平台生成系统
    ◻ 添加触摸/鼠标控制和蓄力机制

写入(index.html)
  ⎿  写入102行到index.html

... 几分钟后...

点击"Result"试用跳一跳游戏

跳一跳游戏已准备就绪！`,
            contentData: `<div class="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
              <h4 class="text-green-400 font-semibold mb-2">跳一跳游戏完成！</h4>
              <div class="text-gray-300 text-sm space-y-2">
                <p>✓ WebGL渲染引擎已实现</p>
                <p>✓ 带重力和碰撞的物理系统</p>
                <p>✓ 带蓄力机制的触摸控制</p>
                <p>✓ 程序化平台生成</p>
                <p>✓ 带高分持久化的计分系统</p>
                <p>✓ 音效和视觉反馈</p>
              </div>
            </div>`,
          },
        ],
      },
      {
        type: "interactive_demo",
        title: "CodeBuddy Code 能做什么？",
        description: "探索使 CodeBuddy Code 成为您终极开发伙伴的强大功能。",
        examples: [
          {
            id: "onboarding-demo",
            title: "项目分析演示",
            description: "查看 CodeBuddy 如何分析项目",
            terminalContent: `$ codebuddy analyze --deep

🔍 分析代码库结构...
📦 在12个目录中找到247个文件
🔗 映射了34个依赖关系
✅ 分析在2.3秒内完成

项目概览:
- Next.js 14 应用程序
- TypeScript严格模式
- Tailwind CSS样式
- 15个React组件
- 8个API路由

🎯 建议:
- 考虑提取共享工具
- 为组件添加错误边界
- 通过代码分割优化包大小`,
            contentData: `<div class="bg-blue-900/20 border border-blue-500/30 rounded-lg p-4">
              <h4 class="text-blue-400 font-semibold mb-2">项目分析结果</h4>
              <div class="text-gray-300 text-sm space-y-2">
                <p>✓ 代码库结构已分析</p>
                <p>✓ 依赖关系已映射</p>
                <p>✓ 性能建议已生成</p>
              </div>
            </div>`,
          },
          {
            id: "workflow-demo",
            title: "问题到PR演示",
            description: "完整工作流程演示",
            terminalContent: `$ codebuddy workflow "修复用户认证错误"

🎫 读取GitHub问题#123...
🔍 分析认证流程...
📝 在认证中间件中识别根本原因...
🔧 为会话验证生成修复...
📋 编写综合测试...
🧪 运行测试套件... ✅ 所有测试通过
📤 创建拉取请求...
✅ PR #124创建成功！

修改的文件:
✓ middleware/auth.ts - 修复会话验证
✓ tests/auth.test.ts - 添加边缘情况测试
✓ docs/auth.md - 更新文档

🔗 PR: https://github.com/project/repo/pull/124`,
            contentData: `<div class="bg-green-900/20 border border-green-500/30 rounded-lg p-4">
              <h4 class="text-green-400 font-semibold mb-2">工作流程完成</h4>
              <div class="text-gray-300 text-sm space-y-2">
                <p>✓ GitHub问题已分析</p>
                <p>✓ 认证错误已修复</p>
                <p>✓ 测试已添加并通过</p>
                <p>✓ 拉取请求已创建</p>
                <p>✓ 文档已更新</p>
              </div>
            </div>`,
          },
        ],
      },
    ],
  },
}

export function useContent(page = "whatsnew") {
  const { language } = useI18n()

  console.log("[SSR Loader] Loading content for page:", page)
  console.log("[SSR Loader] Current language:", language)

  const content = preloadedContent[language]?.[page as keyof (typeof preloadedContent)["en"]] || []

  console.log("[SSR Loader] Loaded content items:", content.length)
  console.log("[SSR Loader] Content source: preloaded")

  return {
    content,
    source: "preloaded" as const,
  }
}
