import Image from "next/image"
import { ChevronRight } from "lucide-react"

const sports = [
  {
    name: "Cricket",
    events: "36 Live Events",
    image: "/images/sport-cricket.jpg",
    featured: true,
  },
  {
    name: "Hockey",
    events: "22 Live Events",
    image: "/images/sport-hockey.jpg",
    featured: true,
  },
  {
    name: "Football",
    events: "52 Live Events",
    image: "/images/sport-football.jpg",
    featured: true,
  },
  {
    name: "Basketball",
    events: "48 Live Events",
    image: "/images/sport-basketball.jpg",
    featured: false,
  },
  {
    name: "Tennis",
    events: "24 Live Events",
    image: "/images/sport-tennis.jpg",
    featured: false,
  },
  {
    name: "Swimming",
    events: "16 Live Events",
    image: "/images/sport-swimming.jpg",
    featured: false,
  },
]

export function SportsGrid() {
  return (
    <section id="events" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Featured</span>
            <h2
              className="mt-2 text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Popular Sports
            </h2>
          </div>
          <a
            href="#"
            className="hidden items-center gap-1 text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:text-primary/80 sm:flex"
          >
            View All <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        {/* Grid - top 3 featured large, bottom 3 compact */}
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sports.slice(0, 3).map((sport) => (
            <a
              key={sport.name}
              href="#"
              className="group relative overflow-hidden rounded-xl aspect-[16/11]"
            >
              <Image
                src={sport.image}
                alt={`${sport.name} action shot`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-5 lg:p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="text-xs font-semibold uppercase tracking-widest text-primary">
                    {sport.events}
                  </span>
                </div>
                <h3
                  className="text-2xl font-black uppercase tracking-tight text-foreground lg:text-3xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {sport.name}
                </h3>
              </div>

              <div className="absolute inset-0 flex items-center justify-center bg-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/90 text-primary-foreground">
                  <ChevronRight className="h-6 w-6" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Bottom row - smaller cards */}
        <div className="mt-4 grid gap-4 grid-cols-2 lg:grid-cols-3">
          {sports.slice(3).map((sport) => (
            <a
              key={sport.name}
              href="#"
              className="group relative overflow-hidden rounded-xl aspect-[4/3]"
            >
              <Image
                src={sport.image}
                alt={`${sport.name} action shot`}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />

              <div className="absolute inset-x-0 bottom-0 p-4 lg:p-5">
                <div className="flex items-center gap-2 mb-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  <span className="text-[10px] font-semibold uppercase tracking-widest text-primary">
                    {sport.events}
                  </span>
                </div>
                <h3
                  className="text-lg font-black uppercase tracking-tight text-foreground lg:text-xl"
                  style={{ fontFamily: "var(--font-heading)" }}
                >
                  {sport.name}
                </h3>
              </div>

              <div className="absolute inset-0 flex items-center justify-center bg-primary/10 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/90 text-primary-foreground">
                  <ChevronRight className="h-5 w-5" />
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
