"use client"

import { Button } from "@/components/ui/button"
import { Play, CheckCircle2, Smartphone, Zap } from "lucide-react"
import Link from "next/link"
import { useState } from "react"

export function DemoSection() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section id="demo-section" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-balance">See Sortify in Action</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-pretty">
              Watch how Sortify makes waste management simple, smart, and rewarding
            </p>
          </div>

          <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-12 bg-muted">
            <div className="aspect-video relative">
              {!isPlaying ? (
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20">
                  <div className="text-center">
                    <button
                      onClick={() => setIsPlaying(true)}
                      className="w-20 h-20 rounded-full bg-primary text-primary-foreground flex items-center justify-center hover:scale-110 transition-transform shadow-lg mb-4 mx-auto"
                    >
                      <Play className="w-8 h-8 ml-1" />
                    </button>
                    <p className="text-lg font-medium">Watch Demo Video</p>
                  </div>
                </div>
              ) : (
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/0bvB5jLMFBw?autoplay=1&rel=0"
                  title="Sortify Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              )}
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <Smartphone className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-semibold mb-2">Easy to Use</h3>
              <p className="text-sm text-muted-foreground">Intuitive interface designed for everyone</p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center mx-auto mb-4">
                <Zap className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="font-semibold mb-2">AI-Powered</h3>
              <p className="text-sm text-muted-foreground">Smart waste identification technology</p>
            </div>

            <div className="text-center p-6">
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center mx-auto mb-4">
                <CheckCircle2 className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold mb-2">Rewarding</h3>
              <p className="text-sm text-muted-foreground">Earn points for sustainable actions</p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-muted-foreground mb-6">Ready to experience Sortify?</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/waitlist">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Join Our Waitlist
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
