import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

function companySrc(filename: string) {
  return `/companies/${encodeURIComponent(filename)}`
}

/** Order matches design: UnitedHealth → Apple → CVS → Amazon → McKesson → Cencora */
const companyLogos: (
  | { type: 'img'; alt: string; src: string }
  | { type: 'apple'; alt: string }
)[] = [
  { type: 'img', alt: 'UnitedHealth Group', src: companySrc('UnitedHealth_Group-Logo (1).png') },
  { type: 'apple', alt: 'Apple' },
  { type: 'img', alt: 'CVS Health', src: companySrc('CVS_Health-Logo.wine (1).png') },
  { type: 'img', alt: 'Amazon', src: companySrc('Amazon_logo.svg (1).png') },
  { type: 'img', alt: 'McKesson', src: companySrc('McKesson-Logo (1).png') },
  { type: 'img', alt: 'Cencora', src: companySrc('cencora-logo (1).png') },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Base — deep navy */}
      <div className="absolute inset-0 bg-[#070b14]" />
      {/* Top-left: dark purple / indigo wash into the canvas */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_0%_0%,rgba(76,29,149,0.45)_0%,rgba(30,27,75,0.2)_35%,rgba(7,11,20,0)_65%)]" />
      <div className="absolute inset-0 bg-gradient-to-br from-[#312e81]/35 via-transparent to-transparent" />
      {/* Vertical depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e17]/80 via-[#070b14] to-[#0a0e17]" />
      {/* Center spotlight — soft teal/cyan glow behind headline */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_50%_38%,rgba(34,211,238,0.14)_0%,rgba(34,211,238,0.06)_28%,rgba(7,11,20,0)_62%)]" />
      {/* Subtle cool rim */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,rgba(15,23,42,0.5)_0%,transparent_45%)]" />

      <div className="container relative z-10 mx-auto px-6 text-center">
        {/* Main Headline — gradient line slightly smaller; white line larger (matches reference) */}
        <h1 className="font-bold leading-tight mb-6 text-balance">
          <span className="block text-4xl md:text-5xl lg:text-6xl bg-gradient-to-r from-[#a78bfa] via-[#5b8def] to-[#22d3ee] bg-clip-text text-transparent">
            Automated AI governance.
          </span>
          <span className="mt-2 block text-5xl md:text-6xl lg:text-7xl text-foreground">End-to-end.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Fast. Flexible. Trusted. Built for regulated AI organizations
        </p>

        {/* CTA — purple → teal like headline */}
        <Button
          size="lg"
          className="bg-gradient-to-r from-[#6366f1] via-[#5b8def] to-[#22d3ee] hover:from-[#5558e8] hover:via-[#4a7cde] hover:to-[#06b6d4] text-white px-8 py-6 text-base font-medium rounded-lg shadow-lg shadow-[#22d3ee]/10"
        >
          Book a Demo
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        {/* Trust Section */}
        <div className="mt-24">
          <p className="text-sm text-muted-foreground/90 mb-8">Trusted by AI-Driven Teams</p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 md:gap-x-14 md:gap-y-8">
            {companyLogos.map((logo) =>
              logo.type === 'apple' ? (
                <div
                  key={logo.alt}
                  role="img"
                  aria-label={logo.alt}
                  className="flex h-10 w-10 shrink-0 items-center justify-center"
                >
                  <svg className="h-9 w-9 text-white/85" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                </div>
              ) : (
                <img
                  key={logo.alt}
                  src={logo.src}
                  alt={logo.alt}
                  loading="lazy"
                  className="h-7 w-auto max-h-9 max-w-[min(140px,28vw)] object-contain object-center"
                />
              ),
            )}
          </div>
        </div>
      </div>

      {/* Bottom border/divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  )
}
