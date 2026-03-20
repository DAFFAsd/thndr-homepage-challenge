import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

const companyLogos = [
  { name: 'UnitedHealth Group', width: 140 },
  { name: 'Apple', width: 40 },
  { name: 'CVS Health', width: 120 },
  { name: 'Amazon', width: 100 },
  { name: 'McKesson', width: 120 },
  { name: 'Cencora', width: 100 },
]

export function Hero() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0a0e17] via-[#0f1a2a] to-[#0a0e17]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1a2a4a]/30 via-transparent to-transparent" />

      <div className="container relative z-10 mx-auto px-6 text-center">
        {/* Main Headline */}
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-balance">
          <span className="bg-gradient-to-r from-[#22d3ee] via-[#5b8def] to-[#8b5cf6] bg-clip-text text-transparent">
            Automated AI governance.
          </span>
          <br />
          <span className="text-foreground">End-to-end.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Fast. Flexible. Trusted. Built for regulated AI organizations
        </p>

        {/* CTA Button */}
        <Button
          size="lg"
          className="bg-gradient-to-r from-[#5b8def] to-[#6366f1] hover:from-[#4a7cde] hover:to-[#5254e0] text-white px-8 py-6 text-base font-medium rounded-lg"
        >
          Book a Demo
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        {/* Trust Section */}
        <div className="mt-24">
          <p className="text-sm text-muted-foreground mb-8">Trusted by AI-Driven Teams</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-60">
            {companyLogos.map((logo) => (
              <div
                key={logo.name}
                className="text-muted-foreground font-semibold text-sm md:text-base tracking-wider"
                style={{ minWidth: logo.width }}
              >
                {logo.name === 'Apple' ? (
                  <svg className="h-8 w-8 mx-auto" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                  </svg>
                ) : logo.name === 'Amazon' ? (
                  <span className="font-bold text-lg">amazon</span>
                ) : (
                  <span className="uppercase">{logo.name}</span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom border/divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
    </section>
  )
}
