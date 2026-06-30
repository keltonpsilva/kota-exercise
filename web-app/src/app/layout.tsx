import type { Metadata } from "next"
import { Geist, Geist_Mono, Inter, Sora } from "next/font/google"

import { AppHeader } from "@/components/app-header"
import { Toaster } from "@/components/ui/sonner"
import { TooltipProvider } from "@/components/ui/tooltip"
import { ReactQueryProvider } from "@/lib/providers/react-query-provider"
import { ThemeProvider } from "@/lib/providers/theme-provider"
import { cn } from "@/lib/utils"

import "./globals.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-display",
})

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
})

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
})

export const metadata: Metadata = {
  title: "Pokedex",
  description: "Search and filter Pokemon with pagination",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "h-full antialiased",
        geistSans.variable,
        geistMono.variable,
        inter.variable,
        sora.variable,
        "font-sans"
      )}
    >
      <body className="flex min-h-full flex-col">
        <ThemeProvider>
          <ReactQueryProvider>
            <TooltipProvider>
              <AppHeader />
              {children}
              <Toaster richColors expand />
            </TooltipProvider>
          </ReactQueryProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
