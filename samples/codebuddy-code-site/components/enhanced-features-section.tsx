"use client"

import { useState } from "react"
import { EnhancedTerminal } from "./enhanced-terminal"

interface FeatureTab {
  id: string
  title: string
  description: string
  icon?: string
  features?: string[]
}

interface TerminalExample {
  id: string
  title: string
  terminalContent?: string
  contentData?: string
  output?: string
}

interface EnhancedFeaturesSectionProps {
  title?: string
  description?: string
  tabs?: FeatureTab[]
  examples?: TerminalExample[]
}

export function EnhancedFeaturesSection({ 
  title = "Deep coding at terminal speed", 
  description = "Codebuddy Code integrates the full power of large models directly into your terminal, providing deep codebase awareness and the ability to edit files and execute commands seamlessly in your environment.",
  tabs = [],
  examples = []
}: EnhancedFeaturesSectionProps) {
  const [activeFeature, setActiveFeature] = useState(tabs[0]?.id || "")
  
  const currentFeature = tabs.find(f => f.id === activeFeature) || tabs[0]

  // Convert examples to terminal format
  const terminalExamples = examples.map(ex => ({
    id: ex.id,
    title: ex.title,
    content: ex.terminalContent || "No terminal content available",
    output: ex.contentData || ex.output // Support both contentData and output
  }))

  if (!tabs.length) {
    return null
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {description}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left side - Feature tabs */}
          <div className="space-y-4">
            <div className="flex flex-col space-y-2">
              {tabs.map((feature) => (
                <button
                  key={feature.id}
                  onClick={() => setActiveFeature(feature.id)}
                  className={`text-left p-4 rounded-lg transition-all duration-200 ${
                    activeFeature === feature.id 
                      ? "bg-blue-600 text-white shadow-lg" 
                      : "bg-white text-gray-700 hover:bg-gray-100 shadow-sm"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {feature.icon && <span className="text-2xl">{feature.icon}</span>}
                    <div>
                      <h3 className="font-semibold mb-2">{feature.title}</h3>
                      <p className={`text-sm ${
                        activeFeature === feature.id ? "text-blue-100" : "text-gray-600"
                      }`}>
                        {feature.description}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Key Features for active feature */}
            {currentFeature?.features && currentFeature.features.length > 0 && (
              <div className="bg-white rounded-lg p-6 shadow-sm">
                <h4 className="font-semibold text-gray-900 mb-4">Key Features:</h4>
                <ul className="space-y-2">
                  {currentFeature.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <span className="text-green-600 mt-1">•</span>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right side - Terminal examples */}
          <div className="space-y-4">
            <EnhancedTerminal 
              examples={terminalExamples}
            />
          </div>
        </div>
      </div>
    </section>
  )
}

