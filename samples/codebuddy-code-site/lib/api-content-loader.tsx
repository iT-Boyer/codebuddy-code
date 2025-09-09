"use client"

import { useI18n } from "./i18n-context"
import { useState, useEffect } from "react"

export interface ContentItem {
  type: "description_installation" | "description_code" | "multipletab_exampls" | "interactive_demo"
  title: string
  description: string
  [key: string]: any
}

interface ContentResponse {
  content: ContentItem[]
  language: string
  page: string
  source: string
  timestamp: string
}

// Cache for loaded content
const contentCache = new Map<string, ContentItem[]>()

export function useContent(page = "whatsnew") {
  const { language } = useI18n()
  const [content, setContent] = useState<ContentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [source, setSource] = useState<"api" | "cache">("api")

  useEffect(() => {
    async function loadContent() {
      const cacheKey = `${language}-${page}`
      
      // Check cache first
      if (contentCache.has(cacheKey)) {
        console.log("[API Loader] Using cached content for:", cacheKey)
        setContent(contentCache.get(cacheKey)!)
        setSource("cache")
        setLoading(false)
        return
      }

      setLoading(true)
      console.log("[API Loader] Loading content via API for:", { language, page })
      
      try {
        const response = await fetch(`/api/content/${language}/${page}`)
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`)
        }
        
        const data: ContentResponse = await response.json()
        
        // Cache the content
        contentCache.set(cacheKey, data.content)
        
        setContent(data.content)
        setSource("api")
        
        console.log("[API Loader] Loaded content successfully:", {
          items: data.content.length,
          source: data.source,
          timestamp: data.timestamp
        })
        
      } catch (error) {
        console.error("[API Loader] Error loading content:", error)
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
    source,
  }
}
