"use client"

import { useI18n } from "./i18n-context"
import { useState, useEffect } from "react"

export interface ContentItem {
  type: "description_installation" | "description_code" | "multipletab_exampls" | "interactive_demo"
  title: string
  description: string
  [key: string]: any
}

async function loadExternalContent(path: string): Promise<string> {
  try {
    // Handle @assets/ prefix and assets/ prefix
    let actualPath = path.startsWith('@') ? path.slice(1) : path
    if (!actualPath.startsWith('/')) {
      actualPath = '/' + actualPath
    }
    
    console.log(`[Hybrid Loader] Loading external content: ${actualPath}`)
    const response = await fetch(actualPath)
    if (!response.ok) {
      console.warn(`Failed to load external content ${actualPath}: ${response.status}`)
      return ""
    }
    const content = await response.text()
    console.log(`[Hybrid Loader] Loaded ${content.length} characters from ${actualPath}`)
    return content
  } catch (error) {
    console.warn(`Error loading external content ${path}:`, error)
    return ""
  }
}

// Static content data with external file references
const staticContent = {
  en: {
    whatsnew: [
      {
        type: "description_installation",
        title: "Your Intelligent Coding Companion",
        description:
          "From idea to implementation in a single command. Search million-line codebases instantly. Turn complex workflows into one prompt. Your tools. Your workflow. Your codebase, evolving at thought speed.",
        installation: {
          command: "npm install -g @tencent-ai/codebuddy-code",
          copyable: true,
        },
      },
      {
        type: "description_code",
        title: "CodeBuddy.md",
        description:
          "An open-standard markdown file that functions as a comprehensive playbook for AI development assistants.",
        details:
          "This centralized configuration eliminates the need for multiple tool-specific instruction files by providing a single source of truth for project setup, coding standards, testing procedures, and deployment guidelines that work across diverse AI coding platforms.",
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
        description:
          "Codebuddy Code integrates the full power of large models directly into your terminal, providing deep codebase awareness and the ability to edit files and execute commands seamlessly in your environment.",
        tabs: [
          {
            id: "understanding",
            title: "Advanced Code Intelligence",
            description:
              "Analyzes your entire codebase automatically with agentic semantic search, giving targeted, context-aware insights for smarter development.",
            features: [
              "Scans and understands your whole codebase using semantic analysis",
              "Maps dependencies and relationships without manual input",
              "Delivers actionable, context-aware recommendations for edits and improvements",
            ],
          },
          {
            id: "changes",
            title: "Automated, Coordinated Changes",
            description:
              "Applies wide-reaching refactors and updates across your codebase, validating changes to maintain consistency and prevent merge conflicts.",
            features: [
              "Performs cross-file refactors and code updates with precision",
              "Maintains project consistency and prevents merge issues",
              "Integrates with your test suite to verify each change",
            ],
          },
          {
            id: "integration",
            title: "Seamless Integration & Control",
            description:
              "Lets you preview changes before application and configures workflows from SDK or GitHub Actions—always in sync with your tools and standards.",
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
            terminalExample: "assets/terminals/example-01.md",
            content: "assets/demos/example-01/index.html",
          },
          {
            id: "example-02",
            title: "Example 02",
            description: "Example 02",
            terminalExample: "assets/terminals/example-02.md",
            content: "assets/demos/example-02/index.html",
          },
        ],
      },
      {
        type: "interactive_demo",
        title: "What Can You Do with CodeBuddy Code?",
        description: "Explore the powerful capabilities that make CodeBuddy Code your ultimate development companion.",
        tabs: [
          {
            id: "onboarding",
            title: "Faster Project Onboarding",
            description: "CodeBuddy Code quickly analyzes and explains your entire project. It automatically maps dependencies and structure in seconds, so you don't need to manually sift through files to understand the codebase.",
            features: [
              "Automatically maps dependencies and structure in seconds",
              "No need to manually sift through files to understand the codebase",
            ],
          },
          {
            id: "workflow",
            title: "Seamless Issue-to-PR Flow",
            description: "No more tool juggling. CodeBuddy Code connects directly with GitHub, GitLab and your CLI to take care of the whole workflow—reading tickets, writing code, running tests, and opening pull requests—while you stay focused.",
            features: [
              "Connects directly with GitHub, GitLab and your CLI",
              "Reads tickets, writes code, runs tests, and opens pull requests",
              "Keeps you focused on the big picture",
            ],
          },
          {
            id: "editing",
            title: "Smarter, Multi-File Edits",
            description: "With its deep understanding of your project's design and dependencies, CodeBuddy Code can perform complex refactors and edits across multiple files—resulting in changes that actually work, not just placeholders.",
            features: [
              "Deep understanding of project design and dependencies",
              "Complex refactors across multiple files",
              "Changes that actually work, not just placeholders",
            ],
          },
        ],
        examples: [
          {
            id: "onboarding-demo",
            title: "Project Analysis Demo",
            description: "See how CodeBuddy analyzes a project",
            terminalExample: "assets/terminals/onboarding-demo.md",
            content: "assets/demos/onboarding-demo/index.html",
          },
          {
            id: "workflow-demo",
            title: "Issue to PR Demo",
            description: "Complete workflow demonstration",
            terminalExample: "assets/terminals/workflow-demo.md",
            content: "assets/demos/workflow-demo/index.html",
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
        description:
          "从想法到实现，只需一个命令。瞬间搜索百万行代码库。将复杂工作流程转化为一个提示。您的工具。您的工作流程。您的代码库，以思维的速度进化。",
        installation: {
          command: "npm install -g @tencent-ai/codebuddy-code",
          copyable: true,
        },
      },
      {
        type: "description_code",
        title: "CodeBuddy.md",
        description: "一个开放标准的markdown文件，作为AI开发助手的综合手册。",
        details:
          "这个集中化配置消除了对多个工具特定指令文件的需求，为项目设置、编码标准、测试程序和部署指南提供了单一真实来源，适用于各种AI编码平台。",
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
        description:
          "Codebuddy Code将大型模型的全部功能直接集成到您的终端中，提供深度代码库感知能力，并能够在您的环境中无缝编辑文件和执行命令。",
        tabs: [
          {
            id: "understanding",
            title: "高级代码智能",
            description: "使用代理语义搜索自动分析您的整个代码库，为更智能的开发提供有针对性的、上下文感知的洞察。",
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
            terminalExample: "assets/terminals/example-01.md",
            content: "assets/demos/example-01/index.html",
          },
          {
            id: "example-02",
            title: "示例 02",
            description: "示例 02",
            terminalExample: "assets/terminals/example-02.md",
            content: "assets/demos/example-02/index.html",
          },
        ],
      },
      {
        type: "interactive_demo",
        title: "CodeBuddy Code 能做什么？",
        description: "探索使 CodeBuddy Code 成为您终极开发伙伴的强大功能。",
        tabs: [
          {
            id: "onboarding",
            title: "更快的项目入门",
            description: "CodeBuddy Code 快速分析并解释您的整个项目。它在几秒钟内自动映射依赖关系和结构，因此您无需手动筛选文件来理解代码库。",
            features: [
              "在几秒钟内自动映射依赖关系和结构",
              "无需手动筛选文件来理解代码库",
            ],
          },
          {
            id: "workflow",
            title: "无缝的问题到PR流程",
            description: "不再需要工具切换。CodeBuddy Code 直接连接 GitHub、GitLab 和您的 CLI 来处理整个工作流程——读取工单、编写代码、运行测试和打开拉取请求——让您保持专注。",
            features: [
              "直接连接 GitHub、GitLab 和您的 CLI",
              "读取工单、编写代码、运行测试和打开拉取请求",
              "让您专注于大局",
            ],
          },
          {
            id: "editing",
            title: "更智能的多文件编辑",
            description: "凭借对项目设计和依赖关系的深度理解，CodeBuddy Code 可以执行复杂的重构和跨多个文件的编辑——产生真正有效的更改，而不仅仅是占位符。",
            features: [
              "对项目设计和依赖关系的深度理解",
              "跨多个文件的复杂重构",
              "真正有效的更改，而不仅仅是占位符",
            ],
          },
        ],
        examples: [
          {
            id: "onboarding-demo",
            title: "项目分析演示",
            description: "查看 CodeBuddy 如何分析项目",
            terminalExample: "assets/terminals/onboarding-demo.md",
            content: "assets/demos/onboarding-demo/index.html",
          },
          {
            id: "workflow-demo",
            title: "问题到PR演示",
            description: "完整工作流程演示",
            terminalExample: "assets/terminals/workflow-demo.md",
            content: "assets/demos/workflow-demo/index.html",
          },
        ],
      },
    ],
  },
}

export function useContent(page = "whatsnew") {
  const { language } = useI18n()
  const [content, setContent] = useState<ContentItem[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadContent() {
      setLoading(true)
      console.log("[Hybrid Loader] Loading content for page:", page)
      console.log("[Hybrid Loader] Current language:", language)
      
      try {
        const baseContent = staticContent[language]?.[page as keyof (typeof staticContent)["en"]] || []
        const processedContent = [...baseContent] as ContentItem[]
        
        // Process examples with external content loading
        for (const item of processedContent) {
          if (item.examples && Array.isArray(item.examples)) {
            for (const example of item.examples) {
              // Load terminal example content
              if (example.terminalExample) {
                const terminalContent = await loadExternalContent(example.terminalExample)
                example.terminalContent = terminalContent
                console.log(`[Hybrid Loader] Loaded terminal content for ${example.id}: ${terminalContent.length} chars`)
              }
              
              // Load demo content
              if (example.content) {
                const demoContent = await loadExternalContent(example.content)
                example.contentData = demoContent
                console.log(`[Hybrid Loader] Loaded demo content for ${example.id}: ${demoContent.length} chars`)
              }
            }
          }
        }
        
        setContent(processedContent)
        console.log("[Hybrid Loader] Loaded content items:", processedContent.length)
        console.log("[Hybrid Loader] Content source: hybrid")
      } catch (error) {
        console.error("[Hybrid Loader] Error loading content:", error)
        setContent([])
      } finally {
        setLoading(false)
      }
    }
    
    loadContent()
  }, [language, page])

  return {
    content,
    loading,
    source: "hybrid" as const,
  }
}
