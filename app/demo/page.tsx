import { Header } from "@/components/header"
import { DemoSection } from "@/components/demo-section"
import { Footer } from "@/components/footer"

export default function DemoPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <DemoSection />
      </div>
      <Footer />
    </main>
  )
}
