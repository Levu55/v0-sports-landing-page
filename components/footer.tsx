import Link from "next/link"

const footerLinks = {
  Sports: ["Basketball", "Football", "Tennis", "Swimming", "Track & Field"],
  Company: ["About Us", "Careers", "Press", "Partners", "Contact"],
  Support: ["Help Center", "Terms of Service", "Privacy Policy", "Cookie Policy"],
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto max-w-7xl px-4 py-12 lg:px-8 lg:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <span className="text-sm font-black text-primary-foreground tracking-tighter" style={{ fontFamily: "var(--font-heading)" }}>A</span>
              </div>
              <span className="text-xl font-black tracking-widest text-foreground uppercase" style={{ fontFamily: "var(--font-heading)" }}>Arena</span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground max-w-xs">
              Your ultimate destination for live sports coverage, real-time scores, and exclusive highlights.
            </p>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-foreground">{category}</h4>
              <ul className="mt-4 flex flex-col gap-3">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
          <p className="text-xs text-muted-foreground">
            {'2026 Arena Sports. All rights reserved.'}
          </p>
          <div className="flex gap-6">
            {["Twitter", "Instagram", "YouTube"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-xs font-semibold uppercase tracking-wider text-muted-foreground transition-colors hover:text-primary"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
