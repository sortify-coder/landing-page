"use client"

import { Mail, Linkedin, Instagram, Youtube, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

const socialLinks = [
  {
    name: "Email",
    icon: Mail,
    href: "mailto:sortifyafrica@gmail.com",
    description: "sortifyafrica@gmail.com",
    color: "hover:bg-red-500/10 hover:text-red-500",
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://www.linkedin.com/company/sortify-africa",
    description: "Follow us on LinkedIn",
    color: "hover:bg-blue-500/10 hover:text-blue-500",
  },
  {
    name: "Instagram",
    icon: Instagram,
    href: "https://www.instagram.com/sortify.gh/",
    description: "@sortify.gh",
    color: "hover:bg-pink-500/10 hover:text-pink-500",
  },
  {
    name: "X (Twitter)",
    icon: () => (
      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
    href: "https://x.com/sortifyafrica",
    description: "@sortifyafrica",
    color: "hover:bg-foreground/10 hover:text-foreground",
  },
  {
    name: "YouTube",
    icon: Youtube,
    href: "https://www.youtube.com/channel/UCr79Snuavb396yqusiNPG2g",
    description: "Watch our videos",
    color: "hover:bg-red-600/10 hover:text-red-600",
  },
  {
    name: "WhatsApp",
    icon: MessageCircle,
    href: "https://whatsapp.com/channel/0029Vb6LkhRAYlUMKfhDxG2i",
    description: "Join our channel",
    color: "hover:bg-green-500/10 hover:text-green-500",
  },
]

export function ConnectSection() {
  return (
    <section id="connect-section" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">Connect With Us</h2>
          <p className="text-lg text-muted-foreground">
            Stay updated with our latest news, features, and sustainability initiatives. Join our community across all
            platforms.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-6 rounded-2xl border-2 border-border bg-card transition-all duration-300 hover:bg-[oklch(0.65_0.18_150)]/10 hover:border-[oklch(0.65_0.18_150)]"
            >
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform group-hover:bg-[oklch(0.65_0.18_150)] text-muted-foreground group-hover:text-white">
                  {typeof link.icon === "function" ? <link.icon /> : <link.icon className="w-6 h-6" />}
                </div>
                <div className="flex-1 text-left">
                  <h3 className="text-lg font-semibold text-foreground mb-1 group-hover:text-[oklch(0.65_0.18_150)]">
                    {link.name}
                  </h3>
                  <p className="text-sm text-muted-foreground">{link.description}</p>
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-muted-foreground mb-4">Want to be the first to know about updates?</p>
          <Button size="lg" asChild className="bg-[oklch(0.65_0.18_150)] text-white hover:bg-[oklch(0.65_0.18_150)]/90">
            <Link href="/waitlist">Stay in Touch</Link>
          </Button>
        </div>
      </div>
    </section>
  )
}
