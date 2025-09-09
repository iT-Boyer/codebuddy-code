"use client"

import { useState } from "react"

interface DemoExample {
  id: string
  title: string
  description?: string
  terminalContent?: string
  contentData?: string
}

interface InteractiveDemoSectionProps {
  title?: string
  description?: string
  examples?: DemoExample[]
}

export function InteractiveDemoSection({ 
  title = "Interact with CodeBuddy Code",
  description,
  examples = []
}: InteractiveDemoSectionProps) {
  const [activeExample, setActiveExample] = useState<string>(examples[0]?.id || "")
  const [activeTab, setActiveTab] = useState<"terminal" | "result">("terminal")

  const currentExample = examples.find(ex => ex.id === activeExample) || examples[0]

  if (!examples.length) {
    return null
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{title}</h2>
          {description && (
            <p className="text-xl text-gray-600 mb-6">{description}</p>
          )}
          
          {/* Example selector */}
          {examples.length > 1 && (
            <div className="flex gap-2 mb-6">
              {examples.map((example) => (
              <button
                key={example.id}
                onClick={() => setActiveExample(example.id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeExample === example.id
                    ? "bg-gray-900 text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {example.title}
              </button>
              ))}
            </div>
          )}

          {/* Terminal window */}
          <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
            {/* Terminal header with traffic lights and tabs */}
            <div className="flex items-center justify-between px-4 py-3 bg-gray-800">
              {/* Traffic light buttons */}
              <div className="flex space-x-2">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
              </div>

              {/* Tab switcher */}
              <div className="flex gap-1">
                <button
                  onClick={() => setActiveTab("terminal")}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                    activeTab === "terminal"
                      ? "bg-gray-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  Terminal
                </button>
                <button
                  onClick={() => setActiveTab("result")}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors ${
                    activeTab === "result"
                      ? "bg-gray-600 text-white"
                      : "bg-gray-700 text-gray-300 hover:bg-gray-600"
                  }`}
                >
                  Result
                </button>
              </div>
            </div>

            {/* Terminal content */}
            <div className="p-6 min-h-[400px]">
              {activeTab === "terminal" ? (
                <div className="font-mono text-sm">
                  {currentExample?.terminalContent ? (
                    <pre className="text-green-400 leading-relaxed whitespace-pre-wrap">
                      {currentExample.terminalContent}
                    </pre>
                  ) : (
                    <div className="text-gray-400 text-sm">
                      No terminal content available for {currentExample?.title || "this example"}
                    </div>
                  )}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full">
                  {currentExample?.contentData ? (
                    <div 
                      className="text-gray-300 text-sm w-full"
                      dangerouslySetInnerHTML={{ __html: currentExample.contentData }}
                    />
                  ) : (
                    <div className="text-center">
                      <div className="text-orange-400 font-mono text-lg mb-4">✦ Cogitating...</div>
                      <div className="text-gray-400 text-sm">
                        Click "Terminal" to see the command execution
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

