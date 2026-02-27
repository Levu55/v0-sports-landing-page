"use client"

import { ChevronRight, Trophy, TrendingUp, Target } from "lucide-react"

const athletes = [
  {
    name: "Marcus Rivera",
    sport: "Basketball",
    stat: "32.4 PPG",
    ranking: "#1",
    icon: Trophy,
    color: "bg-primary/15 text-primary",
  },
  {
    name: "Elena Voss",
    sport: "Tennis",
    stat: "89% Win Rate",
    ranking: "#2",
    icon: Target,
    color: "bg-primary/15 text-primary",
  },
  {
    name: "James Okafor",
    sport: "Football",
    stat: "28 Goals",
    ranking: "#3",
    icon: TrendingUp,
    color: "bg-primary/15 text-primary",
  },
  {
    name: "Kai Tanaka",
    sport: "Swimming",
    stat: "3 World Records",
    ranking: "#4",
    icon: Trophy,
    color: "bg-primary/15 text-primary",
  },
  {
    name: "Sofia Chen",
    sport: "Track & Field",
    stat: "10.49s 100m",
    ranking: "#5",
    icon: TrendingUp,
    color: "bg-primary/15 text-primary",
  },
]

export function AthletesSection() {
  return (
    <section id="athletes" className="py-20 lg:py-28 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Rankings</span>
            <h2
              className="mt-2 text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Top Athletes
            </h2>
          </div>
          <a
            href="#"
            className="hidden items-center gap-1 text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:text-primary/80 sm:flex"
          >
            Full Rankings <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        {/* Athletes List */}
        <div className="flex flex-col gap-3">
          {athletes.map((athlete) => {
            const Icon = athlete.icon
            return (
              <a
                key={athlete.name}
                href="#"
                className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/40 hover:bg-card/80 lg:gap-6 lg:p-5"
              >
                {/* Ranking */}
                <span
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-secondary text-xl font-black text-foreground"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {athlete.ranking}
                </span>

                {/* Icon */}
                <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${athlete.color}`}>
                  <Icon className="h-5 w-5" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-bold text-foreground lg:text-lg">{athlete.name}</h3>
                  <p className="text-sm text-muted-foreground">{athlete.sport}</p>
                </div>

                {/* Stat */}
                <div className="hidden text-right sm:block">
                  <p
                    className="text-lg font-black text-foreground"
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {athlete.stat}
                  </p>
                </div>

                {/* Arrow */}
                <ChevronRight className="h-5 w-5 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-1 group-hover:text-primary" />
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
