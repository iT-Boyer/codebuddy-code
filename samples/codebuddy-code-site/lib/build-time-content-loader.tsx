"use client"

import { useI18n } from "./i18n-context"
import { useEffect, useState } from "react"

export interface ContentItem {
  type: "description_installation" | "description_code" | "multipletab_exampls" | "interactive_demo"
  title: string
  description: string
  [key: string]: any
}

interface ContentMetadata {
  buildTime: string
  languages: string[]
  pages: string[]
  totalItems: number
}

// 🏗️ 构建时内容缓存
const buildTimeCache = new Map<string, ContentItem[]>()
const metadataCache = new Map<string, ContentMetadata>()

/**
 * 🔄 混合内容加载器
 * 
 * 功能：
 * 1. 优先使用构建时生成的静态内容 (生产环境)
 * 2. 开发环境支持实时 MD 文件更新
 * 3. 自动回退机制：静态 → 动态 → 内置
 */

// 获取基础 URL 配置
function getBaseUrl(): string {
  // 优先使用环境变量配置的 API 基础路径
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || ''
  // 如果设置了 basePath，需要包含在 URL 中
  const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '/cli'
  return baseUrl + basePath
}

// 加载构建时生成的静态内容
async function loadBuildTimeContent(language: string, page: string): Promise<ContentItem[]> {
  const cacheKey = `${language}-${page}`

  if (buildTimeCache.has(cacheKey)) {
    console.log(`[Build-Time Loader] 🎯 使用缓存内容: ${cacheKey}`)
    return buildTimeCache.get(cacheKey)!
  }

  try {
    // 使用环境变量构建 URL
    const baseUrl = getBaseUrl()
    const url = `${baseUrl}/static-content/${language}-${page}.json`
    console.log(`[Build-Time Loader] 🔗 请求 URL: ${url}`)
    
    const response = await fetch(url)

    if (response.ok) {
      const content = await response.json()
      buildTimeCache.set(cacheKey, content)
      console.log(`[Build-Time Loader] 📦 加载静态内容: ${cacheKey} (${content.length} 项)`)
      return content
    }
  } catch (error) {
    console.warn(`[Build-Time Loader] ⚠️ 静态内容加载失败: ${cacheKey}`, error)
  }

  return []
}

// 加载元数据信息
async function loadContentMetadata(): Promise<ContentMetadata | null> {
  if (metadataCache.has('metadata')) {
    return metadataCache.get('metadata')!
  }

  try {
    // 使用环境变量构建 URL
    const baseUrl = getBaseUrl()
    const url = `${baseUrl}/static-content/metadata.json`
    console.log(`[Build-Time Loader] 🔗 请求元数据 URL: ${url}`)
    
    const response = await fetch(url)
    if (response.ok) {
      const metadata = await response.json()
      metadataCache.set('metadata', metadata)
      console.log(`[Build-Time Loader] 📊 加载元数据:`, metadata)
      return metadata
    }
  } catch (error) {
    console.warn('[Build-Time Loader] ⚠️ 元数据加载失败:', error)
  }

  return null
}

// 开发模式下的动态内容加载
async function loadDynamicContent(language: string, page: string): Promise<ContentItem[]> {
  try {
    console.log(`[Build-Time Loader] 🔄 尝试动态加载: ${language}/${page}`)

    // 使用环境变量构建 API URL
    const baseUrl = getBaseUrl()
    const url = `${baseUrl}/api/content/${language}/${page}`
    console.log(`[Build-Time Loader] 🔗 请求动态内容 URL: ${url}`)
    
    const response = await fetch(url)

    if (response.ok) {
      const data = await response.json()
      console.log(`[Build-Time Loader] ✅ 动态内容加载成功: ${data.content?.length || 0} 项`)
      return data.content || []
    }
  } catch (error) {
    console.warn(`[Build-Time Loader] ⚠️ 动态内容加载失败:`, error)
  }

  return []
}

// 内置回退内容
const fallbackContent: Record<string, Record<string, ContentItem[]>> = {
  en: {
    whatsnew: [
      {
        type: "description_installation",
        title: "Your Intelligent Coding Companion",
        description: "From idea to implementation in a single command. Search million-line codebases instantly.",
        installation: {
          command: "npm install -g @tencent-ai/codebuddy-code",
          copyable: true,
        },
      }
    ]
  },
  zh: {
    whatsnew: [
      {
        type: "description_installation",
        title: "您的智能编程伙伴",
        description: "从想法到实现，只需一个命令。瞬间搜索百万行代码库。",
        installation: {
          command: "npm install -g @tencent-ai/codebuddy-code",
          copyable: true,
        },
      }
    ]
  }
}

export function useContent(page = "whatsnew") {
  const { language } = useI18n()
  const [content, setContent] = useState<ContentItem[]>([])
  const [source, setSource] = useState<'static' | 'dynamic' | 'fallback'>('static')
  const [metadata, setMetadata] = useState<ContentMetadata | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadContent() {
      setLoading(true)

      console.log(`[Build-Time Loader] 🚀 开始加载内容: ${language}/${page}`)

      // 加载元数据
      const meta = await loadContentMetadata()
      setMetadata(meta)

      let contentItems: ContentItem[] = []
      let contentSource: 'static' | 'dynamic' | 'fallback' = 'static'

      // 1. 尝试加载构建时静态内容
      contentItems = await loadBuildTimeContent(language, page)

      // 2. 如果静态内容为空且在开发环境，尝试动态加载
      if (contentItems.length === 0 && process.env.NODE_ENV === 'development') {
        console.log('[Build-Time Loader] 🔄 回退到动态加载')
        contentItems = await loadDynamicContent(language, page)
        contentSource = 'dynamic'
      }

      // 3. 最后回退到内置内容
      if (contentItems.length === 0) {
        console.log('[Build-Time Loader] 🛡️ 使用回退内容')
        contentItems = fallbackContent[language]?.[page] || []
        contentSource = 'fallback'
      }

      setContent(contentItems)
      setSource(contentSource)
      setLoading(false)

      console.log(`[Build-Time Loader] ✅ 内容加载完成:`)
      console.log(`   - 语言: ${language}`)
      console.log(`   - 页面: ${page}`)
      console.log(`   - 来源: ${contentSource}`)
      console.log(`   - 项目数: ${contentItems.length}`)
      if (meta) {
        console.log(`   - 构建时间: ${meta.buildTime}`)
      }
    }

    loadContent()
  }, [language, page])

  return {
    content,
    source,
    metadata,
    loading,
    // 提供刷新功能
    refresh: () => {
      buildTimeCache.clear()
      metadataCache.clear()
      setContent([])
      setLoading(true)
    }
  }
}
