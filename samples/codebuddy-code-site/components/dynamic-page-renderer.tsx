"use client"

import { useEffect, useState } from "react"
import { usePathname } from "next/navigation"
import type { ContentItem } from "@/lib/dynamic-content-loader"
import { ContentRenderer } from "./content-renderer"
import { Header } from "./header"

interface DynamicPageRendererProps {
  pageName?: string
}

export function DynamicPageRenderer({ pageName }: DynamicPageRendererProps) {
  const pathname = usePathname()
  const [content, setContent] = useState<ContentItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [source, setSource] = useState<"repository" | "mock" | null>(null)

  const currentPageName = pageName || pathname.slice(1) || "whatsnew"

  useEffect(() => {
    async function loadContent() {
      try {
        setLoading(true)
        setError(null)

        console.log(`[v0] Loading content for page: ${currentPageName}`)

        const response = await fetch(`/api/content/${currentPageName}`)
        if (!response.ok) {
          throw new Error(`Failed to fetch content: ${response.statusText}`)
        }

        const data = await response.json()
        setContent(data.content || [])
        setSource(data.source)

        if (data.content.length === 0) {
          throw new Error(`No content found for page: ${currentPageName}`)
        }

        console.log(`[v0] Successfully loaded ${data.content.length} content items from ${data.source}`)
      } catch (err) {
        const errorMessage = `Failed to load content for page: ${currentPageName}`
        setError(errorMessage)
        console.error("[v0] Error loading content:", err)
      } finally {
        setLoading(false)
      }
    }

    loadContent()
  }, [currentPageName])

  if (loading) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading {currentPageName} content...</p>
          </div>
        </main>
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Header />
        <main className="flex items-center justify-center min-h-[50vh]">
          <div className="text-center max-w-md">
            <div className="text-6xl mb-4">🔍</div>
            <h2 className="text-2xl font-bold mb-2">Content Not Found</h2>
            <p className="text-muted-foreground mb-4">{error}</p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>Expected repository path:</p>
              <code className="bg-muted px-2 py-1 rounded text-xs">docs/templates/content/{currentPageName}/*.md</code>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="mt-6 px-4 py-2 bg-primary text-primary-foreground rounded-md hover:bg-primary/90"
            >
              Retry
            </button>
          </div>
        </main>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      {source === "mock" && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 text-sm">
          <p className="text-yellow-800">
            <strong>Demo Mode:</strong> Using mock content. Repository content will be loaded when available.
          </p>
        </div>
      )}
      <main className="relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)] pointer-events-none" />
        {content.map((item, index) => (
          <ContentRenderer key={`${item.filename}-${index}`} content={item} />
        ))}
      </main>
    </div>
  )
}
