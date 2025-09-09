export interface ContentMetadata {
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
    examples?: Array<{
      id: number
      title: string
      terminal: string
      result: string
    }>
  }>
  examples?: Array<{
    id: string
    title: string
    description: string
    terminalExample: string
    content: string
    terminalContent?: string
    contentData?: string
  }>
  [key: string]: any
}

export interface ContentItem {
  metadata: ContentMetadata
  content: string
  filename: string
  order: number
}

export interface ComponentProps {
  title?: string
  description?: string
  content: string
}

export interface DescriptionInstallationProps extends ComponentProps {
  installCommand: string
}

export interface DescriptionCodeProps extends ComponentProps {
  codeExample: string
  exploreUrl?: string
  howToUseUrl?: string
}

export interface MultipletabExamplesProps extends ComponentProps {
  tabs: Array<{
    id: string
    title: string
    description: string
    features: string[]
    terminalExample?: string
    examples?: Array<{
      id: number
      title: string
      terminal: string
      result: string
    }>
  }>
}
