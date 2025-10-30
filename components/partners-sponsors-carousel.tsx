"use client"

import { useRef } from "react"
import Image from "next/image"

const partners = [{ name: "RTIC", logo: "/images/partners/rtic-logo.png" }]

export function PartnersSponsorsCarousel() {
  const scrollRef = useRef<HTMLDivElement>(null)

  return (
    <section className="py-12 lg:py-16 bg-muted/20 border-y border-border overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <h2 className="text-2xl sm:text-3xl font-bold text-center text-foreground">
          Trusted by <span className="text-primary">Partners & Sponsors</span>
        </h2>
      </div>

      <div className="flex items-center justify-center">
        <div className="flex items-center justify-center w-48 h-24 hover:scale-105 transition-transform duration-300">
          <Image
            src={partners[0].logo || "/placeholder.svg"}
            alt={partners[0].name}
            width={192}
            height={96}
            className="max-w-full max-h-full object-contain"
          />
        </div>
      </div>
    </section>
  )
}
