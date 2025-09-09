"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface Tab {
  id: string
  title: string
  description: string
  features: string[]
}

interface Example {
  id: string
  title: string
  description: string
  terminalContent: string
  contentData: string
}

interface MultipletabExamplesProps {
  title: string
  description: string
  tabs: Tab[]
  examples: Example[]
}

export function MultipletabExamples({ title, description, tabs = [], examples = [] }: MultipletabExamplesProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || "")
  const [activeExample, setActiveExample] = useState(examples[0]?.id || "")
  const [viewMode, setViewMode] = useState<"TERM" | "OUT">("TERM")

  if (!tabs.length) {
    return null
  }

  const currentTab = tabs.find((tab) => tab.id === activeTab) || tabs[0]
  const currentExample = examples.find((example) => example.id === activeExample) || examples[0]

  // If current example has no contentData and we're in OUT mode, switch to TERM mode
  if (viewMode === "OUT" && (!currentExample?.contentData || !currentExample.contentData.trim())) {
    setViewMode("TERM")
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">{description}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left side - Tabs */}
          <div className="space-y-4">
            <div className="flex flex-col space-y-2">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`text-left p-4 rounded-lg transition-colors ${activeTab === tab.id ? "bg-blue-600 text-white" : "bg-white text-gray-700 hover:bg-gray-100"
                    }`}
                >
                  <h3 className="font-semibold mb-2">{tab.title}</h3>
                  <p className={`text-sm ${activeTab === tab.id ? "text-blue-100" : "text-gray-600"}`}>
                    {tab.description}
                  </p>
                </button>
              ))}
            </div>

            {/* Features list for active tab */}
            {currentTab && (
              <div className="bg-white rounded-lg p-6">
                <h4 className="font-semibold text-gray-900 mb-4">Key Features:</h4>
                <ul className="space-y-2">
                  {currentTab.features.map((feature, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-700">
                      <span className="text-green-600 mt-1">•</span>
                      <span className="text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Right side - Examples */}
          <div className="space-y-4">
            {examples.length > 0 && (
              <>
                {/* Example selector */}
                {examples.length > 1 && (
                  <div className="flex gap-2">
                    {examples.map((example) => (
                      <button
                        key={example.id}
                        onClick={() => setActiveExample(example.id)}
                        className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors border-2 ${activeExample === example.id
                          ? "bg-blue-600 text-white border-blue-600 hover:bg-blue-700"
                          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50 hover:border-gray-400"
                          }`}
                      >
                        {example.title}
                      </button>
                    ))}
                  </div>
                )}

                {/* Terminal/Output viewer */}
                <div className="bg-gray-900 rounded-lg overflow-hidden">
                  <div className="flex items-center justify-between px-4 py-2 bg-gray-800">
                    <div className="flex gap-2">
                      <button
                        onClick={() => setViewMode("TERM")}
                        className={`px-3 py-1 text-xs font-medium rounded transition-colors ${viewMode === "TERM"
                          ? "bg-gray-600 text-white"
                          : "bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white"
                          }`}
                      >
                        TERM
                      </button>
                      {currentExample?.contentData && currentExample.contentData.trim() && (
                        <button
                          onClick={() => setViewMode("OUT")}
                          className={`px-3 py-1 text-xs font-medium rounded transition-colors ${viewMode === "OUT"
                            ? "bg-gray-600 text-white"
                            : "bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white"
                            }`}
                        >
                          OUT
                        </button>
                      )}
                    </div>
                  </div>

                  <div className="p-4 min-h-[300px]">
                    {viewMode === "TERM" ? (
                      <pre className="text-green-400 text-sm font-mono whitespace-pre-wrap">
                        {currentExample?.terminalContent || "No terminal content available"}
                      </pre>
                    ) : (
                      <div
                        className="text-gray-300 text-sm"
                        dangerouslySetInnerHTML={{
                          __html: currentExample?.contentData || "<p>No output content available</p>",
                        }}
                      />
                    )}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
