import { Header } from "@/components/header"
import { Waitlist } from "@/components/waitlist"
import { Footer } from "@/components/footer"

export default function WaitlistPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <Waitlist />
      </div>
      <Footer />
    </main>
  )
}
