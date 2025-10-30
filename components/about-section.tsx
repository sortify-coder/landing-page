import { Leaf, Target, Users, Zap } from "lucide-react"

export function AboutSection() {
  return (
    <section id="about-section" className="py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-balance">About Sortify</h2>
            <div className="w-20 h-1 bg-primary mx-auto mb-6"></div>
          </div>

          <div className="prose prose-lg max-w-none mb-12 text-muted-foreground">
            <p className="text-lg leading-relaxed mb-6">
              Sortify is a smart waste management initiative leveraging technology to promote environmental
              sustainability and responsible waste disposal. Our mission is to make recycling simple, rewarding, and
              accessible through a mobile app that connects individuals, households, and organizations with efficient
              waste collection and sorting systems.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              With Sortify, users can easily track waste output, earn rewards for eco-friendly practices, and contribute
              to cleaner, greener communities. By integrating data analytics and AI-driven insights, Sortify supports
              municipalities and recycling companies in improving waste collection efficiency and reducing landfill
              waste.
            </p>
            <p className="text-lg leading-relaxed font-medium text-foreground">
              We believe sustainability starts with everyday actions and Sortify is here to make every action count.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 mt-12">
            <div className="p-6 rounded-xl bg-muted/50 border border-border">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Target className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Our Mission</h3>
              <p className="text-muted-foreground">
                We provide smart waste sorting solutions that reduce contamination at the source and increase the volume
                of plastic waste collected for recycling daily.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-muted/50 border border-border">
              <div className="w-12 h-12 rounded-lg bg-secondary/10 flex items-center justify-center mb-4">
                <Leaf className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Our Vision</h3>
              <p className="text-muted-foreground">
                We envision to transform KNUST into a net-zero plastic waste campus that inspires sustainable waste
                management beyond its campus through smart, primary level waste sorting technology.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-muted/50 border border-border">
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Zap className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Innovation</h3>
              <p className="text-muted-foreground">
                Leveraging AI and data analytics to optimize waste collection and promote eco-friendly practices.
              </p>
            </div>

            <div className="p-6 rounded-xl bg-muted/50 border border-border">
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Users className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">Community</h3>
              <p className="text-muted-foreground">
                Connecting individuals, organizations, and municipalities for cleaner, greener communities.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
