"use client"

import { createContext, useContext, useState, type ReactNode } from "react"

type Language = "en" | "zh"

interface I18nContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const I18nContext = createContext<I18nContextType | undefined>(undefined)

const translations = {
  en: {
    "nav.whatsnew": "What's New",
    "nav.docs": "Docs",
    "nav.language": "Language",
    "lang.english": "English",
    "lang.chinese": "中文",
    "footer.description": "Your Intelligent Coding Companion",
    "footer.tagline": "From idea to implementation in a single command",
    "footer.quickLinks": "Quick Links",
    "footer.docs": "Documentation",
    "footer.github": "GitHub",
    "footer.kanban": "Project Kanban",
    "footer.contact": "Contact & Support",
    "footer.qrCode": "QR Code",
    "footer.scanQR": "Scan QR code for",
    "footer.wechatGroup": "WeChat Group",
    "footer.support": "Get support & updates",
    "footer.rights": "All rights reserved",
    "footer.maintainers": "Maintainers",
    "footer.version": "v1.0.0",
  },
  zh: {
    "nav.whatsnew": "最新动态",
    "nav.docs": "文档",
    "nav.language": "语言",
    "lang.english": "English",
    "lang.chinese": "中文",
    "footer.description": "您的智能编程伙伴",
    "footer.tagline": "从想法到实现，只需一个命令",
    "footer.quickLinks": "快速链接",
    "footer.docs": "文档",
    "footer.github": "GitHub",
    "footer.kanban": "项目看板",
    "footer.contact": "联系与支持",
    "footer.qrCode": "二维码",
    "footer.scanQR": "扫描二维码加入",
    "footer.wechatGroup": "微信群",
    "footer.support": "获取支持与更新",
    "footer.rights": "版权所有",
    "footer.maintainers": "维护者",
    "footer.version": "v1.0.0",
  },
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en")

  const t = (key: string): string => {
    return translations[language][key as keyof (typeof translations)["en"]] || key
  }

  return <I18nContext.Provider value={{ language, setLanguage, t }}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const context = useContext(I18nContext)
  if (context === undefined) {
    throw new Error("useI18n must be used within an I18nProvider")
  }
  return context
}
