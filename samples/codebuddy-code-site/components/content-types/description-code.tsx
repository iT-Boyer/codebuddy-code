"use client"

import { useState } from "react"
import { Copy, Check, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"

interface DescriptionCodeProps {
  title: string
  description: string
  codeExample: string
  exploreUrl?: string
  howToUseUrl?: string
  content: string
}

export function DescriptionCode({
  title,
  description,
  codeExample,
  exploreUrl,
  howToUseUrl,
  content,
}: DescriptionCodeProps) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(codeExample)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy:", err)
    }
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">{title}</h2>
              <p className="text-lg text-gray-600 leading-relaxed">{description}</p>
            </div>

            {content && (
              <div className="prose prose-lg max-w-none text-gray-600">
                <div dangerouslySetInnerHTML={{ __html: content }} />
              </div>
            )}

            <div className="flex space-x-4">
              {exploreUrl && (
                <Button className="bg-blue-600 hover:bg-blue-700">
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Explore Examples
                </Button>
              )}
              {howToUseUrl && <Button variant="outline">How to use</Button>}
            </div>
          </div>

          <div className="lg:pl-8">
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 bg-gray-100 border-b border-gray-200">
                <div className="flex items-center space-x-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                </div>
                <span className="text-sm text-gray-600 font-mono">CODEBUDDY.md</span>
                <Button variant="ghost" size="sm" onClick={handleCopy} className="h-8 w-8 p-0">
                  {copied ? <Check className="h-4 w-4 text-green-600" /> : <Copy className="h-4 w-4" />}
                </Button>
              </div>

              <div className="p-6">
                <pre className="text-sm font-mono text-gray-800 whitespace-pre-wrap overflow-x-auto">{codeExample}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
