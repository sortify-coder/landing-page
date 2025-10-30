import { Button } from "@/components/ui/button"
import { Apple } from "lucide-react"
import Link from "next/link"

export function CTA() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-12 lg:p-16 border border-border relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl" />

          <div className="relative max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
              Ready to make waste management <span className="text-primary">effortless</span>?
            </h2>
            <p className="text-lg text-muted-foreground mb-8 text-pretty">
              Join the sustainability revolution today. Download Sortify and start making a difference with every
              disposal.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link href="/signup">
                <Button
                  size="lg"
                  className="bg-foreground text-background hover:bg-foreground/90 text-base min-w-[200px]"
                >
                  <Apple className="mr-2 w-5 h-5" />
                  App Store
                </Button>
              </Link>
              <Link href="/signup">
                <Button
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-primary/90 text-base min-w-[200px]"
                >
                  <svg className="mr-2 w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z" />
                  </svg>
                  Google Play
                </Button>
              </Link>
            </div>

            <p className="text-sm text-muted-foreground mt-6">
              Free to download • No credit card required • Available worldwide
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
