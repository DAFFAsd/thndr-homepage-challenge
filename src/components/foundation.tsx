import { Button } from '@/components/ui/button'
import { ArrowRight, Plug, ShieldCheck, Zap, Activity, Globe, Database } from 'lucide-react'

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
    icon: Activity,
    value: '99.9%',
    label: 'Platform Uptime',
    color: 'text-[#22d3ee]',
  },
  {
    icon: Globe,
    value: '10M+',
    label: 'Predictions Governed Daily',
    color: 'text-[#22d3ee]',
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
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            AI governance, <span className="text-[#f59e0b]">live in production.</span>
          </h3>
          <p className="text-muted-foreground mb-12">
            Helping organizations automate governance and manage AI risk at scale.
          </p>

          {/* Chart Placeholder */}
          <div className="max-w-4xl mx-auto mb-16 h-32 relative">
            <svg className="w-full h-full" viewBox="0 0 800 120" preserveAspectRatio="none">
              <defs>
                <linearGradient id="chartGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#22d3ee" />
                  <stop offset="100%" stopColor="#f59e0b" />
                </linearGradient>
              </defs>
              <path
                d="M0,100 Q100,90 200,70 T400,50 T600,30 T800,10"
                fill="none"
                stroke="url(#chartGradient)"
                strokeWidth="2"
              />
              <path
                d="M0,100 Q100,90 200,70 T400,50 T600,30 T800,10 L800,120 L0,120 Z"
                fill="url(#chartGradient)"
                opacity="0.1"
              />
              {/* Dots */}
              {[0, 100, 200, 300, 400, 500, 600, 700, 800].map((x, i) => (
                <circle key={i} cx={x} cy={100 - i * 10} r="3" fill="#22d3ee" />
              ))}
            </svg>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div
                  className={`w-12 h-12 rounded-lg bg-[#1a1f2e] flex items-center justify-center mx-auto mb-4 ${stat.color}`}
                >
                  <stat.icon className="h-6 w-6" />
                </div>
                <div className={`text-4xl md:text-5xl font-bold ${stat.color} mb-2`}>{stat.value}</div>
                <div className="text-muted-foreground">{stat.label}</div>
                <div className="mt-4 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
