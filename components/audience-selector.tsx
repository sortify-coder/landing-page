"use client"

import { useState } from "react"
import { Users, Handshake, Award, Building2 } from "lucide-react"

const audiences = [
  {
    id: "customers",
    label: "For Customers",
    icon: Building2,
    description: "Organizations & institutions",
  },
  {
    id: "users",
    label: "For Users",
    icon: Users,
    description: "Individual users & communities",
  },
  {
    id: "partners",
    label: "For Partners",
    icon: Handshake,
    description: "Businesses & municipalities",
  },
  {
    id: "sponsors",
    label: "For Sponsors",
    icon: Award,
    description: "Investors & organizations",
  },
]

export function AudienceSelector() {
  const [selected, setSelected] = useState("customers")

  const scrollToSection = (audienceId: string) => {
    setSelected(audienceId)
    const element = document.getElementById(`${audienceId}-section`)
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" })
    }
  }

  return (
    <section className="py-12 bg-muted/50 border-y border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">Who are you?</h2>
          <p className="text-muted-foreground">Discover how Sortify can help you</p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 max-w-6xl mx-auto">
          {audiences.map((audience) => (
            <button
              key={audience.id}
              onClick={() => scrollToSection(audience.id)}
              className={`group p-6 rounded-2xl border-2 transition-all duration-300 text-left ${
                selected === audience.id
                  ? "border-primary bg-primary/5 shadow-lg"
                  : "border-border bg-card hover:border-primary/50 hover:shadow-md"
              }`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-colors ${
                  selected === audience.id ? "bg-primary/20" : "bg-muted group-hover:bg-primary/10"
                }`}
              >
                <audience.icon
                  className={`w-6 h-6 ${selected === audience.id ? "text-primary" : "text-muted-foreground"}`}
                />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-1">{audience.label}</h3>
              <p className="text-sm text-muted-foreground">{audience.description}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
