"use client"

import { useI18n } from "@/lib/i18n-context"
import { Button } from "@/components/ui/button"
import { Globe } from "lucide-react"

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useI18n()

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => setLanguage(language === "en" ? "zh" : "en")}
      className="flex items-center justify-center gap-2 px-3 py-2"
    >
      <Globe className="h-4 w-4 flex-shrink-0" />
      <span className="text-sm font-medium">
        {language === "en" ? t("lang.chinese") : t("lang.english")}
      </span>
    </Button>
  )
}
