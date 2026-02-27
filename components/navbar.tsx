"use client"

import { useState } from "react"
import Link from "next/link"
import { Menu, X, Search, Bell } from "lucide-react"
import { Button } from "@/components/ui/button"

const navLinks = [
  { label: "Events", href: "#events" },
  { label: "Scores", href: "#scores" },
  { label: "Schedule", href: "#schedule" },
  { label: "Athletes", href: "#athletes" },
  { label: "News", href: "#news" },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
            <span className="text-sm font-black text-primary-foreground tracking-tighter" style={{ fontFamily: "var(--font-heading)" }}>A</span>
          </div>
          <span className="text-xl font-black tracking-widest text-foreground uppercase" style={{ fontFamily: "var(--font-heading)" }}>Arena</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-8 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <button className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground" aria-label="Search">
            <Search className="h-5 w-5" />
          </button>
          <button className="relative rounded-full p-2 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground" aria-label="Notifications">
            <Bell className="h-5 w-5" />
            <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
          </button>
          <Button size="sm" className="font-semibold uppercase tracking-wider text-xs">
            Sign Up
          </Button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="rounded-lg p-2 text-foreground lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 pb-6 pt-4 lg:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="text-lg font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
                onClick={() => setMobileOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex items-center gap-3 pt-4 border-t border-border">
              <Button size="sm" className="w-full font-semibold uppercase tracking-wider text-xs">
                Sign Up
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
