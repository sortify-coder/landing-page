import { Header } from "@/components/header"
import { TeamSection } from "@/components/team-section"
import { Footer } from "@/components/footer"

export default function TeamPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <TeamSection />
      </div>
      <Footer />
    </main>
  )
}
