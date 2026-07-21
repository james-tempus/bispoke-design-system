import type { Metadata } from "next"
import { Roboto, Roboto_Slab, JetBrains_Mono } from "next/font/google"
import { cn } from "@/lib/utils"
import "./globals.css"

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-roboto",
})

const robotoSlab = Roboto_Slab({
  subsets: ["latin"],
  weight: ["400"],
  variable: "--font-roboto-slab",
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains-mono",
})

export const metadata: Metadata = {
  title: "Bispoke — Design System",
  description:
    "Bispoke Amazon-operator analytics UI system. Data-forward, C-suite-ready, terse, Tailwind + shadcn/ui.",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={cn(
        roboto.variable,
        robotoSlab.variable,
        jetbrainsMono.variable,
      )}
    >
      <body>{children}</body>
    </html>
  )
}
