import type React from "react"
import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "CodeBuddy - Your Intelligent Coding Companion",
  description: "From idea to implementation in a single command. Search million-line codebases instantly.",
  generator: "v0.app",
}

import ClientLayout from "./ClientLayout"

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return <ClientLayout>{children}</ClientLayout>
}
