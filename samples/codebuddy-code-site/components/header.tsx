import Link from "next/link"

export function Header() {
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
              href="/whats-new"
              className="text-primary hover:text-accent font-medium font-mono transition-colors duration-200 hover:terminal-glow"
            >
              What's New
            </Link>
            <Link
              href="/blog"
              className="text-muted-foreground hover:text-foreground font-medium font-mono transition-colors duration-200"
            >
              Blog
            </Link>
            <Link
              href="/docs"
              className="text-muted-foreground hover:text-foreground font-medium font-mono transition-colors duration-200"
            >
              Docs
            </Link>
            <Link
              href="/resource"
              className="text-muted-foreground hover:text-foreground font-medium font-mono transition-colors duration-200"
            >
              Resource
            </Link>
            <Link
              href="/cn"
              className="text-muted-foreground hover:text-foreground font-medium font-mono transition-colors duration-200"
            >
              CN/中文
            </Link>
          </nav>

          <button className="md:hidden text-muted-foreground hover:text-foreground font-mono">
            <span className="text-primary">[</span>menu<span className="text-primary">]</span>
          </button>
        </div>
      </div>
    </header>
  )
}
