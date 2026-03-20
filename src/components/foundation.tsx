import { Button } from '@/components/ui/button'
import { ArrowRight, Plug, ShieldCheck, Zap, Rocket, Brain, Database, Activity, Globe } from 'lucide-react'

const pillars = [
  {
    title: 'Unified',
    description: 'Eliminate fragmented AI oversight across tools, teams, and vendors.',
    icon: Plug,
    color: 'from-[#5b8def]/20 to-[#8b5cf6]/20',
    borderColor: 'border-[#5b8def]/30',
    iconColor: 'text-[#5b8def]',
    features: [
      '300+ integrations',
      'Vendor- and environment-agnostic',
      'Central AI governance registry',
    ],
  },
  {
    title: 'Trusted AI',
    description: 'Deploy AI with confidence across the organization and ecosystem.',
    icon: ShieldCheck,
    color: 'from-[#10b981]/20 to-[#22d3ee]/20',
    borderColor: 'border-[#10b981]/30',
    iconColor: 'text-[#22d3ee]',
    features: [
      'Continuous security, compliance, risk monitoring',
      'Organization-wide interpretability and transparency',
      'Centralized internal and external AI risk oversight',
    ],
  },
  {
    title: 'Automated',
    description: 'Reduce manual governance effort while accelerating compliant AI development.',
    icon: Zap,
    color: 'from-[#22d3ee]/20 to-[#5b8def]/20',
    borderColor: 'border-[#22d3ee]/30',
    iconColor: 'text-[#22d3ee]',
    features: [
      'Automated enforcement, reporting, auditing',
      'AI Governance committee workflows automated',
      'Faster AI development with governance controls',
    ],
  },
]

const stats = [
  {
    icon: Rocket,
    value: '99.9%',
    label: 'Platform Uptime',
    color: 'text-[#22d3ee]',
  },
  {
    icon: Brain,
    value: '10M+',
    label: 'Predictions Governed Daily',
    color: 'text-[#10b981]',
  },
  {
    icon: Database,
    value: '100%',
    label: 'Audit Coverage',
    color: 'text-[#f59e0b]',
  },
]

export function Foundation() {
  return (
    <section className="py-24 bg-[#0a0e17]">
      <div className="container mx-auto px-6">
        {/* Main Card */}
        <div className="bg-gradient-to-b from-[#0f1420] to-[#0a0e17] border border-border/50 rounded-2xl p-8 md:p-12 mb-16">
          {/* Header */}
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            The complete foundation for AI governance
          </h2>
          <p className="text-muted-foreground text-lg mb-12 max-w-2xl">
            Eliminate fragmentation, establish trust, and scale AI with automation.
          </p>

          {/* Pillars Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
            {pillars.map((pillar, index) => (
              <div
                key={index}
                className={`bg-gradient-to-b ${pillar.color} border ${pillar.borderColor} rounded-xl p-6`}
              >
                <h3 className="font-semibold text-foreground mb-2">{pillar.title}</h3>
                <p className="text-sm text-muted-foreground mb-6">{pillar.description}</p>

                {/* Icon */}
                <div className="mb-6">
                  <div
                    className={`w-12 h-12 rounded-lg bg-[#0a0e17]/50 flex items-center justify-center ${pillar.iconColor}`}
                  >
                    <pillar.icon className="h-6 w-6" />
                  </div>
                </div>

                {/* Features */}
                <ul className="space-y-3">
                  {pillar.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] mt-2 flex-shrink-0" />
                      <span className="text-sm text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* CTA Button */}
          <div className="text-center">
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#5b8def] to-[#6366f1] hover:from-[#4a7cde] hover:to-[#5254e0] text-white px-8"
            >
              Book a Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Live in Production Section */}
        <div className="text-center">
          <h3 className="text-3xl md:text-5xl font-bold text-foreground mb-4">
            AI governance, <span className="text-[#f59e0b]">live in production.</span>
          </h3>
          <p className="text-muted-foreground text-lg mb-16">
            Helping organizations automate governance and manage AI risk at scale.
          </p>

          {/* Chart Placeholder */}
          <div className="max-w-4xl mx-auto mb-20 relative h-[300px] flex items-center justify-center">
            {/* Background Glows */}
            <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-64 h-64 bg-[#f59e0b]/10 blur-[100px] rounded-full" />
            <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-64 h-64 bg-[#22d3ee]/10 blur-[100px] rounded-full" />
            
            <div className="relative w-full h-full border border-white/5 rounded-2xl overflow-hidden bg-[#0a0e17]/50">
              {/* Dot Grid Background */}
              <div className="absolute inset-0 z-0">
                <svg width="100%" height="100%">
                  <pattern id="dotGrid" x="0" y="0" width="24" height="24" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1.5" fill="#ffffff" fillOpacity="0.07" />
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#dotGrid)" />
                </svg>
              </div>

              <svg className="w-full h-full relative z-10 p-8" viewBox="0 0 800 200" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#f59e0b" />
                    <stop offset="40%" stopColor="#10b981" />
                    <stop offset="100%" stopColor="#22d3ee" />
                  </linearGradient>
                  {/* Mask for the dots inside the chart area if needed, but the image shows them backgrounded */}
                </defs>
                
                {/* Area Fill */}
                <path
                  d="M0,180 C100,180 150,120 200,100 C250,80 300,150 400,130 C500,110 550,60 600,80 C650,100 700,50 800,40 L800,200 L0,200 Z"
                  fill="url(#chartGradient)"
                  fillOpacity="0.05"
                />
                
                {/* Main Path */}
                <path
                  d="M0,180 C100,180 150,120 200,100 C250,80 300,150 400,130 C500,110 550,60 600,80 C650,100 700,50 800,40"
                  fill="none"
                  stroke="url(#chartGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  className="drop-shadow-[0_0_15px_rgba(34,211,238,0.2)]"
                />

                {/* Reference point and lines */}
                <line x1="450" y1="40" x2="450" y2="160" stroke="#10b981" strokeWidth="1" strokeOpacity="0.3" strokeDasharray="4 4" />
                <circle cx="450" cy="115" r="5" fill="#10b981" className="animate-pulse" />
                <circle cx="450" cy="115" r="12" stroke="#10b981" strokeWidth="1" strokeOpacity="0.2" fill="none" />
              </svg>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-5xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div
                  className={`w-12 h-12 rounded-lg bg-[#1a1f2e] flex items-center justify-center mx-auto mb-6 ${stat.color} border border-white/5`}
                >
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className={`text-5xl md:text-6xl font-bold ${stat.color} mb-3 tracking-tight`}>{stat.value}</div>
                <div className="text-muted-foreground text-sm font-medium tracking-wide">{stat.label}</div>
                <div className="mt-8 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
