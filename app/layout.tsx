import type React from "react"
import type { Metadata } from "next"
import { GeistSans } from "geist/font/sans"
import { GeistMono } from "geist/font/mono"
import { Analytics } from "@vercel/analytics/next"
import { Suspense } from "react"
import "./globals.css"
import { Chatbot } from "@/components/chatbot"

export const metadata: Metadata = {
  title: "Sortify - Smart Waste Management Made Simple",
  description:
    "Make waste management simple, smart, and sustainable with AI-powered waste identification, smart bin integration, and real-time tracking.",
  generator: "v0.app",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`font-sans ${GeistSans.variable} ${GeistMono.variable} antialiased`}>
        <Suspense fallback={null}>{children}</Suspense>
        <Analytics />
        <Chatbot />
      </body>
    </html>
  )
}
