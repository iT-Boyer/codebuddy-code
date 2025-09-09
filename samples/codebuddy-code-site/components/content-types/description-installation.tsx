"use client"

import { useState } from "react"
import { Copy, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface DescriptionInstallationProps {
  title: string
  description: string
  installCommand: string
  content: string
}

export function DescriptionInstallation({ title, description, installCommand, content }: DescriptionInstallationProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(installCommand)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-balance">{title}</h1>
              <p className="text-xl text-gray-600 leading-relaxed">{description}</p>
            </div>

            <div className="bg-gray-50 rounded-lg p-4 border">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-500">$</span>
                  <code className="font-mono text-sm">
                    <span className="syntax-npm">npm</span> <span className="syntax-command">install</span>{" "}
                    <span className="syntax-flag">-g</span>{" "}
                    <span className="syntax-package">{installCommand.replace("npm install -g ", "")}</span>
                  </code>
                </div>
                <Button variant="ghost" size="sm" onClick={handleCopy} className="h-8 w-8 p-0">
                  {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>
            </div>

            {content && (
              <div className="prose prose-lg max-w-none text-gray-600">
                <div dangerouslySetInnerHTML={{ __html: content }} />
              </div>
            )}
          </div>

          <div className="lg:pl-8">
            <div className="bg-gray-900 rounded-lg shadow-2xl border border-gray-700 min-h-[500px] w-full max-w-4xl">
              <div className="flex items-center space-x-2 px-4 py-3 bg-gray-800 border-b border-gray-700">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <div className="flex-1 text-center">
                  <div className="inline-block px-3 py-1 bg-gray-900 border border-blue-500 rounded text-blue-400 text-sm font-mono">
                    ✱ Welcome to CodeBuddy
                  </div>
                </div>
              </div>

              <div className="p-8 space-y-6">
                <div className="font-mono text-xs leading-tight whitespace-pre">
                  <pre className="text-transparent bg-gradient-to-r from-blue-400 via-cyan-400 to-green-400 bg-clip-text">
                    {`██████╗  ██████╗ ██████╗ ███████╗██████╗ ██╗   ██╗██████╗ ██████╗ ██╗   ██╗
██╔════╝ ██╔═══██╗██╔══██╗██╔════╝██╔══██╗██║   ██║██╔══██╗██╔══██╗╚██╗ ██╔╝
██║      ██║   ██║██║  ██║█████╗  ██████╔╝██║   ██║██║  ██║██║  ██║ ╚████╔╝ 
██║      ██║   ██║██║  ██║██╔══╝  ██╔══██╗██║   ██║██║  ██║██║  ██║  ╚██╔╝  
╚██████╗ ╚██████╔╝██████╔╝███████╗██████╔╝╚██████╔╝██████╔╝██████╔╝   ██║   
 ╚═════╝  ╚═════╝ ╚═════╝ ╚══════╝╚═════╝  ╚═════╝ ╚═════╝ ╚═════╝    ╚═╝   

 ██████╗ ██████╗ ██████╗ ███████╗
██╔════╝██╔═══██╗██╔══██╗██╔════╝
██║     ██║   ██║██║  ██║█████╗  
██║     ██║   ██║██║  ██║██╔══╝  
╚██████╗╚██████╔╝██████╔╝███████╗
 ╚═════╝ ╚═════╝ ╚═════╝ ╚══════╝`}
                  </pre>
                </div>

                <div className="space-y-4 text-gray-400 font-mono text-sm">
                  <div className="flex items-center space-x-2">
                    <span className="text-blue-400">✱</span>
                    <span>Tips for getting started:</span>
                  </div>
                  <div className="pl-4 space-y-2">
                    <div>1. Ask questions, edit files, or run commands.</div>
                    <div>2. Be specific for the best results.</div>
                    <div>
                      3. Run <span className="text-cyan-400">/init</span> to create a{" "}
                      <span className="text-teal-500">CODEBUDDY.md</span> file with instructions for codebase.
                    </div>
                  </div>

                  <div className="border-t border-gray-700 pt-4 mt-6">
                    <div className="flex items-center space-x-2">
                      <span className="text-gray-500">&gt;</span>
                      <span className="terminal-cursor"></span>
                      <span className="ml-auto text-xs text-gray-600">0 tokens</span>
                    </div>
                    <div className="text-xs text-gray-600 mt-2">? for shortcuts</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
