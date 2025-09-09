import Link from "next/link"
import { LanguageSwitcher } from "./language-switcher"
import { useI18n } from "@/lib/i18n-context"

export function Header() {
  const { t } = useI18n()

  return (
    <header className="w-full border-b border-border bg-card backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link href="/" className="text-xl font-bold text-foreground font-mono">
              <span className="text-muted-foreground">$</span> CodeBuddy
              <span className="terminal-cursor text-primary">_</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              href="/"
              className="text-primary hover:text-accent font-medium font-mono transition-colors duration-200 hover:terminal-glow"
            >
              {t("nav.whatsnew")}
            </Link>
            <Link
              href="https://cnb.cool/codebuddy/codebuddy-code"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground font-medium font-mono transition-colors duration-200"
            >
              {t("nav.docs")}
            </Link>
            <LanguageSwitcher />
          </nav>

          <button className="md:hidden text-muted-foreground hover:text-foreground font-mono">
            <span className="text-primary">[</span>menu<span className="text-primary">]</span>
          </button>
        </div>
      </div>
    </header>
  )
}
