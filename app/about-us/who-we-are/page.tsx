import { Header } from "@/components/header"
import { AboutSection } from "@/components/about-section"
import { HowItWorks } from "@/components/how-it-works"
import { Footer } from "@/components/footer"

export default function WhoWeArePage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <AboutSection />
        <HowItWorks />
      </div>
      <Footer />
    </main>
  )
}
