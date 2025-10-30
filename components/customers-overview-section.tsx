import { Button } from "@/components/ui/button"
import { Building2, Users, TrendingUp, Award, ArrowRight } from "lucide-react"

const features = [
  {
    icon: Building2,
    title: "Enterprise Solutions",
    description: "Comprehensive waste management systems tailored for organizations and institutions",
  },
  {
    icon: Users,
    title: "Community Engagement",
    description: "Foster environmental responsibility across your entire organization",
  },
  {
    icon: TrendingUp,
    title: "Analytics & Insights",
    description: "Track waste reduction metrics and sustainability goals with detailed reporting",
  },
  {
    icon: Award,
    title: "Sustainability Recognition",
    description: "Showcase your environmental commitment with verified impact metrics",
  },
]

export function CustomersOverviewSection() {
  return (
    <section id="customers-section" className="py-20 lg:py-32 scroll-mt-20 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">For Customers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Transform your organization's <span className="text-primary">waste management</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Empower your institution with smart waste solutions that drive sustainability and community engagement
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-6 border border-border hover:border-primary/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <feature.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 lg:p-12 border border-border">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Ready to lead the sustainability movement?
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Join forward-thinking organizations using Sortify to create measurable environmental impact
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90" asChild>
                <a href="https://calendly.com/sortifyafrica/30min" target="_blank" rel="noopener noreferrer">
                  Schedule a Demo
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
              <Button size="lg" variant="outline" className="bg-card" asChild>
                <a href="/about-us/who-we-are">
                  Learn More
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
