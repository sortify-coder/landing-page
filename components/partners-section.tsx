import { Button } from "@/components/ui/button"
import { Building2, BarChart3, Users, Zap, ArrowRight } from "lucide-react"

const benefits = [
  {
    icon: Building2,
    title: "Smart Infrastructure Integration",
    description: "Seamlessly integrate our IoT smart bins with your existing waste management infrastructure",
  },
  {
    icon: BarChart3,
    title: "Data-Driven Insights",
    description: "Access real-time analytics on waste patterns, collection efficiency, and recycling rates",
  },
  {
    icon: Users,
    title: "Community Engagement Tools",
    description: "Empower your community with tools that encourage participation and proper waste sorting",
  },
  {
    icon: Zap,
    title: "Operational Efficiency",
    description: "Optimize collection routes, reduce costs, and improve service delivery with AI-powered insights",
  },
]

const partners = [
  { name: "Institutional Partners", description: "Educational and research institutions" },
  { name: "Logistics Companies", description: "Waste collection and transportation" },
  { name: "Government & Municipal Bodies", description: "Public sector waste management" },
  { name: "NGOs & Dev't Organizations", description: "Community and development initiatives" },
  { name: "Companies Integrating Recycled Plastics", description: "Manufacturers using recycled materials" },
  { name: "Media & Influencer Partners", description: "Communications and advocacy" },
  { name: "Community Partners", description: "Local community organizations" },
  { name: "Internet Service Providers", description: "Technology and connectivity partners" },
]

export function PartnersSection() {
  return (
    <section id="partners-section" className="py-20 lg:py-32 bg-muted/30 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 mb-6">
            <span className="text-sm font-medium text-secondary">For Partners & Collaborators</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            WE CAN'T FIGHT THIS MENACE ALONE!
            <br />
            <span className="text-secondary">WE NEED YOU!</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Every partnership brings us closer to ending plastic waste, join us in shaping a cleaner and circular
            future.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 border border-border hover:border-secondary/50 transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center mb-4">
                <benefit.icon className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{benefit.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">Who we work with</h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {partners.map((partner, index) => (
              <div key={index} className="bg-card rounded-xl p-6 border border-border text-center">
                <h4 className="font-semibold text-foreground mb-2">{partner.name}</h4>
                <p className="text-sm text-muted-foreground">{partner.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-secondary/10 to-primary/10 rounded-3xl p-8 lg:p-12 border border-border text-center">
          <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">Ready to partner with us?</h3>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
            Let's discuss how Sortify can help you achieve your sustainability goals and improve operational efficiency
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-secondary text-secondary-foreground hover:bg-secondary/90" asChild>
              <a href="https://calendly.com/sortifyafrica/30min" target="_blank" rel="noopener noreferrer">
                Schedule a Demo
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button size="lg" variant="outline" className="bg-card" asChild>
              <a
                href="https://www.canva.com/design/DAG1jmovvbs/sK7mswuSFSj--WHNdWJWXQ/edit?utm_content=DAG1jmovvbs&utm_campaign=designshare&utm_medium=link2&utm_source=sharebutton"
                target="_blank"
                rel="noopener noreferrer"
              >
                Download Partnership Deck
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
