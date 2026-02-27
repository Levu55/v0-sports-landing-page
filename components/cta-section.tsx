import { Button } from "@/components/ui/button"
import { Zap, Shield, Globe } from "lucide-react"

const features = [
  {
    icon: Zap,
    title: "Real-Time Updates",
    description: "Get instant score updates and live commentary across all major sports leagues worldwide.",
  },
  {
    icon: Shield,
    title: "Exclusive Content",
    description: "Access behind-the-scenes footage, expert analysis, and premium highlights only for members.",
  },
  {
    icon: Globe,
    title: "Global Coverage",
    description: "Follow 30+ sports from every continent with comprehensive event schedules and results.",
  },
]

export function CTASection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        {/* Features */}
        <div className="grid gap-6 sm:grid-cols-3 mb-20">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="flex flex-col items-center text-center rounded-xl border border-border bg-card p-8">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-primary/15">
                  <Icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="text-lg font-bold text-foreground">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            )
          })}
        </div>

        {/* CTA Banner */}
        <div className="relative overflow-hidden rounded-2xl border border-primary/20 bg-card p-8 text-center lg:p-16">
          {/* Background glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

          <div className="relative z-10">
            <span className="text-xs font-bold uppercase tracking-widest text-primary">Join the arena</span>
            <h2
              className="mt-4 text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl lg:text-6xl text-balance"
              style={{ fontFamily: "var(--font-heading)" }}
            >
              Never Miss a Moment
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-muted-foreground">
              Sign up for free and get personalized alerts, exclusive highlights, and real-time scores delivered straight to you.
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full max-w-sm rounded-lg border border-border bg-secondary px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                aria-label="Email address"
              />
              <Button size="lg" className="w-full font-semibold uppercase tracking-wider text-sm sm:w-auto">
                Get Started
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
