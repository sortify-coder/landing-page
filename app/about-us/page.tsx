import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function AboutUsPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <section className="py-20 px-4">
          <div className="container mx-auto max-w-4xl text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">About Sortify</h1>
            <p className="text-lg text-muted-foreground mb-8">
              Learn more about our mission, vision, and the team behind Sortify.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/about-us/who-we-are">
                <Button size="lg" className="w-full sm:w-auto">
                  Who We Are
                </Button>
              </Link>
              <Link href="/about-us/team">
                <Button size="lg" variant="outline" className="w-full sm:w-auto bg-transparent">
                  Our Team
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
