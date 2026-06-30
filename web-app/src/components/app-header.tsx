import Link from "next/link"

import { ThemeToggle } from "@/components/theme-toggle"

export function AppHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="font-heading text-lg font-bold tracking-tight text-foreground transition-opacity hover:opacity-80"
        >
          Pokédex
        </Link>
        <ThemeToggle />
      </div>
    </header>
  )
}
