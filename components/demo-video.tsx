"use client"

import { useState } from "react"
import { Play } from "lucide-react"

export function DemoVideo() {
  const [isPlaying, setIsPlaying] = useState(false)

  return (
    <section
      id="demo"
      className="demo-video-section py-16 lg:py-24 bg-gradient-to-b from-background to-muted/30 scroll-mt-20"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4 text-balance">See Sortify in Action</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto text-pretty">
            Watch how Sortify is revolutionizing waste management with smart technology and AI-powered solutions
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-muted border border-border shadow-2xl">
            {!isPlaying ? (
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm">
                <button
                  onClick={() => setIsPlaying(true)}
                  className="w-20 h-20 rounded-full bg-primary hover:bg-primary/90 flex items-center justify-center transition-all hover:scale-110 shadow-lg"
                  aria-label="Play video"
                >
                  <Play className="w-8 h-8 text-primary-foreground ml-1" fill="currentColor" />
                </button>
              </div>
            ) : null}

            <iframe
              className="w-full h-full"
              src={`https://www.youtube.com/embed/0bvB5jLMFBw?autoplay=${isPlaying ? 1 : 0}&rel=0`}
              title="Sortify Demo Video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>

          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="text-3xl font-bold text-primary mb-2">AI-Powered</div>
              <p className="text-sm text-muted-foreground">Smart waste identification technology</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="text-3xl font-bold text-secondary mb-2">Real-Time</div>
              <p className="text-sm text-muted-foreground">Live collection tracking & updates</p>
            </div>
            <div className="text-center p-6 rounded-xl bg-card border border-border">
              <div className="text-3xl font-bold text-primary mb-2">Smart Bins</div>
              <p className="text-sm text-muted-foreground">IoT-enabled waste management</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
