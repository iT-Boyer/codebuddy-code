import { type NextRequest, NextResponse } from "next/server"

interface DirectoryFile {
  name: string
  type: "file" | "directory"
  path: string
}

interface ContentItem {
  metadata: any
  content: string
  filename: string
  order: number
}

// Mock content as fallback when repository is not accessible
const mockContentByPage: Record<string, ContentItem[]> = {
  whatsnew: [
    {
      filename: "01-hero.md",
      order: 1,
      metadata: {
        type: "description_installation",
        title: "Your Intelligent Coding Companion",
        description:
          "From idea to implementation in a single command. Search million-line codebases instantly. Turn complex workflows into one prompt. Your tools. Your workflow. Your codebase, evolving at thought speed.",
        installCommand: "npm install -g @tencent-ai/codebuddy-code@beta",
      },
      content: `Transform your development workflow with AI-powered coding assistance that understands your entire codebase.`,
    },
    {
      filename: "02-codebuddy-md.md",
      order: 2,
      metadata: {
        type: "description_code",
        title: "CodeBuddy.md",
        description:
          "An open-standard markdown file that functions as a comprehensive playbook for AI development assistants.",
        codeExample: `# Setup commands
- Install deps: \`npm install\`
- Start dev server: \`npm dev\`
- Run tests: \`npm test\`

## Code style
- TypeScript strict mode
- Simple queries, no templating
- Use functional patterns where possible`,
        exploreUrl: "#examples",
        howToUseUrl: "#guide",
      },
      content: `This centralized configuration eliminates the need for multiple tool-specific instruction files by providing a single source of truth for project setup, coding standards, testing procedures, and deployment guidelines that work across diverse AI coding platforms.`,
    },
    {
      filename: "03-features.md",
      order: 3,
      metadata: {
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
      },
      content: `Experience terminal-speed development with AI that understands your entire codebase and can make coordinated changes across multiple files.`,
    },
    {
      filename: "04-capabilities.md",
      order: 4,
      metadata: {
        type: "multipletab_exampls",
        title: "What Can You Do with CodeBuddy Code?",
        description: "Explore the powerful capabilities that make CodeBuddy Code your ultimate development companion.",
        tabs: [
          {
            id: "onboarding",
            title: "Faster Project Onboarding",
            description:
              "CodeBuddy Code quickly analyzes and explains your entire project. It automatically maps dependencies and structure in seconds, so you don't need to manually sift through files to understand the codebase.",
            features: [
              "Automatically maps dependencies and structure in seconds",
              "No need to manually sift through files to understand the codebase",
            ],
          },
          {
            id: "workflow",
            title: "Seamless Issue-to-PR Flow",
            description:
              "No more tool juggling. CodeBuddy Code connects directly with GitHub, GitLab and your CLI to take care of the whole workflow—reading tickets, writing code, running tests, and opening pull requests—while you stay focused.",
            features: [
              "Connects directly with GitHub, GitLab and your CLI",
              "Reads tickets, writes code, runs tests, and opens pull requests",
              "Keeps you focused on the big picture",
            ],
          },
          {
            id: "editing",
            title: "Smarter, Multi-File Edits",
            description:
              "With its deep understanding of your project's design and dependencies, CodeBuddy Code can perform complex refactors and edits across multiple files—resulting in changes that actually work, not just placeholders.",
            features: [
              "Deep understanding of project design and dependencies",
              "Complex refactors across multiple files",
              "Changes that actually work, not just placeholders",
            ],
          },
        ],
      },
      content: `Experience the power of AI-assisted development with intelligent code understanding and automated workflows.`,
    },
  ],
}

