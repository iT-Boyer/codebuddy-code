import type { ContentItem } from "@/lib/dynamic-content-loader"
import { DescriptionInstallation } from "./content-types/description-installation"
import { DescriptionCode } from "./content-types/description-code"
import { MultipletabExamples } from "./content-types/multipletab-examples"

interface ContentRendererProps {
  content: ContentItem
}

export function ContentRenderer({ content }: ContentRendererProps) {
  const { metadata, content: markdownContent } = content

  switch (metadata.type) {
    case "description_installation":
      return (
        <DescriptionInstallation
          title={metadata.title || "Your Intelligent Coding Companion"}
          description={metadata.description || "From idea to implementation in a single command."}
          installCommand={metadata.installCommand || "npm install -g @tencent-ai/codebuddy-code@beta"}
          content={markdownContent}
        />
      )

    case "description_code":
      return (
        <DescriptionCode
          title={metadata.title || "CodeBuddy.md"}
          description={
            metadata.description ||
            "An open-standard markdown file that functions as a comprehensive playbook for AI development assistants."
          }
          codeExample={
            metadata.codeExample ||
            "# Setup commands\n- Install deps: `npm install`\n- Start dev server: `npm dev`\n- Run tests: `npm test`"
          }
          exploreUrl={metadata.exploreUrl}
          howToUseUrl={metadata.howToUseUrl}
          content={markdownContent}
        />
      )

    case "multipletab_exampls":
      return (
        <MultipletabExamples
          title={metadata.title || "What Can You Do with CodeBuddy Code?"}
          description={
            metadata.description || "Explore the powerful features that make CodeBuddy your ultimate coding companion."
          }
          tabs={
            metadata.tabs || [
              {
                id: "onboarding",
                title: "Faster Project Onboarding",
                description: "CodeBuddy Code quickly analyzes and explains your entire project.",
                features: [
                  "Automatically maps dependencies and structure in seconds",
                  "No need to manually sift through files to understand the codebase",
                ],
              },
            ]
          }
          content={markdownContent}
        />
      )

    default:
      return (
        <div className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-6">{metadata.title || "Content"}</h2>
            <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-6">
              <p className="text-yellow-800">
                <strong>Unknown content type:</strong> {metadata.type}
              </p>
            </div>
            <div className="prose prose-lg max-w-none">
              <pre className="whitespace-pre-wrap bg-gray-100 p-4 rounded">{markdownContent}</pre>
            </div>
          </div>
        </div>
      )
  }
}
