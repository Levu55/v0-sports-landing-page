"use client"

import useSWR from "swr"
import { Badge } from "@/components/ui/badge"
import { staticScores } from "@/lib/static-data"

interface Match {
  league: string
  team1: { name: string; score: number }
  team2: { name: string; score: number }
  time: string
  isLive: boolean
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function ScoresSection() {
  const { data: liveMatches } = useSWR<Match[]>("/api/scores", fetcher, {
    fallbackData: staticScores,
    refreshInterval: 30000,
  })

  const matches = liveMatches ?? staticScores

  return (
    <section id="scores" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Real-Time</span>
            <h2
              className="mt-2 text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Live Scores
            </h2>
          </div>
        </div>

        {/* Scores Grid */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {matches.map((match, i) => (
            <div
              key={i}
              className="group rounded-xl border border-border bg-card p-5 transition-all hover:border-primary/40"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-5">
                <Badge variant="outline" className="text-[10px] font-bold uppercase tracking-widest">
                  {match.league}
                </Badge>
                <div className="flex items-center gap-2">
                  {match.isLive && (
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                    </span>
                  )}
                  <span
                    className={`text-xs font-bold uppercase tracking-wider ${match.isLive ? "text-primary" : "text-muted-foreground"}`}
                  >
                    {match.time}
                  </span>
                </div>
              </div>

              {/* Teams */}
              <div className="flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-foreground">{match.team1.name}</span>
                  <span
                    className={`text-2xl font-black ${match.team1.score > match.team2.score ? "text-primary" : "text-foreground"}`}
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {match.team1.score}
                  </span>
                </div>
                <div className="h-px bg-border" />
                <div className="flex items-center justify-between">
                  <span className="text-base font-semibold text-foreground">{match.team2.name}</span>
                  <span
                    className={`text-2xl font-black ${match.team2.score > match.team1.score ? "text-primary" : "text-foreground"}`}
                    style={{ fontFamily: "var(--font-heading)" }}
                  >
                    {match.team2.score}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
