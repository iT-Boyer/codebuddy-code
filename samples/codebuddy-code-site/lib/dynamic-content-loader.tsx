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
const fileCache = new Map<string, string>()

async function loadTextFile(path: string): Promise<string> {
  if (fileCache.has(path)) {
    return fileCache.get(path)!
  }

  try {
    // Ensure path starts with /
    const normalizedPath = path.startsWith('/') ? path : `/${path}`
    console.log(`[Dynamic Loader] Loading file: ${normalizedPath}`)
    
    const response = await fetch(normalizedPath)
    if (!response.ok) {
      console.warn(`Failed to load ${normalizedPath}: ${response.status}`)
      return ""
    }
    
    const content = await response.text()
    fileCache.set(path, content)
    console.log(`[Dynamic Loader] Loaded ${content.length} characters from ${normalizedPath}`)
    return content
  } catch (error) {
    console.warn(`Error loading ${path}:`, error)
    return ""
  }
}

async function loadMarkdownFile(filePath: string): Promise<any> {
  try {
    const content = await loadTextFile(filePath)
    if (!content) return null
    
    const { data } = matter(content)
    console.log(`[Dynamic Loader] Parsed markdown: ${filePath}`, data)
    return data
  } catch (error) {
    console.warn(`Error parsing markdown ${filePath}:`, error)
    return null
  }
}

async function processExternalReferences(item: any): Promise<void> {
  if (item.examples && Array.isArray(item.examples)) {
    for (const example of item.examples) {
      // Load terminal example content
      if (example.terminalExample) {
        const terminalContent = await loadTextFile(example.terminalExample)
        example.terminalContent = terminalContent
        console.log(`[Dynamic Loader] Loaded terminal content for ${example.id}: ${terminalContent.length} chars`)
      }
      
      // Load demo content
      if (example.content) {
        const demoContent = await loadTextFile(example.content)
        example.contentData = demoContent
        console.log(`[Dynamic Loader] Loaded demo content for ${example.id}: ${demoContent.length} chars`)
      }
    }
  }
}

async function loadContentForLanguage(language: string, page: string): Promise<ContentItem[]> {
  const cacheKey = `${language}-${page}`
  
  if (contentCache.has(cacheKey)) {
    console.log(`[Dynamic Loader] Using cached content for ${cacheKey}`)
    return contentCache.get(cacheKey)!
  }

  const contentItems: ContentItem[] = []
  
  // Content file mapping
  const contentFiles = [
    { num: "01", name: "hero" },
    { num: "02", name: "codebuddy-md" }, 
    { num: "03", name: "features" },
    { num: "04", name: "capabilities" }
  ]
  
  console.log(`[Dynamic Loader] Loading content for ${language}/${page}`)
  
  for (const file of contentFiles) {
    const fileName = `${file.num}-${file.name}.md`
    const filePath = `/content/${language}/${page}/${fileName}`
    
    console.log(`[Dynamic Loader] Processing ${filePath}`)
    
    const data = await loadMarkdownFile(filePath)
    if (data) {
      // Process external references
      await processExternalReferences(data)
      
      contentItems.push(data as ContentItem)
      console.log(`[Dynamic Loader] Successfully loaded ${fileName} with type: ${data.type}`)
    } else {
      console.warn(`[Dynamic Loader] Failed to load ${fileName}`)
    }
  }
  
  contentCache.set(cacheKey, contentItems)
  console.log(`[Dynamic Loader] Cached ${contentItems.length} items for ${cacheKey}`)
  
  return contentItems
}

export function useContent(page = "whatsnew") {
  const { language } = useI18n()
  const [content, setContent] = useState<ContentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState<"static" | "dynamic">("dynamic")

  useEffect(() => {
    async function loadContent() {
      setLoading(true)
      console.log("[Dynamic Loader] Starting content load for:", { language, page })
      
      try {
        const items = await loadContentForLanguage(language, page)
        setContent(items)
        setSource("dynamic")
        console.log("[Dynamic Loader] Content loaded successfully:", items.length, "items")
      } catch (error) {
        console.error("[Dynamic Loader] Error loading content:", error)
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
