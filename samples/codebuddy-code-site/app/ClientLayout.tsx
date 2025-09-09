"use client"

import type React from "react"

import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { I18nProvider } from "@/lib/i18n-context"
import { Suspense } from "react"

export default function ClientLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  // 只在 Vercel 平台或明确启用时加载 Analytics
  const enableAnalytics = process.env.VERCEL === '1' ||
    process.env.NEXT_PUBLIC_ENABLE_ANALYTICS === 'true'

  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable}`}>
        <Suspense fallback={<div>Loading...</div>}>
          <I18nProvider>{children}</I18nProvider>
        </Suspense>
        {enableAnalytics && <Analytics />}
      </body>
    </html>
  )
}
