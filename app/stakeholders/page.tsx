import { Header } from "@/components/header"
import { AudienceSelector } from "@/components/audience-selector"
import { CustomersOverviewSection } from "@/components/customers-overview-section"
import { CustomersSection } from "@/components/customers-section"
import { PartnersSection } from "@/components/partners-section"
import { SponsorsSection } from "@/components/sponsors-section"
import { Footer } from "@/components/footer"

export default function StakeholdersPage() {
  return (
    <main className="min-h-screen">
      <Header />
      <div className="pt-16">
        <div className="container mx-auto px-4 py-16">
          <h1 className="text-4xl md:text-5xl font-bold text-center mb-4">Our Stakeholders</h1>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-3xl mx-auto">
            Discover how Sortify serves customers, partners, and investors in transforming waste management
          </p>
        </div>
        <AudienceSelector />
        <CustomersOverviewSection />
        <CustomersSection />
        <PartnersSection />
        <SponsorsSection />
      </div>
      <Footer />
    </main>
  )
}
