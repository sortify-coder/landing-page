export function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Download the app",
      description: "Get the Sortify app from your app store and create your account to start your sustainable journey.",
      emoji: "📱",
    },
    {
      number: "02",
      title: "Move to a bin near you",
      description: "Find a Sortify smart bin in your area using the app's location feature.",
      emoji: "📍",
    },
    {
      number: "03",
      title: "Follow the rules to dump your waste",
      description: "Sort your waste according to the bin's instructions and dispose items correctly.",
      emoji: "♻️",
    },
    {
      number: "04",
      title: "Scan the QR code to earn through the app",
      description: "Scan the bin's QR code after disposal to earn rewards and points for proper waste management.",
      emoji: "📸",
    },
    {
      number: "05",
      title: "Track your progress",
      description: "Monitor your environmental impact, rewards earned, and contribution to a cleaner campus.",
      emoji: "📊",
    },
  ]

  return (
    <section id="how-it-works" className="py-20 lg:py-32">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-4 text-balance">
            How <span className="text-secondary">Sortify</span> works
          </h2>
          <p className="text-lg text-muted-foreground text-pretty">
            Five simple steps to start your sustainable waste management journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-20 left-full w-full h-0.5 bg-border -translate-x-1/2 z-0" />
              )}
              <div className="relative bg-card rounded-2xl p-8 border border-border hover:border-secondary/50 transition-all duration-300 hover:shadow-lg z-10">
                <div className="text-6xl mb-6">{step.emoji}</div>
                <div className="text-sm font-bold text-secondary mb-3">STEP {step.number}</div>
                <h3 className="text-xl font-semibold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
