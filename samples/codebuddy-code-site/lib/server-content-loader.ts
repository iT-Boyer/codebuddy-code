import { readFileSync, existsSync } from "fs"
import { join } from "path"
import matter from "gray-matter"

export interface ContentItem {
  type: "description_installation" | "description_code" | "multipletab_exampls" | "interactive_demo"
  title: string
  description: string
  [key: string]: any
}

function loadTextFile(relativePath: string): string {
  try {
    const fullPath = join(process.cwd(), relativePath)
    if (!existsSync(fullPath)) {
      console.warn(`File not found: ${fullPath}`)
      return ""
    }
    const content = readFileSync(fullPath, "utf-8")
    console.log(`[Server Loader] Loaded ${content.length} characters from ${relativePath}`)
    return content
  } catch (error) {
    console.warn(`Error loading ${relativePath}:`, error)
    return ""
  }
}

function loadMarkdownFile(relativePath: string): any {
  try {
    const content = loadTextFile(relativePath)
    if (!content) return null
    
    const { data } = matter(content)
    console.log(`[Server Loader] Parsed markdown: ${relativePath}`, data.type)
    return data
  } catch (error) {
    console.warn(`Error parsing markdown ${relativePath}:`, error)
    return null
  }
}

function processExternalReferences(item: any): void {
  if (item.examples && Array.isArray(item.examples)) {
    for (const example of item.examples) {
      // Load terminal example content
      if (example.terminalExample) {
        const terminalContent = loadTextFile(example.terminalExample)
        example.terminalContent = terminalContent
        console.log(`[Server Loader] Loaded terminal content for ${example.id}: ${terminalContent.length} chars`)
      }
      
      // Load demo content  
      if (example.content) {
        const demoContent = loadTextFile(example.content)
        example.contentData = demoContent
        console.log(`[Server Loader] Loaded demo content for ${example.id}: ${demoContent.length} chars`)
      }
    }
  }
}

export function loadContentForLanguage(language: string, page: string): ContentItem[] {
  const contentItems: ContentItem[] = []
  
  // Content file mapping
  const contentFiles = [
    { num: "01", name: "hero" },
    { num: "02", name: "codebuddy-md" }, 
    { num: "03", name: "features" },
    { num: "04", name: "capabilities" }
  ]
  
  console.log(`[Server Loader] Loading content for ${language}/${page}`)
  
  for (const file of contentFiles) {
    const fileName = `${file.num}-${file.name}.md`
    const filePath = `content/${language}/${page}/${fileName}`
    
    console.log(`[Server Loader] Processing ${filePath}`)
    
    const data = loadMarkdownFile(filePath)
    if (data) {
      // Process external references
      processExternalReferences(data)
      
      contentItems.push(data as ContentItem)
      console.log(`[Server Loader] Successfully loaded ${fileName} with type: ${data.type}`)
    } else {
      console.warn(`[Server Loader] Failed to load ${fileName}`)
    }
  }
  
  console.log(`[Server Loader] Loaded ${contentItems.length} items for ${language}/${page}`)
  return contentItems
}
