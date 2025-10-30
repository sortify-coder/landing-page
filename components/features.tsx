import { Scan, Smartphone, MapPin, TrendingUp, Users, Leaf } from "lucide-react"

const features = [
  {
    icon: Scan,
    title: "AI-Powered Recognition",
    description:
      "Instantly identify waste items using advanced AI technology. Simply snap a photo and get accurate sorting guidance.",
  },
  {
    icon: Smartphone,
    title: "Smart Bin Integration",
    description:
      "Connect with IoT-enabled smart bins that automatically track and optimize your waste disposal habits.",
  },
  {
    icon: MapPin,
    title: "Real-Time Tracking",
    description:
      "Monitor collection schedules, find nearby recycling centers, and track your environmental impact in real-time.",
  },
  {
    icon: TrendingUp,
    title: "Impact Analytics",
    description: "Visualize your contribution to sustainability with detailed analytics and personalized insights.",
  },
  {
    icon: Users,
    title: "Community Engagement",
    description: "Join a community of eco-conscious individuals and participate in local sustainability initiatives.",
  },
  {
    icon: Leaf,
    title: "Eco Rewards",
    description: "Earn rewards for proper waste sorting and recycling. Make sustainability rewarding and fun.",
  },
]

export function Features() {
  return (
    <section id="features" className="py-20 lg:py-32 bg-muted/30">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            Everything you need for <span className="text-primary">smart waste management</span>
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Powerful features designed to make sustainability effortless, engaging, and tech-driven
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group bg-card rounded-2xl p-8 border border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
