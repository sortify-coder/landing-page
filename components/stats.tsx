export function Stats() {
  const stats = [
    {
      value: "-",
      label: "Tons of Waste Sorted",
      icon: "♻️",
    },
    {
      value: "-",
      label: "Active Communities",
      icon: "🏘️",
    },
    {
      value: "-",
      label: "User Satisfaction",
      icon: "⭐",
    },
    {
      value: "-",
      label: "Waste Reduction",
      icon: "📉",
    },
  ]

  return (
    <section className="py-20 lg:py-32 bg-primary text-primary-foreground relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('/abstract-geometric-pattern.png')] opacity-5" />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-4 text-balance">
            Making a real impact together
          </h2>
          <p className="text-lg text-primary-foreground/80 text-pretty">
            Join the KNUST community in creating a cleaner, more sustainable campus
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="text-center p-8 rounded-2xl bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20"
            >
              <div className="text-5xl mb-4">{stat.icon}</div>
              <div className="text-4xl lg:text-5xl font-bold mb-2">{stat.value}</div>
              <div className="text-primary-foreground/80 font-medium">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
