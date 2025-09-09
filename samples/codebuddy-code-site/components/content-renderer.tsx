"use client"

import { DescriptionInstallation } from "./content-types/description-installation"
import { DescriptionCode } from "./content-types/description-code"
import { MultipletabExamples } from "./content-types/multipletab-examples"
import { EnhancedFeaturesSection } from "./enhanced-features-section"
import { InteractiveDemoSection } from "./interactive-demo-section"
import type { ContentItem } from "@/lib/build-time-content-loader"

interface ContentRendererProps {
  content: ContentItem[]
}

export function ContentRenderer({ content }: ContentRendererProps) {
  return (
    <div>
      {content.map((item, index) => {
        switch (item.type) {
          case "description_installation":
            return (
              <DescriptionInstallation
                key={index}
                title={item.title}
                description={item.description}
                installation={item.installation}
              />
            )

          case "description_code":
            return (
              <DescriptionCode
                key={index}
                title={item.title}
                description={item.description}
                details={item.details}
                code={item.code}
                copyable={item.copyable}
                actions={item.actions}
              />
            )

          case "multipletab_exampls":
            return (
              <EnhancedFeaturesSection
                key={index}
                title={item.title}
                description={item.description}
                tabs={item.tabs || []}
                examples={item.examples || []}
              />
            )

          case "interactive_demo":
            return (
              <InteractiveDemoSection 
                key={index}
                title={item.title}
                description={item.description}
                examples={item.examples || []}
              />
            )

          default:
            return null
        }
      })}
    </div>
  )
}
