"use client"

import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import Link from "next/link"

export function Hero() {
  const scrollToWaitlist = () => {
    const waitlistSection = document.getElementById("waitlist")
    if (waitlistSection) {
      waitlistSection.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-muted/50 to-background" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20">
              <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-sm font-medium text-secondary">AI-Powered Waste Management</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight text-balance">
              Make waste management <span className="text-primary">simple</span>,{" "}
              <span className="text-secondary">smart</span>, and <span className="text-accent">sustainable</span>
            </h1>

            <p className="text-lg text-muted-foreground leading-relaxed text-pretty max-w-xl">
              Sortify combines technology, data, and environmental awareness to help you sort waste correctly, reduce
              pollution, and promote recycling — one smart bin at a time.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/demo">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 text-base">
                  Watch Demo
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="text-base bg-[oklch(0.65_0.18_150)] text-white hover:bg-[oklch(0.65_0.18_150)]/90 border-[oklch(0.65_0.18_150)]"
                onClick={scrollToWaitlist}
              >
                Join Waitlist
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <div className="text-3xl font-bold text-foreground">-</div>
                <div className="text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-3xl font-bold text-foreground">-</div>
                <div className="text-sm text-muted-foreground">Items Sorted</div>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <div className="text-3xl font-bold text-foreground">-</div>
                <div className="text-sm text-muted-foreground">Accuracy Rate</div>
              </div>
            </div>
          </div>

          <div className="relative lg:h-[600px] flex items-center justify-center">
            <div className="relative w-full max-w-md">
              <div className="absolute inset-0 bg-gradient-to-br from-primary/30 via-secondary/20 to-accent/30 rounded-3xl blur-3xl animate-pulse" />
              <div className="relative overflow-hidden rounded-2xl">
                <img
                  src="/modern-smart-waste-bin-with-sensors-and-led-displa.jpg"
                  alt="Sortify Smart Bin"
                  className="w-full h-auto rounded-2xl shadow-2xl animate-zoom-in"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes zoom-in {
          0% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.05);
          }
          100% {
            transform: scale(1);
          }
        }

        .animate-zoom-in {
          animation: zoom-in 8s ease-in-out infinite;
        }
      `}</style>
    </section>
  )
}
