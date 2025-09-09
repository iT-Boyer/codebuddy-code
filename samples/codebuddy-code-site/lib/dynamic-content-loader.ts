interface ContentMetadata {
  type: "description_installation" | "description_code" | "multipletab_exampls" | "default"
  title?: string
  description?: string
  order?: number
  // For description_installation
  installCommand?: string
  // For description_code
  codeExample?: string
  exploreUrl?: string
  howToUseUrl?: string
  // For multipletab_exampls
  tabs?: Array<{
    id: string
    title: string
    description: string
    features: string[]
    terminalExample?: string
  }>
  [key: string]: any
}

interface ContentItem {
  metadata: ContentMetadata
  content: string
  filename: string
  order: number
}

interface DirectoryFile {
  name: string
  type: "file" | "directory"
  path: string
}

export class DynamicContentLoader {
  private baseRepoUrl = "https://cnb.cool/codebuddy/code/-"

  constructor(private pageName: string) {}

  // Get the repository path for the current page
  private getContentPath(): string {
    return `${this.baseRepoUrl}/tree/main/docs/templates/content/${this.pageName}`
  }

  private getRawContentPath(): string {
    return `${this.baseRepoUrl}/raw/main/docs/templates/content/${this.pageName}`
  }

  // Extract file list from GitLab directory page HTML
  private parseDirectoryListing(html: string): DirectoryFile[] {
    const files: DirectoryFile[] = []

    // Look for file links in GitLab's HTML structure
    const fileRegex = /<a[^>]*href="[^"]*\/blob\/[^"]*\/([^"]*\.md)"[^>]*>([^<]*)<\/a>/g
    let match

    while ((match = fileRegex.exec(html)) !== null) {
      const filename = match[2].trim()
      if (filename.endsWith(".md")) {
        files.push({
          name: filename,
          type: "file",
          path: match[1],
        })
      }
    }

    return files
  }

  // Extract order number from filename (e.g., "01-hero.md" -> 1)
  private extractOrder(filename: string): number {
    const match = filename.match(/^(\d+)-/)
    return match ? Number.parseInt(match[1], 10) : 999
  }

  // Parse YAML front matter from markdown content
  private parseFrontMatter(content: string): { metadata: ContentMetadata; content: string } {
    const frontMatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/
    const match = content.match(frontMatterRegex)

    if (!match) {
      return {
        metadata: { type: "default" },
        content: content,
      }
    }

    try {
      const yamlContent = match[1]
      const metadata: ContentMetadata = {}

      yamlContent.split("\n").forEach((line) => {
        const [key, ...valueParts] = line.split(":")
        if (key && valueParts.length > 0) {
          const value = valueParts
            .join(":")
            .trim()
            .replace(/^["']|["']$/g, "")
          metadata[key.trim()] = value
        }
      })

      return {
        metadata,
        content: match[2],
      }
    } catch (error) {
      console.error("Error parsing YAML front matter:", error)
      return {
        metadata: { type: "default" },
        content: content,
      }
    }
  }

  // Fetch directory listing and get all markdown files
  async fetchDirectoryFiles(): Promise<DirectoryFile[]> {
    try {
      const response = await fetch(this.getContentPath())
      if (!response.ok) {
        throw new Error(`Failed to fetch directory: ${response.statusText}`)
      }

      const html = await response.text()
      return this.parseDirectoryListing(html)
    } catch (error) {
      console.error(`Error fetching directory for ${this.pageName}:`, error)
      return []
    }
  }

  // Fetch individual markdown file content
  async fetchFileContent(filename: string): Promise<string> {
    try {
      const response = await fetch(`${this.getRawContentPath()}/${filename}`)
      if (!response.ok) {
        throw new Error(`Failed to fetch file ${filename}: ${response.statusText}`)
      }

      return await response.text()
    } catch (error) {
      console.error(`Error fetching file ${filename}:`, error)
      return ""
    }
  }

  // Main method to load all content for the page
  async loadContent(): Promise<ContentItem[]> {
    try {
      console.log(`[v0] Loading content for page: ${this.pageName}`)

      // Get all markdown files in the directory
      const files = await this.fetchDirectoryFiles()
      console.log(
        `[v0] Found ${files.length} files:`,
        files.map((f) => f.name),
      )

      // Filter only markdown files and sort by order
      const markdownFiles = files
        .filter((file) => file.name.endsWith(".md"))
        .sort((a, b) => this.extractOrder(a.name) - this.extractOrder(b.name))

      // Fetch content for each file
      const contentItems: ContentItem[] = []

      for (const file of markdownFiles) {
        console.log(`[v0] Fetching content for: ${file.name}`)
        const rawContent = await this.fetchFileContent(file.name)

        if (rawContent) {
          const { metadata, content } = this.parseFrontMatter(rawContent)

          contentItems.push({
            filename: file.name,
            order: this.extractOrder(file.name),
            metadata: {
              ...metadata,
              type: metadata.type || this.inferTypeFromFilename(file.name),
            },
            content,
          })
        }
      }

      console.log(`[v0] Successfully loaded ${contentItems.length} content items`)
      return contentItems.sort((a, b) => a.order - b.order)
    } catch (error) {
      console.error(`[v0] Error loading content for ${this.pageName}:`, error)
      return []
    }
  }

  // Infer content type from filename if not specified in front matter
  private inferTypeFromFilename(filename: string): string {
    const name = filename.toLowerCase()
    if (name.includes("hero") || name.includes("install")) return "description_installation"
    if (name.includes("code") || name.includes("example")) return "description_code"
    if (name.includes("feature") || name.includes("capability") || name.includes("tab")) return "multipletab_exampls"
    return "default"
  }
}

// Convenience function to create loader and fetch content
export async function loadPageContent(pageName: string): Promise<ContentItem[]> {
  try {
    console.log(`[v0] Loading content for page: ${pageName}`)

    const response = await fetch(`/api/content/${pageName}`)
    if (!response.ok) {
      throw new Error(`Failed to fetch content: ${response.statusText}`)
    }

    const data = await response.json()
    console.log(`[v0] Content loaded from ${data.source} with ${data.content.length} items`)

    if (data.error) {
      console.warn(`[v0] API warning: ${data.error}`)
    }

    return data.content || []
  } catch (error) {
    console.error(`[v0] Error loading content for ${pageName}:`, error)
    return []
  }
}

export type { ContentItem, ContentMetadata, DirectoryFile }
