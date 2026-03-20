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
  const carouselItems = [...companyLogos, ...companyLogos]

  return (
    <section className="hero-section relative min-h-screen flex flex-col items-center justify-center pt-20 pb-16 overflow-x-hidden bg-[#020617]">
      {/* Refined Spotlight Effect */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Top-left: soft purple wash (primary ambient tint) */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_95%_65%_at_0%_0%,rgba(139,92,246,0.26)_0%,rgba(91,33,182,0.14)_32%,rgba(30,27,75,0.06)_52%,transparent_72%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(155deg,rgba(76,29,149,0.18)_0%,rgba(15,23,42,0)_48%)]" />

        {/* Right side: Cyan/Greenish spotlight */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_65%_35%,rgba(45,212,191,0.18)_0%,rgba(30,58,138,0.08)_40%,transparent_80%)]" />

        {/* Mid-left: violet (blends with top-left) */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_35%_35%,rgba(167,139,250,0.12)_0%,rgba(76,29,149,0.06)_40%,transparent_80%)]" />
        
        {/* Center blend boost */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(255,255,255,0.02)_0%,transparent_50%)]" />
      </div>

      {/* Thin divider: low in hero but inset from viewport edge (bottom-0 clips / hides on many screens) */}
      <div
        className="pointer-events-none absolute bottom-10 left-0 right-0 z-[8] flex justify-center max-md:bottom-8"
        aria-hidden
      >
        <div className="hero-divider" />
      </div>

      <div className="container relative z-10 mx-auto px-6 text-center">
        <h1 className="font-bold mb-4 text-balance tracking-tight">
          <span className="block text-4xl md:text-6xl lg:text-7xl bg-gradient-to-r from-[#818cf8] via-[#5b8def] to-[#2dd4bf] bg-clip-text text-transparent leading-[1.15] pb-[0.08em]">
            Automated AI governance.
          </span>
          <span className="mt-1 block text-4xl md:text-6xl lg:text-7xl text-white leading-tight">
            End-to-end.
          </span>
        </h1>

        <p className="text-base md:text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
          Fast. Flexible. Trusted. Built for regulated AI organizations
        </p>

        <Button
          size="lg"
          className="bg-gradient-to-r from-[#6366f1] to-[#22d3ee] hover:from-[#4f46e5] hover:to-[#0891b2] text-white px-8 py-6 text-base font-medium rounded-lg shadow-xl shadow-cyan-900/20 border border-white/10 transition-all duration-300 hover:scale-[1.02]"
        >
          Book a Demo
          <ArrowRight className="ml-2 h-4 w-4" />
        </Button>

        <div className="mt-10 md:mt-14">
          <p className="text-sm text-muted-foreground/90 mb-5">Trusted by AI-Driven Teams</p>
          <div className="logo-carousel-mask">
            <div className="logo-carousel-track">
              {carouselItems.map((logo, index) =>
                logo.type === 'apple' ? (
                  <div
                    key={`${logo.alt}-${index}`}
                    role="img"
                    aria-label={logo.alt}
                    className="logo-carousel-item flex h-10 w-10 shrink-0 items-center justify-center"
                  >
                    <svg className="h-9 w-9 text-white/85" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                    </svg>
                  </div>
                ) : (
                  <img
                    key={`${logo.alt}-${index}`}
                    src={logo.src}
                    alt={logo.alt}
                    loading="lazy"
                    className="logo-carousel-item h-7 w-auto max-h-9 max-w-[150px] object-contain object-center"
                  />
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
