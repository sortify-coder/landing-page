import { Header } from "@/components/header"
import { ConnectSection } from "@/components/connect-section"
import { CTA } from "@/components/cta"
import { Footer } from "@/components/footer"

export default function ConnectPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <ConnectSection />
        <CTA />
      </div>
      <Footer />
    </main>
  )
}
