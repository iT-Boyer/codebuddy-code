"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Copy, Check, ExternalLink } from "lucide-react"

interface DescriptionCodeProps {
  title: string
  description: string
  details?: string
  code: string
  copyable?: boolean
  actions?: Array<{
    text: string
    href: string
  }>
}

export function DescriptionCode({
  title,
  description,
  details,
  code,
  copyable = false,
  actions = [],
}: DescriptionCodeProps) {
  const [copied, setCopied] = useState(false)

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch (err) {
      console.error("Failed to copy text: ", err)
    }
  }

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900 leading-tight">{title}</h2>
              <p className="text-xl text-gray-600 leading-relaxed">{description}</p>
              {details && <p className="text-lg text-gray-500 leading-relaxed">{details}</p>}
            </div>

            {actions.length > 0 && (
              <div className="flex flex-wrap gap-4">
                {actions.map((action, index) => (
                  <Button key={index} asChild className="bg-blue-600 hover:bg-blue-700 text-white">
                    <a href={action.href} className="flex items-center gap-2">
                      {action.text}
                      <ExternalLink className="h-4 w-4" />
                    </a>
                  </Button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-6">
            <div className="bg-gray-900 rounded-lg overflow-hidden">
              <div className="flex items-center justify-between px-6 py-4 bg-gray-800">
                <span className="text-gray-300 text-sm font-medium">CodeBuddy.md</span>
                {copyable && (
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={copyToClipboard}
                    className="text-gray-300 hover:text-white hover:bg-gray-700"
                  >
                    {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                  </Button>
                )}
              </div>
              <div className="p-6">
                <pre className="text-gray-300 text-sm leading-relaxed whitespace-pre-wrap font-mono">{code}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
