import { Button } from "@/components/ui/button"
import { Zap, Recycle, TrendingUp, Award, ArrowRight } from "lucide-react"

const benefits = [
  {
    icon: Zap,
    title: "YOUR OPERATIONAL COSTS JUST GOT LIGHTER!",
    description: "Focus on the recycling! We'll do the sorting!",
  },
  {
    icon: Recycle,
    title: "Efficient Waste Processing",
    description: "Streamlined sorting and recycling operations with AI-powered systems",
  },
  {
    icon: TrendingUp,
    title: "Increased Revenue Streams",
    description: "Monetize your waste through our partnership and data insights programs",
  },
  {
    icon: Award,
    title: "Sustainability Recognition",
    description: "Showcase your environmental commitment with verified impact metrics",
  },
]

const customerTypes = [
  { name: "Plastic Recycling Companies", description: "Specialized plastic waste processing" },
  { name: "Companies Using Plastic Waste", description: "Manufacturers integrating recycled materials" },
]

export function CustomersSection() {
  return (
    <section id="users-section" className="py-20 lg:py-32 scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <span className="text-sm font-medium text-primary">For Individual Users</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            YOUR OPERATIONAL COSTS JUST GOT <span className="text-primary">LIGHTER!</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">Focus on the recycling! We'll do the sorting!</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                <benefit.icon className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{benefit.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <h3 className="text-2xl font-bold text-foreground text-center mb-8">Who we serve</h3>
          <div className="grid sm:grid-cols-2 gap-6 max-w-2xl mx-auto">
            {customerTypes.map((type, index) => (
              <div key={index} className="bg-card rounded-xl p-6 border border-border text-center">
                <h4 className="font-semibold text-foreground mb-2">{type.name}</h4>
                <p className="text-sm text-muted-foreground">{type.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10 rounded-3xl p-8 lg:p-12 border border-border">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Ready to optimize your waste management?
            </h3>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              Partner with Sortify to reduce operational costs and maximize your recycling efficiency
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
