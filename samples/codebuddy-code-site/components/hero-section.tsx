"use client"

import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"
import { useState } from "react"

export function HeroSection() {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText("npm install -g @tencent-ai/codebuddy-code")
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-background relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,92,246,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(139,92,246,0.1)_1px,transparent_1px)] bg-[size:20px_20px] opacity-20" />

      <div className="max-w-7xl mx-auto relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance font-mono">
                <span className="text-muted-foreground">&gt;</span> Your Intelligent
                <br />
                <span className="text-primary terminal-glow">Coding Companion</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed max-w-lg font-mono">
                <span className="text-accent">#</span> From idea to implementation in a single command. Search
                million-line codebases instantly. Turn complex workflows into one prompt. Your tools. Your workflow.
                Your codebase, evolving at thought speed.
              </p>
            </div>

            <div className="bg-card rounded-lg p-6 border border-border hover:border-primary transition-all duration-300 terminal-glow">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <span className="text-primary font-mono font-bold">$</span>
                  <code className="text-sm font-mono">
                    <span className="text-green-400 font-semibold">npm</span>{" "}
                    <span className="text-blue-400 font-semibold">install</span>{" "}
                    <span className="text-yellow-400 font-semibold">-g</span>{" "}
                    <span className="text-cyan-400">@tencent-ai/codebuddy-code</span>
                    <span className="text-purple-400"></span>
                  </code>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0 hover:bg-muted text-muted-foreground hover:text-primary transition-colors"
                  onClick={copyToClipboard}
                  title="Copy to clipboard"
                >
                  {copied ? <Check className="h-4 w-4 text-green-400" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>
          </div>

          <div className="lg:pl-0">
            <div className="bg-gray-900 rounded-lg shadow-2xl border border-gray-700 min-h-[600px] w-full max-w-5xl overflow-hidden">
              <div className="flex items-center space-x-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
              </div>

              <div className="p-8 py-1 px-3.5">
                <div className="mb-8">
                  <div className="inline-block border-2 border-blue-400 rounded px-4 py-2">
                    <span className="text-blue-400 font-mono text-sm">&gt; Welcome to CodeBuddy</span>
                  </div>
                </div>

                <div className="font-mono leading-tight whitespace-pre mb-8 overflow-x-auto gap-0 leading-7 text-xs">
                  <pre className="text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 bg-clip-text">
                    {`██████╗  ██████╗ ██████╗ ███████╗██████╗ ██╗   ██╗██████╗ ██████╗ ██╗   ██╗
██╔════╝ ██╔═══██╗██╔══██╗██╔════╝██╔══██╗██║   ██║██╔══██╗██╔══██╗╚██╗ ██╔╝
██║      ██║   ██║██║  ██║█████╗  ██████╔╝██║   ██║██║  ██║██║  ██║ ╚████╔╝ 
██║      ██║   ██║██║  ██║██╔══╝  ██╔══██╗██║   ██║██║  ██║██║  ██║  ╚██╔╝  
╚██████╗ ╚██████╔╝██████╔╝███████╗██████╔╝╚██████╔╝██████╔╝██████╔╝   ██║   
 ╚═════╝  ╚═════╝ ╚═════╝ ╚══════╝╚═════╝  ╚═════╝ ╚═════╝ ╚═════╝    ╚═╝   

██████╗  ██████╗ ██████╗ ███████╗
██╔════╝ ██╔═══██╗██╔══██╗██╔════╝
██║      ██║   ██║██║  ██║█████╗  
██║      ██║   ██║██║  ██║██╔══╝  
╚██████╗ ╚██████╔╝██████╔╝███████╗
 ╚═════╝  ╚═════╝ ╚═════╝ ╚══════╝`}
                  </pre>
                </div>

                <div className="font-mono text-sm text-gray-400 space-y-2">
                  <div className="text-gray-500">&gt; Tips for getting started:</div>
                  <div>1. Ask questions, edit files, or run commands.</div>
                  <div>2. Be specific for the best results.</div>
                  <div>
                    3. Run <span className="text-white bg-gray-800 px-1 rounded">/init</span> to create a{" "}
                    <span className="text-white">CODEBUDDY.md</span> file with instructions for codebase.
                  </div>

                  <div className="mt-6 border border-gray-600 rounded p-3 bg-gray-800">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <span className="text-gray-400 mr-2">&gt;</span>
                        <div className="w-2 h-4 bg-white animate-pulse"></div>
                      </div>
                      <span className="text-gray-500 text-xs">0 tokens</span>
                    </div>
                  </div>

                  <div className="text-gray-500 text-xs mt-2">? for shortcuts</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
