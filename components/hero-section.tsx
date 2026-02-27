"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Play, ChevronRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-athlete.jpg"
          alt="Athlete in motion on the track"
          fill
          className="object-cover"
          priority
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/85 to-background/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-28 pb-20 lg:px-8">
        <div className="max-w-2xl">
          {/* Live badge */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-primary/15 px-4 py-1.5 border border-primary/30">
            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-primary" />
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-primary">Live Now</span>
          </div>

          <h1
            className="text-5xl font-black uppercase leading-none tracking-tight text-foreground sm:text-6xl lg:text-8xl"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            Where
            <br />
            Champions
            <br />
            <span className="text-primary">Compete</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-relaxed text-muted-foreground lg:text-lg">
            Your ultimate destination for live sports coverage, real-time scores, breaking news, and exclusive highlights from around the world.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Button size="lg" className="gap-2 font-semibold uppercase tracking-wider text-sm">
              <Play className="h-4 w-4" />
              Watch Live
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="gap-2 font-semibold uppercase tracking-wider text-sm border-border text-foreground hover:bg-secondary"
            >
              Explore Events
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>

          {/* Stats */}
          <div className="mt-12 flex flex-wrap gap-8 lg:gap-12">
            {[
              { value: "200+", label: "Live Events" },
              { value: "50M+", label: "Global Fans" },
              { value: "30+", label: "Sports" },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-black text-foreground lg:text-4xl" style={{ fontFamily: "var(--font-heading)" }}>
                  {stat.value}
                </p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
