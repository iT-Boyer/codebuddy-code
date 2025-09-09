"use client"

import { useI18n } from "./i18n-context"
import { useState, useEffect } from "react"
import matter from "gray-matter"

export interface ContentItem {
  type: "description_installation" | "description_code" | "multipletab_exampls" | "interactive_demo"
  title: string
  description: string
  [key: string]: any
}

// Cache for loaded content
const contentCache = new Map<string, ContentItem[]>()

async function loadMarkdownFile(filePath: string): Promise<any> {
  try {
    const response = await fetch(filePath)
    if (!response.ok) {
      console.warn(`Failed to load ${filePath}: ${response.status}`)
      return null
    }
    const content = await response.text()
    const { data } = matter(content)
    return data
  } catch (error) {
    console.warn(`Error loading ${filePath}:`, error)
    return null
  }
}

async function loadExternalContent(path: string): Promise<string> {
  try {
    // Handle @assets/ prefix
    const actualPath = path.startsWith('@') ? path.slice(1) : path
    const response = await fetch(`/${actualPath}`)
    if (!response.ok) {
      console.warn(`Failed to load external content ${actualPath}: ${response.status}`)
      return ""
    }
    return await response.text()
  } catch (error) {
    console.warn(`Error loading external content ${path}:`, error)
    return ""
  }
}

async function loadContentForLanguage(language: string, page: string): Promise<ContentItem[]> {
  const cacheKey = `${language}-${page}`
  
  if (contentCache.has(cacheKey)) {
    return contentCache.get(cacheKey)!
  }

  const contentItems: ContentItem[] = []
  
  // Load content files in order (01-, 02-, 03-, 04-)
  for (let i = 1; i <= 4; i++) {
    const fileName = `0${i}-${i === 1 ? 'hero' : i === 2 ? 'codebuddy-md' : i === 3 ? 'features' : 'capabilities'}.md`
    const filePath = `/content/${language}/${page}/${fileName}`
    
    console.log(`[MD Loader] Loading ${filePath}`)
    
    const data = await loadMarkdownFile(filePath)
    if (data) {
      // Process examples with external content
      if (data.examples && Array.isArray(data.examples)) {
        for (const example of data.examples) {
          // Load terminal example content
          if (example.terminalExample) {
            const terminalContent = await loadExternalContent(example.terminalExample)
            example.terminalContent = terminalContent
          }
          
          // Load demo content
          if (example.content) {
            const demoContent = await loadExternalContent(example.content)
            example.contentData = demoContent
          }
        }
      }
      
      contentItems.push(data as ContentItem)
      console.log(`[MD Loader] Loaded ${fileName} with type: ${data.type}`)
    }
  }
  
  contentCache.set(cacheKey, contentItems)
  console.log(`[MD Loader] Cached ${contentItems.length} items for ${cacheKey}`)
  
  return contentItems
}

export function useContent(page = "whatsnew") {
  const { language } = useI18n()
  const [content, setContent] = useState<ContentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState<"static" | "markdown">("markdown")

  useEffect(() => {
    async function loadContent() {
      setLoading(true)
      console.log("[MD Loader] Loading content for page:", page)
      console.log("[MD Loader] Current language:", language)
      
      try {
        const items = await loadContentForLanguage(language, page)
        setContent(items)
        setSource("markdown")
        console.log("[MD Loader] Loaded content items:", items.length)
        console.log("[MD Loader] Content source: markdown")
      } catch (error) {
        console.error("[MD Loader] Error loading content:", error)
        // Fallback to empty content
        setContent([])
        setSource("static")
      } finally {
        setLoading(false)
      }
    }
    
    loadContent()
  }, [language, page])

  return {
    content,
    loading,
    source,
  }
}
