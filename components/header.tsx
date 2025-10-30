"use client"

import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"
import Image from "next/image"
import Link from "next/link"
import { useState, useEffect } from "react"
import { Menu, X, ChevronDown } from "lucide-react"
import { usePathname } from "next/navigation"

const tabs = [
  { id: "home", label: "Home", href: "/" },
  { id: "demo", label: "Demo", href: "/demo" },
  {
    id: "stakeholders",
    label: "Stakeholders",
    href: "/stakeholders",
    subTabs: [
      { id: "customers", label: "Customers", href: "/stakeholders#customers-section" },
      { id: "users", label: "Users", href: "/stakeholders#users-section" },
      { id: "partners", label: "Partners", href: "/stakeholders#partners-section" },
      { id: "investors", label: "Investors", href: "/stakeholders#sponsors-section" },
    ],
  },
  {
    id: "about",
    label: "About Us",
    href: "/about-us",
    subTabs: [
      { id: "who-we-are", label: "Who We Are", href: "/about-us/who-we-are" },
      { id: "our-team", label: "Our Team", href: "/about-us/team" },
    ],
  },
  { id: "connect", label: "Connect", href: "/connect" },
]

export function Header() {
  const pathname = usePathname()
  const [activeTab, setActiveTab] = useState("home")
  const [activeStakeholderTab, setActiveStakeholderTab] = useState<string | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [stakeholdersOpen, setStakeholdersOpen] = useState(false)
  const [aboutUsOpen, setAboutUsOpen] = useState(false)
  const [theme, setTheme] = useState<"light" | "dark">("light")

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" | null
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches
    const initialTheme = savedTheme || (prefersDark ? "dark" : "light")
    setTheme(initialTheme)

    // Listen for theme changes
    const observer = new MutationObserver(() => {
      const isDark = document.documentElement.classList.contains("dark")
      setTheme(isDark ? "dark" : "light")
    })

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const updateActiveStakeholderTab = () => {
      if (pathname === "/stakeholders") {
        const hash = window.location.hash
        if (hash === "#customers-section") {
          setActiveStakeholderTab("customers")
        } else if (hash === "#users-section") {
          setActiveStakeholderTab("users")
        } else if (hash === "#partners-section") {
          setActiveStakeholderTab("partners")
        } else if (hash === "#sponsors-section") {
          setActiveStakeholderTab("investors")
        } else {
          setActiveStakeholderTab(null)
        }
      } else {
        setActiveStakeholderTab(null)
      }
    }

    updateActiveStakeholderTab()
    window.addEventListener("hashchange", updateActiveStakeholderTab)

    return () => window.removeEventListener("hashchange", updateActiveStakeholderTab)
  }, [pathname])

  useEffect(() => {
    if (pathname === "/") {
      setActiveTab("home")
    } else if (pathname === "/demo") {
      setActiveTab("demo")
    } else if (pathname.startsWith("/stakeholders")) {
      setActiveTab("stakeholders")
    } else if (pathname === "/about-us/who-we-are") {
      setActiveTab("who-we-are")
    } else if (pathname === "/about-us/team") {
      setActiveTab("our-team")
    } else if (pathname.startsWith("/about-us")) {
      setActiveTab("about")
    } else if (pathname === "/connect") {
      setActiveTab("connect")
    }
  }, [pathname])

  const handleTabClick = (tabId: string, href: string) => {
    setActiveTab(tabId)
    setMobileMenuOpen(false)
    setStakeholdersOpen(false)
    setAboutUsOpen(false)

    if (href.includes("#customers-section")) {
      setActiveStakeholderTab("customers")
    } else if (href.includes("#users-section")) {
      setActiveStakeholderTab("users")
    } else if (href.includes("#partners-section")) {
      setActiveStakeholderTab("partners")
    } else if (href.includes("#sponsors-section")) {
      setActiveStakeholderTab("investors")
    }

    if (href.startsWith("#")) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" })
      }
    }
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" onClick={() => setActiveTab("home")} className="flex items-center">
            <Image
              src={theme === "dark" ? "/images/sortify-logo-dark.png" : "/images/sortify-logo-light.png"}
              alt="Sortify"
              width={160}
              height={45}
              className="h-10 w-auto"
              priority
            />
          </Link>

          <nav className="hidden md:flex items-center gap-1">
            {tabs.map((tab) =>
              tab.subTabs ? (
                <div key={tab.id} className="relative">
                  <button
                    onClick={() => {
                      if (tab.id === "stakeholders") {
                        setStakeholdersOpen(!stakeholdersOpen)
                        setAboutUsOpen(false)
                      } else if (tab.id === "about") {
                        setAboutUsOpen(!aboutUsOpen)
                        setStakeholdersOpen(false)
                      }
                    }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center gap-1 ${
                      activeTab === tab.id || tab.subTabs.some((sub) => sub.id === activeTab)
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-white hover:bg-[oklch(0.65_0.18_150)]"
                    }`}
                  >
                    {tab.label}
                    <ChevronDown className="w-4 h-4" />
                  </button>
                  {((tab.id === "stakeholders" && stakeholdersOpen) || (tab.id === "about" && aboutUsOpen)) && (
                    <div className="absolute top-full left-0 mt-1 bg-background border border-border rounded-lg shadow-lg py-2 min-w-[160px]">
                      {tab.subTabs.map((subTab) => (
                        <Link
                          key={subTab.id}
                          href={subTab.href}
                          onClick={() => handleTabClick(subTab.id, subTab.href)}
                          className={`block px-4 py-2 text-sm transition-colors ${
                            (tab.id === "stakeholders" && activeStakeholderTab === subTab.id) ||
                            (tab.id === "about" && activeTab === subTab.id)
                              ? "bg-[oklch(0.65_0.18_150)] text-white font-medium"
                              : "hover:bg-[oklch(0.65_0.18_150)] hover:text-white"
                          }`}
                        >
                          {subTab.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={tab.id}
                  href={tab.href}
                  onClick={() => handleTabClick(tab.id, tab.href)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                    activeTab === tab.id
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-white hover:bg-[oklch(0.65_0.18_150)]"
                  }`}
                >
                  {tab.label}
                </Link>
              ),
            )}
          </nav>

          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/waitlist">
              <Button size="sm" className="bg-[oklch(0.65_0.18_150)] text-white hover:bg-[oklch(0.65_0.18_150)]/90">
                Join Our Waitlist
              </Button>
            </Link>

            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="md:hidden p-2 text-foreground">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-border">
            <nav className="flex flex-col gap-2">
              {tabs.map((tab) =>
                tab.subTabs ? (
                  <div key={tab.id}>
                    <button
                      onClick={() => {
                        if (tab.id === "stakeholders") {
                          setStakeholdersOpen(!stakeholdersOpen)
                          setAboutUsOpen(false)
                        } else if (tab.id === "about") {
                          setAboutUsOpen(!aboutUsOpen)
                          setStakeholdersOpen(false)
                        }
                      }}
                      className="w-full px-4 py-2 rounded-lg text-sm font-medium transition-all flex items-center justify-between text-muted-foreground hover:text-white hover:bg-[oklch(0.65_0.18_150)]"
                    >
                      {tab.label}
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          (tab.id === "stakeholders" && stakeholdersOpen) || (tab.id === "about" && aboutUsOpen)
                            ? "rotate-180"
                            : ""
                        }`}
                      />
                    </button>
                    {((tab.id === "stakeholders" && stakeholdersOpen) || (tab.id === "about" && aboutUsOpen)) && (
                      <div className="ml-4 mt-2 space-y-2">
                        {tab.subTabs.map((subTab) => (
                          <Link
                            key={subTab.id}
                            href={subTab.href}
                            onClick={() => handleTabClick(subTab.id, subTab.href)}
                            className={`block px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                              (tab.id === "stakeholders" && activeStakeholderTab === subTab.id) ||
                              (tab.id === "about" && activeTab === subTab.id)
                                ? "bg-[oklch(0.65_0.18_150)] text-white"
                                : "text-muted-foreground hover:text-white hover:bg-[oklch(0.65_0.18_150)]"
                            }`}
                          >
                            {subTab.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    key={tab.id}
                    href={tab.href}
                    onClick={() => handleTabClick(tab.id, tab.href)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab.id
                        ? "bg-primary text-primary-foreground"
                        : "text-muted-foreground hover:text-white hover:bg-[oklch(0.65_0.18_150)]"
                    }`}
                  >
                    {tab.label}
                  </Link>
                ),
              )}
            </nav>
          </div>
        )}
      </div>
    </header>
  )
}
