"use client"

import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContentRenderer } from "@/components/content-renderer"
import { useContent } from "@/lib/build-time-content-loader"

export default function HomePage() {
  const { content } = useContent("whatsnew")

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col">
      <Header />
      <main className="relative flex-1">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(139,92,246,0.1),transparent_50%)] pointer-events-none" />
        <ContentRenderer content={content} />
      </main>
      <Footer />
    </div>
  )
}
