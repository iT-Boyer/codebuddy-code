"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Copy, Check } from "lucide-react"

interface DescriptionInstallationProps {
  title: string
  description: string
  installation: {
    command: string
    copyable: boolean
  }
}

export function DescriptionInstallation({ title, description, installation }: DescriptionInstallationProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(installation.command)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">{title}</h2>
              <p className="text-xl text-gray-600 leading-relaxed">{description}</p>
            </div>

            <div className="bg-white rounded-lg border border-gray-200 p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-gray-500 font-mono text-sm">$</span>
                  <code className="text-sm font-mono text-gray-800">{installation.command}</code>
                </div>
                {installation.copyable && (
                  <Button variant="outline" size="sm" onClick={copyToClipboard} className="ml-4 bg-transparent">
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="bg-gray-900 rounded-lg overflow-hidden shadow-2xl">
              {/* Terminal header */}
              <div className="flex items-center justify-between px-4 py-3 bg-gray-800">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="text-sm text-blue-400 font-mono">✦ Welcome to CodeBuddy</div>
              </div>

              {/* Terminal content */}
              <div className="p-6 font-mono text-sm">
                <pre
                  className="mb-6 leading-tight text-left"
                  style={{
                    background: "linear-gradient(to right, #3b82f6, #06b6d4, #10b981)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    color: "#06b6d4", // Fallback color for better contrast
                    letterSpacing: "-0.05em",
                  }}
                >
                  {`██████╗ ██████╗ ██████╗ ███████╗██████╗ ██╗   ██╗██████╗ ██████╗ ██╗   ██╗
██╔════╝██╔═══██╗██╔══██╗██╔════╝██╔══██╗██║   ██║██╔══██╗██╔══██╗╚██╗ ██╔╝
██║     ██║   ██║██║  ██║█████╗  ██████╔╝██║   ██║██║  ██║██║  ██║ ╚████╔╝ 
██║     ██║   ██║██║  ██║██╔══╝  ██╔══██╗██║   ██║██║  ██║██║  ██║  ╚██╔╝  
╚██████╗╚██████╔╝██████╔╝███████╗██████╔╝╚██████╔╝██████╔╝██████╔╝   ██║   
 ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝╚═════╝  ╚═════╝ ╚═════╝ ╚═════╝    ╚═╝   

██████╗ ██████╗ ██████╗ ███████╗
██╔════╝██╔═══██╗██╔══██╗██╔════╝
██║     ██║   ██║██║  ██║█████╗  
██║     ██║   ██║██║  ██║██╔══╝  
╚██████╗╚██████╔╝██████╔╝███████╗
 ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝`}
                </pre>

                {/* Tips section */}
                <div className="space-y-3 text-gray-300">
                  <div className="text-blue-400">✦ Tips for getting started:</div>
                  <div className="pl-4 space-y-2">
                    <div>1. Ask questions, edit files, or run commands.</div>
                    <div>2. Be specific for the best results.</div>
                    <div>3. Run /init to create a CODEBUDDY.md file with</div>
                    <div className="pl-4">instructions for codebase.</div>
                  </div>
                </div>

                {/* Terminal prompt */}
                <div className="mt-6 flex items-center space-x-2">
                  <span className="text-green-400">&gt;</span>
                  <span className="text-gray-500">? for shortcuts</span>
                  <div className="ml-auto text-xs text-gray-500">0 tokens</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
