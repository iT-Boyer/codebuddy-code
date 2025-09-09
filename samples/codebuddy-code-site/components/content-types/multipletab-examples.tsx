"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"

interface ExampleContent {
  id: number
  title: string
  terminal: string
  result: string
}

interface TabContent {
  id: string
  title: string
  description: string
  features: string[]
  examples: ExampleContent[]
}

interface MultipletabExamplesProps {
  title: string
  description: string
  tabs: TabContent[]
  content: string
}

const ROBOT_ACTIONS = [
  "Waking",
  "Booting",
  "Scanning",
  "Charging",
  "Updating",
  "Syncing",
  "Processing",
  "Browsing",
  "Calculating",
  "Pairing",
]

export function MultipletabExamples({ title, description, tabs, content }: MultipletabExamplesProps) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id || "")
  const [activeExample, setActiveExample] = useState(1)
  const [terminalView, setTerminalView] = useState<"terminal" | "result">("terminal")
  const [isLoading, setIsLoading] = useState(false)
  const [currentActionIndex, setCurrentActionIndex] = useState(0)

  useEffect(() => {
    if (isLoading) {
      const timer = setInterval(() => {
        setCurrentActionIndex((prev) => (prev + 1) % ROBOT_ACTIONS.length)
      }, 800)
      return () => clearInterval(timer)
    }
  }, [isLoading])

  const activeTabContent = tabs.find((tab) => tab.id === activeTab)

  const getCurrentExample = (): ExampleContent | undefined => {
    if (!activeTabContent?.examples) {
      return {
        id: activeExample,
        title: `Example ${activeExample}`,
        terminal: activeTabContent?.terminalExample || "",
        result: activeTabContent?.resultExample || getDefaultResultContent(),
      }
    }
    return activeTabContent.examples.find((ex) => ex.id === activeExample) || activeTabContent.examples[0]
  }

  const getDefaultResultContent = () => {
    return `✅ Build completed successfully!

📊 Project Analysis:
- Files processed: 12
- Components created: 8
- Tests passed: 24/24
- Build time: 2.3s

🚀 Ready for deployment!

Preview URL: https://your-app.vercel.app
Local server: http://localhost:3000

📝 Next steps:
1. Review the generated components
2. Test the interactive features
3. Deploy to production`
  }

  const currentExample = getCurrentExample()

  const handleExampleChange = (exampleId: number) => {
    setActiveExample(exampleId)
    setIsLoading(true)
    setCurrentActionIndex(0)
    setTimeout(() => {
      setIsLoading(false)
    }, 3000)
  }

  const handleTerminalViewChange = (view: "terminal" | "result") => {
    setTerminalView(view)
    setIsLoading(true)
    setCurrentActionIndex(0)
    setTimeout(() => {
      setIsLoading(false)
    }, 2000)
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">{description}</p>
        </div>

        {content && (
          <div className="prose prose-lg max-w-none text-gray-600 mb-12 text-center">
            <div dangerouslySetInnerHTML={{ __html: content }} />
          </div>
        )}

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-8">
            <div className="flex flex-wrap gap-3 mb-8 p-1 bg-gray-100 rounded-lg">
              {tabs.map((tab) => (
                <Button
                  key={tab.id}
                  variant={activeTab === tab.id ? "default" : "ghost"}
                  onClick={() => setActiveTab(tab.id)}
                  className={`
                    px-6 py-3 text-sm font-medium transition-all duration-200 rounded-md
                    ${
                      activeTab === tab.id
                        ? "bg-white text-gray-900 shadow-sm border border-gray-200"
                        : "text-gray-600 hover:text-gray-900 hover:bg-white/50"
                    }
                  `}
                >
                  {tab.title}
                </Button>
              ))}
            </div>

            {activeTabContent && (
              <div className="space-y-6">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">{activeTabContent.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{activeTabContent.description}</p>
                </div>

                <div className="space-y-3">
                  {activeTabContent.features.map((feature, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="lg:pl-8">
            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">Interact with Claude Code</h3>
                <div className="flex space-x-1 bg-gray-200 rounded-full p-1">
                  {activeTabContent?.examples ? (
                    activeTabContent.examples.map((example) => (
                      <Button
                        key={example.id}
                        size="sm"
                        variant="ghost"
                        onClick={() => handleExampleChange(example.id)}
                        className={`px-4 py-1 text-sm rounded-full transition-all duration-200 ${
                          activeExample === example.id
                            ? "bg-white text-gray-900 shadow-sm"
                            : "text-gray-600 hover:bg-white/50"
                        }`}
                      >
                        {example.title}
                      </Button>
                    ))
                  ) : (
                    <>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleExampleChange(1)}
                        className={`px-4 py-1 text-sm rounded-full transition-all duration-200 ${
                          activeExample === 1 ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:bg-white/50"
                        }`}
                      >
                        Example 1
                      </Button>
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={() => handleExampleChange(2)}
                        className={`px-4 py-1 text-sm rounded-full transition-all duration-200 ${
                          activeExample === 2 ? "bg-white text-gray-900 shadow-sm" : "text-gray-600 hover:bg-white/50"
                        }`}
                      >
                        Example 2
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </div>

            {currentExample && (currentExample.terminal || currentExample.result) && (
              <div className="bg-black rounded-lg shadow-2xl border border-gray-800 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2 bg-gray-900 border-b border-gray-800">
                  <div className="flex items-center space-x-3">
                    <div className="flex space-x-1.5">
                      <div className="w-3 h-3 bg-red-500 rounded-full shadow-sm"></div>
                      <div className="w-3 h-3 bg-yellow-500 rounded-full shadow-sm"></div>
                      <div className="w-3 h-3 bg-green-500 rounded-full shadow-sm"></div>
                    </div>
                    <span className="text-gray-400 text-xs font-mono">~/codebuddy-terminal</span>
                  </div>

                  <div className="flex items-center bg-gray-800 rounded border border-gray-700 overflow-hidden">
                    <button
                      onClick={() => handleTerminalViewChange("terminal")}
                      className={`
                        px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-all duration-200 relative
                        ${
                          terminalView === "terminal"
                            ? "bg-green-600 text-black font-bold shadow-inner"
                            : "text-green-400 hover:bg-gray-700 hover:text-green-300"
                        }
                      `}
                    >
                      {terminalView === "terminal" && (
                        <span className="absolute left-1 top-1/2 transform -translate-y-1/2 text-black">▶</span>
                      )}
                      <span className={terminalView === "terminal" ? "ml-3" : ""}>TERM</span>
                    </button>
                    <div className="w-px h-6 bg-gray-600"></div>
                    <button
                      onClick={() => handleTerminalViewChange("result")}
                      className={`
                        px-4 py-1.5 text-xs font-mono uppercase tracking-wider transition-all duration-200 relative
                        ${
                          terminalView === "result"
                            ? "bg-blue-600 text-black font-bold shadow-inner"
                            : "text-blue-400 hover:bg-gray-700 hover:text-blue-300"
                        }
                      `}
                    >
                      {terminalView === "result" && (
                        <span className="absolute left-1 top-1/2 transform -translate-y-1/2 text-black">▶</span>
                      )}
                      <span className={terminalView === "result" ? "ml-3" : ""}>OUT</span>
                    </button>
                  </div>
                </div>

                <div className="p-4 bg-black min-h-[400px] relative">
                  <div className="flex items-center space-x-2 mb-2">
                    <span className="text-green-400 font-mono text-sm">user@codebuddy:~$</span>
                    <div className="w-2 h-4 bg-green-400 animate-pulse"></div>
                  </div>

                  {isLoading ? (
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <div className="animate-spin text-[#56B4FF] font-mono text-sm">✺</div>
                        <span className="text-[#56B4FF] font-mono text-sm">{ROBOT_ACTIONS[currentActionIndex]}...</span>
                      </div>
                    </div>
                  ) : (
                    <pre className="text-sm font-mono text-green-300 whitespace-pre-wrap leading-relaxed selection:bg-green-600 selection:text-black">
                      {terminalView === "terminal" ? currentExample.terminal : currentExample.result}
                    </pre>
                  )}

                  <div className="flex items-center mt-4">
                    <span className="text-green-400 font-mono text-sm">user@codebuddy:~$</span>
                    <div className="w-2 h-4 bg-green-400 ml-2 animate-pulse"></div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
