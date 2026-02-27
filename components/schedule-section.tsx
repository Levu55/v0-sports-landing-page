"use client"

import { useState } from "react"
import useSWR from "swr"
import { Calendar, MapPin, Clock, ChevronRight } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { staticSchedules } from "@/lib/static-data"

interface ScheduleMatch {
  team1: string
  team2: string
  date: string
  time: string
  venue: string
  tournament: string
}

interface SportSchedule {
  sport: string
  sportColor: string
  matches: ScheduleMatch[]
}

const fetcher = (url: string) => fetch(url).then((res) => res.json())

export function ScheduleSection() {
  const [activeSport, setActiveSport] = useState("Cricket")

  const { data: schedules } = useSWR<SportSchedule[]>("/api/schedules", fetcher, {
    fallbackData: staticSchedules,
  })

  const list = schedules ?? staticSchedules
  const activeSchedule = list.find((s) => s.sport === activeSport) ?? list[0]

  return (
    <section id="schedule" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Coming Up</span>
            <h2
              className="mt-2 text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Upcoming Schedule
            </h2>
          </div>
          <a
            href="#"
            className="hidden items-center gap-1 text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:text-primary/80 sm:flex"
          >
            Full Calendar <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        {/* Sport Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {list.map((schedule) => (
            <button
              key={schedule.sport}
              onClick={() => setActiveSport(schedule.sport)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-bold uppercase tracking-wider transition-all ${
                activeSport === schedule.sport
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary text-muted-foreground hover:bg-secondary/80 hover:text-foreground"
              }`}
            >
              {schedule.sport}
            </button>
          ))}
        </div>

        {/* Schedule Cards */}
        <div className="grid gap-4 sm:grid-cols-2">
          {activeSchedule.matches.map((match, i) => (
            <div
              key={i}
              className="group rounded-xl border border-border bg-card p-5 lg:p-6 transition-all hover:border-primary/40"
            >
              {/* Tournament Badge */}
              <div className="flex items-center justify-between mb-4">
                <Badge
                  variant="outline"
                  className="text-[10px] font-bold uppercase tracking-widest"
                >
                  {match.tournament}
                </Badge>
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: activeSchedule.sportColor }}
                  aria-hidden="true"
                />
              </div>

              {/* Match Teams */}
              <div className="flex items-center justify-center gap-4 mb-5">
                <span
                  className="text-lg font-black uppercase tracking-tight text-foreground lg:text-xl text-right flex-1"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {match.team1}
                </span>
                <span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/15 text-sm font-black text-primary"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  VS
                </span>
                <span
                  className="text-lg font-black uppercase tracking-tight text-foreground lg:text-xl text-left flex-1"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {match.team2}
                </span>
              </div>

              {/* Match Details */}
              <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-primary" />
                  <span>{match.date}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-primary" />
                  <span>{match.time}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5 text-primary" />
                  <span className="truncate max-w-[180px]">{match.venue}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
