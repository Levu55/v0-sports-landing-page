"use client"

import { useEffect, useRef } from "react"
import useSWR from "swr"
import { staticTickerScores } from "@/lib/static-data"

interface TickerScore {
  sport: string
  team1: string
  score1: number
  team2: string
  score2: number
  status: string
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function LiveTicker() {
  const scrollRef = useRef<HTMLDivElement>(null)

  const { data: scores } = useSWR<TickerScore[]>("/api/ticker", fetcher, {
    fallbackData: staticTickerScores,
    refreshInterval: 15000,
  })

  const list = scores ?? staticTickerScores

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
        {[...list, ...list].map((game, i) => (
          <div key={i} className="flex shrink-0 items-center gap-4 border-r border-border px-6 py-3">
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
            <span
              className={`text-[10px] font-bold uppercase tracking-wider ${
                game.status === "Live" || game.status.startsWith("Q") || game.status === "HT"
                  ? "text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {game.status}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
