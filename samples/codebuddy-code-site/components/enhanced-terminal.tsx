"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"

interface TerminalExample {
  id: string
  title: string
  content: string
  output?: string
}

interface EnhancedTerminalProps {
  examples: TerminalExample[]
  title?: string
}

export function EnhancedTerminal({ examples, title }: EnhancedTerminalProps) {
  const [activeExample, setActiveExample] = useState(examples[0]?.id || "")
  const [activeTab, setActiveTab] = useState<"terminal" | "result">("terminal")

  const currentExample = examples.find(ex => ex.id === activeExample) || examples[0]

  if (!examples.length) return null

  return (
    <div className="space-y-4">
      {/* Title */}
      {title && (
        <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      )}

      {/* Example Selector */}
      {examples.length > 1 && (
        <div className="flex gap-2">
          {examples.map((example) => (
            <Button
              key={example.id}
              variant={activeExample === example.id ? "default" : "outline"}
              size="sm"
              onClick={() => setActiveExample(example.id)}
              className={
                activeExample === example.id
                  ? "bg-gray-900 text-white hover:bg-gray-800 border-2 border-gray-900"
                  : "bg-white text-gray-700 border-2 border-gray-300 hover:bg-gray-50"
              }
            >
              {example.title}
            </Button>
          ))}
        </div>
      )}

      {/* Terminal Window */}
      <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl border border-gray-700">
        {/* Terminal Header */}
        <div className="flex items-center justify-between px-4 py-3 bg-gray-800 border-b border-gray-700">
          {/* Traffic Light Buttons */}
          <div className="flex space-x-2">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
          </div>

          {/* Tab Selector */}
          <div className="flex gap-1">
            <button
              onClick={() => setActiveTab("terminal")}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors ${activeTab === "terminal"
                  ? "bg-gray-600 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white"
                }`}
            >
              Terminal
            </button>
            <button
              onClick={() => setActiveTab("result")}
              className={`px-3 py-1 text-xs font-medium rounded transition-colors ${activeTab === "result"
                  ? "bg-gray-600 text-white"
                  : "bg-gray-700 text-gray-300 hover:bg-gray-600 hover:text-white"
                }`}
            >
              Result
            </button>
          </div>
        </div>

        {/* Terminal Content */}
        {activeTab === "terminal" ? (
          <div className="p-6 min-h-[400px] max-h-[600px] overflow-y-auto">
            <div className="font-mono text-sm space-y-2">
              <pre className="text-green-400 leading-relaxed whitespace-pre-wrap">
                {currentExample?.content || "No terminal content available"}
              </pre>
            </div>
          </div>
        ) : (
          // Result tab - full screen display
          <div className="h-[400px] w-full">
            {currentExample?.output ? (
              // Check if output is HTML content (starts with <!DOCTYPE or <html)
              currentExample.output.trim().startsWith('<!DOCTYPE') || currentExample.output.trim().startsWith('<html') ? (
                <iframe
                  srcDoc={currentExample.output}
                  className="w-full h-full border-0 bg-white"
                  title={`${currentExample.title} Demo`}
                  sandbox="allow-scripts allow-forms allow-popups"
                />
              ) : (
                <div
                  className="w-full h-full p-4 bg-gray-800 overflow-auto"
                  dangerouslySetInnerHTML={{ __html: currentExample.output }}
                />
              )
            ) : (
              <div className="flex items-center justify-center h-full bg-gray-800">
                <div className="text-center">
                  <div className="text-orange-400 font-mono text-lg mb-4">✦ Cogitating...</div>
                  <div className="text-gray-400 text-xs">
                    Click "Terminal" to see the command execution
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

