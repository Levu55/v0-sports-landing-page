import Image from "next/image"
import { ChevronRight, Clock } from "lucide-react"
import { Badge } from "@/components/ui/badge"

const articles = [
  {
    category: "Olympics",
    title: "Record-Breaking Performances Set the Stage for Next Season",
    excerpt: "Athletes from around the globe shattered expectations with historic results across multiple disciplines.",
    image: "/images/news-1.jpg",
    time: "2 hours ago",
    featured: true,
  },
  {
    category: "Basketball",
    title: "Championship Finals Deliver Unforgettable Showdown",
    excerpt: "A nail-biting finish sees the underdog rise in a legendary series clincher.",
    image: "/images/news-2.jpg",
    time: "5 hours ago",
    featured: false,
  },
  {
    category: "Football",
    title: "Last-Minute Goal Sends Fans Into Frenzy",
    excerpt: "A stoppage-time winner seals the title in a season-defining match at the packed stadium.",
    image: "/images/news-3.jpg",
    time: "8 hours ago",
    featured: false,
  },
]

export function NewsSection() {
  const featured = articles[0]
  const rest = articles.slice(1)

  return (
    <section id="news" className="py-20 lg:py-28 bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Header */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Breaking</span>
            <h2
              className="mt-2 text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl lg:text-5xl"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Latest News
            </h2>
          </div>
          <a
            href="#"
            className="hidden items-center gap-1 text-sm font-semibold uppercase tracking-wider text-primary transition-colors hover:text-primary/80 sm:flex"
          >
            View All <ChevronRight className="h-4 w-4" />
          </a>
        </div>

        {/* Grid */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Featured Article */}
          <a href="#" className="group relative overflow-hidden rounded-xl aspect-[16/10] lg:aspect-auto lg:row-span-2">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 lg:p-8">
              <Badge className="mb-3 bg-primary text-primary-foreground text-[10px] font-bold uppercase tracking-widest">
                {featured.category}
              </Badge>
              <h3
                className="text-xl font-black uppercase tracking-tight text-foreground sm:text-2xl lg:text-3xl text-balance"
                style={{ fontFamily: "var(--font-heading)" }}
              >
                {featured.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground line-clamp-2 max-w-md">
                {featured.excerpt}
              </p>
              <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                <Clock className="h-3.5 w-3.5" />
                <span>{featured.time}</span>
              </div>
            </div>
          </a>

          {/* Side Articles */}
          {rest.map((article) => (
            <a
              key={article.title}
              href="#"
              className="group flex gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/40 lg:gap-5 lg:p-5"
            >
              <div className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-lg sm:w-36 lg:w-40">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-1 flex-col justify-center min-w-0">
                <Badge variant="outline" className="mb-2 w-fit text-[10px] font-bold uppercase tracking-widest">
                  {article.category}
                </Badge>
                <h3 className="text-sm font-bold text-foreground line-clamp-2 sm:text-base lg:text-lg text-pretty">
                  {article.title}
                </h3>
                <p className="mt-2 hidden text-sm leading-relaxed text-muted-foreground line-clamp-2 sm:block">
                  {article.excerpt}
                </p>
                <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  <span>{article.time}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