function parseDirectoryListing(html: string): DirectoryFile[] {
  const files: DirectoryFile[] = []

  const patterns = [
    // Pattern for blob links in GitLab
    /<a[^>]*href="[^"]*\/blob\/[^"]*\/([^"/]*\.md)"[^>]*(?:title="([^"]*)")?[^>]*>/g,
    // Pattern for file names in table rows
    /<td[^>]*class="[^"]*tree-item-file-name[^"]*"[^>]*>[\s\S]*?<a[^>]*>([^<]*\.md)<\/a>/g,
    // Pattern for simple file links
    /<a[^>]*>([^<]*\.md)<\/a>/g,
    // Pattern for file entries with icons
    /<span[^>]*class="[^"]*file[^"]*"[^>]*>[\s\S]*?([^<]*\.md)/g,
  ]

  patterns.forEach((pattern) => {
    let match
    while ((match = pattern.exec(html)) !== null) {
      const filename = (match[2] || match[1]).trim()
      if (filename.endsWith(".md") && filename.match(/^\d+-.*\.md$/)) {
        if (!files.some((f) => f.name === filename)) {
          files.push({
            name: filename,
            type: "file",
            path: filename,
          })
        }
      }
    }
  })

  const linkMatches = html.match(/href="[^"]*\/blob\/[^"]*\/(\d+-[^"]*\.md)"/g)
  if (linkMatches) {
    linkMatches.forEach((match) => {
      const filenameMatch = match.match(/(\d+-[^"]*\.md)/)
      if (filenameMatch) {
        const filename = filenameMatch[1]
        if (!files.some((f) => f.name === filename)) {
          files.push({
            name: filename,
            type: "file",
            path: filename,
          })
        }
      }
    })
  }

  console.log(
    `[v0] API: Found ${files.length} markdown files:`,
    files.map((f) => f.name),
  )
  return files
}

function extractOrder(filename: string): number {
  const match = filename.match(/^(\d+)-/)
  return match ? Number.parseInt(match[1], 10) : 999
}

function parseFrontMatter(content: string): { metadata: any; content: string } {
  const frontMatterRegex = /^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/
  const match = content.match(frontMatterRegex)
  if (!match) {
    return {
      metadata: { type: "description_installation" },
      content: content,
    }
  }

  try {
    const yamlContent = match[1]
    const metadata: any = {}

    const lines = yamlContent.split("\n")
    let currentKey = ""
    let currentObject: any = null
    let currentArray: any[] = []
    let inArray = false
    let inObject = false
    let objectIndent = 0
    let arrayIndent = 0

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i]
      const trimmed = line.trim()
      const indent = line.length - line.trimStart().length

      if (!trimmed || trimmed.startsWith("#")) continue

      // Handle array items with objects
      if (trimmed.startsWith("- ") && inArray) {
        // Save previous object if exists
        if (currentObject && Object.keys(currentObject).length > 0) {
          currentArray.push(currentObject)
        }

        // Start new object
        currentObject = {}
        inObject = true
        objectIndent = indent + 2

        // Check if this line has a key-value pair
        const afterDash = trimmed.substring(2).trim()
        if (afterDash.includes(":")) {
          const [key, ...valueParts] = afterDash.split(":")
          const value = valueParts
            .join(":")
            .trim()
            .replace(/^["']|["']$/g, "")
          currentObject[key.trim()] = value
        }
        continue
      }

      // Handle object properties within array items
      if (inObject && indent >= objectIndent && trimmed.includes(":")) {
        const [key, ...valueParts] = trimmed.split(":")
        const value = valueParts
          .join(":")
          .trim()
          .replace(/^["']|["']$/g, "")

        if (value === "") {
          // This might be start of a nested array (like features)
          const nextLines = []
          let j = i + 1
          while (j < lines.length) {
            const nextLine = lines[j]
            const nextTrimmed = nextLine.trim()
            const nextIndent = nextLine.length - nextLine.trimStart().length

            if (nextIndent <= indent || (!nextTrimmed.startsWith("- ") && nextTrimmed.includes(":"))) {
              break
            }

            if (nextTrimmed.startsWith("- ")) {
              nextLines.push(nextTrimmed.substring(2).trim())
            } else if (nextTrimmed && nextIndent > indent) {
              // Multi-line string continuation
              if (nextLines.length > 0) {
                nextLines[nextLines.length - 1] += " " + nextTrimmed
              }
            }
            j++
          }

          if (nextLines.length > 0) {
            currentObject[key.trim()] = nextLines
            i = j - 1 // Skip processed lines
          }
        } else if (value.startsWith("|")) {
          // Multi-line string
          const multilineContent = []
          let j = i + 1
          while (j < lines.length) {
            const nextLine = lines[j]
            const nextIndent = nextLine.length - nextLine.trimStart().length

            if (nextIndent <= indent && nextLine.trim() !== "") {
              break
            }

            if (nextLine.trim()) {
              multilineContent.push(nextLine.substring(indent + 2))
            } else {
              multilineContent.push("")
            }
            j++
          }

          currentObject[key.trim()] = multilineContent.join("\n").trim()
          i = j - 1 // Skip processed lines
        } else {
          currentObject[key.trim()] = value
        }
        continue
      }

      // Handle top-level key-value pairs
      if (trimmed.includes(":") && !inObject) {
        // Save previous array if exists
        if (inArray && currentKey && currentArray.length > 0) {
          // Add final object if exists
          if (currentObject && Object.keys(currentObject).length > 0) {
            currentArray.push(currentObject)
          }
          metadata[currentKey] = currentArray
          currentArray = []
          currentObject = null
          inArray = false
          inObject = false
        }

        const [key, ...valueParts] = trimmed.split(":")
        const value = valueParts
          .join(":")
          .trim()
          .replace(/^["']|["']$/g, "")

        if (value === "") {
          // Start of array or object
          currentKey = key.trim()
          inArray = true
          arrayIndent = indent
          currentArray = []
          currentObject = null
          inObject = false
        } else {
          metadata[key.trim()] = value
        }
      }
    }

    // 修复：确保在循环结束后保存最后的数组数据
    if (inArray && currentKey) {
      // Add final object if exists
      if (currentObject && Object.keys(currentObject).length > 0) {
        currentArray.push(currentObject)
      }
      // Save the array even if it's empty (but only if we were actually in an array)
      metadata[currentKey] = currentArray
    }

    return {
      metadata,
      content: match[2],
    }
  } catch (error) {
    console.error("Error parsing YAML front matter:", error)
    return {
      metadata: { type: "description_installation" },
      content: content,
    }
  }
}

function inferTypeFromFilename(filename: string): string {
  const name = filename.toLowerCase()
  if (name.includes("hero") || name.includes("install")) return "description_installation"
  if (name.includes("code") || name.includes("example")) return "description_code"
  if (name.includes("feature") || name.includes("capability") || name.includes("tab")) return "multipletab_exampls"
  return "description_installation"
}

async function processExamples(examples: any[], basePath: string): Promise<any[]> {
  if (!examples || !Array.isArray(examples)) {
    return examples || []
  }

  const processedExamples = []

  for (const example of examples) {
    const processedExample = { ...example }

    // Process terminalExample if it starts with @
    if (
      example.terminalExample &&
      typeof example.terminalExample === "string" &&
      example.terminalExample.startsWith("@")
    ) {
      const relativePath = example.terminalExample.substring(1) // Remove @ prefix
      const fullUrl = `https://cnb.cool/codebuddy/code/-/git/raw/main/docs/templates/content/${relativePath}`

      try {
        console.log(`[v0] API: Fetching terminal content from: ${fullUrl}`)
        const response = await fetch(fullUrl, {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            Accept: "text/plain,text/markdown,*/*",
            "Cache-Control": "max-age=300", // 5 minute cache
          },
        })

        if (response.ok) {
          const content = await response.text()
          processedExample.terminalContent = content
          console.log(`[v0] API: Successfully fetched terminal content (${content.length} chars)`)
        } else {
          console.log(`[v0] API: Failed to fetch terminal content - Status: ${response.status}`)
          processedExample.terminalContent = `# Terminal content not available\nFailed to fetch from: ${relativePath}`
        }
      } catch (error) {
        console.log(`[v0] API: Error fetching terminal content:`, error)
        processedExample.terminalContent = `# Terminal content not available\nError fetching from: ${relativePath}`
      }
    } else {
      // Use content as-is if no @ prefix
      processedExample.terminalContent = example.terminalExample
    }

    // Process content if it starts with @
    if (example.content && typeof example.content === "string" && example.content.startsWith("@")) {
      const relativePath = example.content.substring(1) // Remove @ prefix
      const fullUrl = `https://cnb.cool/codebuddy/code/-/git/raw/main/docs/templates/content/${relativePath}`

      try {
        console.log(`[v0] API: Fetching content from: ${fullUrl}`)
        const response = await fetch(fullUrl, {
          headers: {
            "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36",
            Accept: "text/html,text/plain,*/*",
            "Cache-Control": "max-age=300", // 5 minute cache
          },
        })

        if (response.ok) {
          const content = await response.text()
          processedExample.contentData = content
          console.log(`[v0] API: Successfully fetched content data (${content.length} chars)`)
        } else {
          console.log(`[v0] API: Failed to fetch content data - Status: ${response.status}`)
          processedExample.contentData = ` Content not available \n<p>Failed to fetch from: ${relativePath}</p>`
        }
      } catch (error) {
        console.log(`[v0] API: Error fetching content data:`, error)
        processedExample.contentData = ` Content not available \n<p>Error fetching from: ${relativePath}</p>`
      }
    } else {
      // Use content as-is if no @ prefix
      processedExample.contentData = example.content
    }

    processedExamples.push(processedExample)
  }

  return processedExamples
}

export async function GET(request: NextRequest, { params }: { params: { page: string } }) {
  const { page } = params
  const baseRepoUrl = "https://cnb.cool/codebuddy/code/-"
  let fetchSuccess = false // Declare fetchSuccess variable here

  try {
    console.log(`[v0] API: Loading content for page: ${page}`)

    const directoryUrl = `${baseRepoUrl}/tree/main/docs/templates/content/${page}`

    const browserHeaders = {
      "User-Agent":
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      Accept:
        "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7",
      "Accept-Language": "en-US,en;q=0.9",
      "Accept-Encoding": "gzip, deflate, br",
      "Cache-Control": "no-cache",
      Pragma: "no-cache",
      "Sec-Ch-Ua": '"Not_A Brand";v="8", "Chromium";v="120", "Google Chrome";v="120"',
      "Sec-Ch-Ua-Mobile": "?0",
      "Sec-Ch-Ua-Platform": '"Windows"',
      "Sec-Fetch-Dest": "document",
      "Sec-Fetch-Mode": "navigate",
      "Sec-Fetch-Site": "none",
      "Sec-Fetch-User": "?1",
      "Upgrade-Insecure-Requests": "1",
      Connection: "keep-alive",
      Referer: "https://cnb.cool/codebuddy/code/-/tree/main/docs/templates/content/",
    }

    const directoryResponse = await fetch(directoryUrl, {
      headers: browserHeaders,
    })

    console.log(`[v0] API: Directory fetch status: ${directoryResponse.status}`)

    if (!directoryResponse.ok) {
      console.log(`[v0] API: Repository not accessible (${directoryResponse.status}), using mock data for ${page}`)
      const mockData = mockContentByPage[page] || []
      console.log(`[v0] Successfully loaded ${mockData.length} content items from mock`)
      return NextResponse.json({ content: mockData, source: "mock" })
    }

    const html = await directoryResponse.text()
    console.log(`[v0] API: Received HTML content length: ${html.length}`)

    const files = parseDirectoryListing(html)

    if (files.length === 0) {
      console.log(`[v0] API: No files found in directory, using mock data for ${page}`)
      const mockData = mockContentByPage[page] || []
      console.log(`[v0] Successfully loaded ${mockData.length} content items from mock`)
      return NextResponse.json({ content: mockData, source: "mock" })
    }

    // Sort files by order
    const markdownFiles = files
      .filter((file) => file.name.endsWith(".md"))
      .sort((a, b) => extractOrder(a.name) - extractOrder(b.name))

    console.log(
      `[v0] API: Processing ${markdownFiles.length} markdown files in order:`,
      markdownFiles.map((f) => f.name),
    )

    const contentItems: ContentItem[] = []

    for (const file of markdownFiles) {
      const rawUrls = [
        `https://cnb.cool/codebuddy/code/-/git/raw/main/docs/templates/content/${page}/${file.name}`, // Primary format
        `https://cnb.cool/codebuddy/code/-/raw/main/docs/templates/content/${page}/${file.name}`, // Secondary format
      ]

      let content = null
      let fileSuccess = false

      for (const url of rawUrls) {
        try {
          console.log(`[v0] API: Attempting to fetch: ${url}`)

          const fileHeaders = {
            ...browserHeaders,
            Accept: "text/plain,text/markdown,text/*,*/*;q=0.8",
            "Sec-Fetch-Dest": "empty",
            "Sec-Fetch-Mode": "cors",
            Referer: directoryUrl,
          }

          const response = await fetch(url, {
            headers: fileHeaders,
          })

          if (response.ok) {
            content = await response.text()
            console.log(`[v0] API: Successfully fetched ${file.name} (${content.length} chars)`)
            fileSuccess = true
            fetchSuccess = true
            break
          } else {
            console.log(`[v0] API: Failed to fetch from ${url} - Status: ${response.status}`)
          }
        } catch (error) {
          console.log(`[v0] API: Error fetching from ${url}:`, error)
        }
      }

      if (fileSuccess && content) {
        const { metadata, content: parsedContent } = parseFrontMatter(content)

        // Process examples and attach them to tabs
        if (metadata.examples && Array.isArray(metadata.examples)) {
          console.log(`[v0] API: Processing ${metadata.examples.length} examples for ${file.name}`)
          const processedExamples = await processExamples(metadata.examples, page)
          
          // Convert examples to the format expected by the component
          const formattedExamples = processedExamples.map((example, index) => ({
            id: index + 1,
            title: example.title || `Example ${index + 1}`,
            terminal: example.terminalContent || example.terminalExample || '',
            result: example.contentData || example.content || ''
          }))
          
          // Attach examples to each tab
          if (metadata.tabs && Array.isArray(metadata.tabs)) {
            metadata.tabs = metadata.tabs.map((tab: any) => ({
              ...tab,
              examples: formattedExamples
            }))
          }
          
          // Remove the top-level examples since they're now attached to tabs
          delete metadata.examples
        }
        
        // Also check if examples are incorrectly nested inside tabs and extract them
        if (metadata.tabs && Array.isArray(metadata.tabs)) {
          const extractedExamples: any[] = []
          
          // Find and extract examples that might be incorrectly nested in tabs
          metadata.tabs = metadata.tabs.filter((tab: any) => {
            if (tab.id && tab.id.startsWith('example-')) {
              // This is actually an example, not a tab
              extractedExamples.push({
                id: tab.id,
                title: tab.title || tab.id,
                description: tab.description || '',
                terminalExample: tab.terminalExample || '',
                content: tab.content || ''
              })
              return false // Remove from tabs
            }
            return true // Keep as tab
          })
          
          // Process extracted examples if any found
          if (extractedExamples.length > 0) {
            console.log(`[v0] API: Found ${extractedExamples.length} examples incorrectly nested in tabs for ${file.name}`)
            const processedExamples = await processExamples(extractedExamples, page)
            
            // Convert examples to the format expected by the component
            const formattedExamples = processedExamples.map((example, index) => ({
              id: index + 1,
              title: example.title || `Example ${index + 1}`,
              terminal: example.terminalContent || example.terminalExample || '',
              result: example.contentData || example.content || ''
            }))
            
            // Attach examples to each remaining tab
            metadata.tabs = metadata.tabs.map((tab: any) => ({
              ...tab,
              examples: formattedExamples
            }))
          }
        }

        contentItems.push({
          filename: file.name,
          order: extractOrder(file.name),
          metadata: {
            ...metadata,
            type: metadata.type || inferTypeFromFilename(file.name),
          },
          content: parsedContent,
        })
      } else {
        const mockItem = mockContentByPage[page]?.find(
          (item) => item.filename === file.name || item.order === extractOrder(file.name),
        )

        if (mockItem) {
          console.log(`[v0] API: Using enhanced mock data for ${file.name}`)
          contentItems.push({
            ...mockItem,
            filename: file.name,
            order: extractOrder(file.name),
          })
        } else {
          console.log(`[v0] API: Creating fallback content for ${file.name}`)
          contentItems.push({
            filename: file.name,
            order: extractOrder(file.name),
            metadata: {
              type: inferTypeFromFilename(file.name),
              title: `Content from ${file.name}`,
              description: `Dynamic content loaded from ${file.name}`,
            },
            content: `Content from ${file.name} - Repository files detected but not accessible.`,
          })
        }
      }
    }

    const sortedContent = contentItems.sort((a, b) => a.order - b.order)
    console.log(
      `[v0] Successfully loaded ${sortedContent.length} content items from ${fetchSuccess ? "repository" : "enhanced-mock"}`,
    )

    return NextResponse.json({
      content: sortedContent,
      source: fetchSuccess ? "repository" : "enhanced-mock",
      filesFound: markdownFiles.map((f) => f.name),
    })
  } catch (error) {
    console.error(`[v0] API: Error loading content for ${page}:`, error)

    // Fallback to mock data
    const mockData = mockContentByPage[page] || []
    console.log(`[v0] Successfully loaded ${mockData.length} content items from mock`)
    return NextResponse.json({
      content: mockData,
      source: "mock",
      error: error instanceof Error ? error.message : "Unknown error",
    })
  }
}
