import { NextRequest, NextResponse } from "next/server"
import { loadContentForLanguage } from "@/lib/server-content-loader"

export async function GET(
  request: NextRequest,
  { params }: { params: { params: string[] } }
) {
  try {
    const [language, page] = params.params
    
    if (!language || !page) {
      return NextResponse.json(
        { error: "Language and page are required" },
        { status: 400 }
      )
    }

    console.log(`[API] Loading content for ${language}/${page}`)
    
    const content = loadContentForLanguage(language, page)
    
    return NextResponse.json({
      content,
      language,
      page,
      source: "server",
      timestamp: new Date().toISOString()
    })
    
  } catch (error) {
    console.error("[API] Error loading content:", error)
    return NextResponse.json(
      { error: "Failed to load content" },
      { status: 500 }
    )
  }
}
