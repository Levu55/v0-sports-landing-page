import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { LiveTicker } from "@/components/live-ticker"
import { SportsGrid } from "@/components/sports-grid"
import { AthletesSection } from "@/components/athletes-section"
import { ScoresSection } from "@/components/scores-section"
import { NewsSection } from "@/components/news-section"
import { CTASection } from "@/components/cta-section"
import { Footer } from "@/components/footer"

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <LiveTicker />
      <SportsGrid />
      <AthletesSection />
      <ScoresSection />
      <NewsSection />
      <CTASection />
      <Footer />
    </main>
  )
}
