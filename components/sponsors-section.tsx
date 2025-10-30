import { Button } from "@/components/ui/button"
import { Target, Globe, Rocket, TrendingUp, ArrowRight } from "lucide-react"

const opportunities = [
  {
    icon: Target,
    title: "Market Opportunity",
    description:
      "Global waste management market projected to reach $530B by 2025 with growing demand for smart solutions",
  },
  {
    icon: Globe,
    title: "Scalable Impact",
    description: "Technology-driven platform ready for rapid expansion across emerging and developed markets",
  },
  {
    icon: Rocket,
    title: "Proven Traction",
    description: "- active users, - items sorted, and partnerships with municipalities across Africa",
  },
  {
    icon: TrendingUp,
    title: "Revenue Streams",
    description: "Multiple monetization channels including B2C subscriptions, B2B partnerships, and data insights",
  },
]

const investorTypes = [
  { name: "Grants", description: "Funding for sustainable initiatives" },
  { name: "Corporate Investments", description: "Strategic corporate partnerships" },
  { name: "Incubators / Accelerators", description: "Growth and scaling support" },
]

export function SponsorsSection() {
  return (
    <section id="sponsors-section" className="py-20 lg:py-32 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20 mb-6">
            <span className="text-sm font-medium text-accent">For Sponsors & Investors</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Invest in the future of <span className="text-accent">sustainable technology</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Join us in revolutionizing waste management while generating measurable environmental and financial returns
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {opportunities.map((opportunity, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 border border-border hover:border-accent/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4">
                <opportunity.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{opportunity.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{opportunity.description}</p>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">We're open to support from:</h3>
          <div className="grid sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            {investorTypes.map((type, index) => (
              <div key={index} className="bg-card rounded-xl p-6 border border-border text-center">
                <h4 className="font-semibold text-foreground mb-2">{type.name}</h4>
                <p className="text-sm text-muted-foreground">{type.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="max-w-2xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-accent/10 to-primary/10 rounded-3xl p-8 border border-border">
            <h3 className="text-2xl font-bold text-foreground mb-6">Investment Highlights</h3>
            <div className="space-y-6">
              <div>
                <div className="text-3xl font-bold text-primary mb-1">-</div>
                <div className="text-sm text-muted-foreground">Seed funding raised</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-secondary mb-1">-</div>
                <div className="text-sm text-muted-foreground">YoY user growth</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-accent mb-1">-</div>
                <div className="text-sm text-muted-foreground">Municipal partnerships</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-primary mb-1">-</div>
                <div className="text-sm text-muted-foreground">Countries launching 2025</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-accent/10 via-secondary/10 to-primary/10 rounded-3xl p-8 lg:p-12 border border-border text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
            Join us in building a sustainable future
          </h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            We're seeking strategic partners and investors who share our vision of making waste management smart,
            sustainable, and scalable
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <a
                href="https://www.canva.com/design/DAG1j-U_Bgg/ipsvluQ_1RLxHjZxj05ixQ/edit?utm_content=DAG1j-U_Bgg&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"
                target="_blank"
                rel="noopener noreferrer"
              >
                Request Investment Deck
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-card" asChild>
              <a
                href="https://www.canva.com/design/DAG1jmovvbs/sK7mswuSFSj--WHNdWJWXQ/edit?utm_content=DAG1jmovvbs&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"
                target="_blank"
                rel="noopener noreferrer"
              >
                Request Partnership Deck
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-card" asChild>
              <a href="https://calendly.com/sortifyafrica/30min" target="_blank" rel="noopener noreferrer">
                Schedule Meeting
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
