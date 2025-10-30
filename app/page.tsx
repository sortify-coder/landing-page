import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { Waitlist } from "@/components/waitlist"
import { PartnersSponsorsCarousel } from "@/components/partners-sponsors-carousel"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Waitlist />
      <PartnersSponsorsCarousel />
      <Footer />
    </main>
  )
}
