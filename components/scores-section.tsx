import { Badge } from "@/components/ui/badge"

const liveMatches = [
  {
    league: "NBA",
    team1: { name: "Lakers", score: 112 },
    team2: { name: "Celtics", score: 108 },
    time: "Final",
    isLive: false,
  },
  {
    league: "NFL",
    team1: { name: "Chiefs", score: 31 },
    team2: { name: "Eagles", score: 28 },
    time: "Q4 2:05",
    isLive: true,
  },
  {
    league: "EPL",
    team1: { name: "Arsenal", score: 3 },
    team2: { name: "Chelsea", score: 1 },
    time: "78'",
    isLive: true,
  },
  {
    league: "MLB",
    team1: { name: "Yankees", score: 5 },
    team2: { name: "Red Sox", score: 4 },
    time: "7th Inning",
    isLive: true,
  },
  {
    league: "NHL",
    team1: { name: "Rangers", score: 4 },
    team2: { name: "Bruins", score: 2 },
    time: "3rd Period",
    isLive: true,
  },
  {
    league: "ATP",
    team1: { name: "Djokovic", score: 2 },
    team2: { name: "Nadal", score: 1 },
    time: "3rd Set",
    isLive: true,
  },
]

export function ScoresSection() {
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
          {liveMatches.map((match, i) => (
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
                  <span className={`text-xs font-bold uppercase tracking-wider ${match.isLive ? "text-primary" : "text-muted-foreground"}`}>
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
