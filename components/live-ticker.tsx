"use client"

import { useEffect, useRef } from "react"

const scores = [
  { sport: "NBA", team1: "Lakers", score1: 112, team2: "Celtics", score2: 108, status: "Final" },
  { sport: "NFL", team1: "Chiefs", score1: 31, team2: "Eagles", score2: 28, status: "Q4 2:05" },
  { sport: "EPL", team1: "Arsenal", score1: 3, team2: "Chelsea", score2: 1, status: "FT" },
  { sport: "MLB", team1: "Yankees", score1: 5, team2: "Red Sox", score2: 4, status: "7th" },
  { sport: "NHL", team1: "Rangers", score1: 4, team2: "Bruins", score2: 2, status: "3rd" },
  { sport: "ATP", team1: "Djokovic", score1: 2, team2: "Nadal", score2: 1, status: "Live" },
  { sport: "NBA", team1: "Warriors", score1: 98, team2: "Bucks", score2: 101, status: "Q3 8:30" },
  { sport: "EPL", team1: "Man City", score1: 2, team2: "Liverpool", score2: 2, status: "HT" },
]

export function LiveTicker() {
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return

    let animationId: number
    let pos = 0

    const animate = () => {
      pos += 0.5
      if (pos >= el.scrollWidth / 2) pos = 0
      el.scrollLeft = pos
      animationId = requestAnimationFrame(animate)
    }

    animationId = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(animationId)
  }, [])

  return (
    <section className="border-y border-border bg-secondary/50">
      <div
        ref={scrollRef}
        className="flex overflow-hidden whitespace-nowrap"
        aria-label="Live scores ticker"
      >
        {[...scores, ...scores].map((game, i) => (
          <div
            key={i}
            className="flex shrink-0 items-center gap-4 border-r border-border px-6 py-3"
          >
            <span className="rounded bg-primary/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest text-primary">
              {game.sport}
            </span>
            <div className="flex items-center gap-3 text-sm">
              <span className="font-semibold text-foreground">{game.team1}</span>
              <span className="font-black text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                {game.score1}
              </span>
              <span className="text-muted-foreground">-</span>
              <span className="font-black text-foreground" style={{ fontFamily: "var(--font-heading)" }}>
                {game.score2}
              </span>
              <span className="font-semibold text-foreground">{game.team2}</span>
            </div>
            <span className={`text-[10px] font-bold uppercase tracking-wider ${
              game.status === "Live" || game.status.startsWith("Q") || game.status === "HT"
                ? "text-primary"
                : "text-muted-foreground"
            }`}>
              {game.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
