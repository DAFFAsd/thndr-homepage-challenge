import { Button } from '@/components/ui/button'
import { ArrowRight, Plug, ShieldCheck, Rocket } from 'lucide-react'

const steps = [
  {
    number: '1.',
    title: 'Assess',
    description: 'We analyze your environment and governance needs.',
    icon: Plug,
    color: 'from-[#5b8def]/20 to-[#8b5cf6]/20',
    borderColor: 'border-[#5b8def]/30',
    iconColor: 'text-[#5b8def]',
    iconBg: 'bg-[#5b8def]/10',
  },
  {
    number: '2.',
    title: 'Architect',
    description: 'We design governance aligned with your infrastructure.',
    icon: ShieldCheck,
    color: 'from-[#10b981]/20 to-[#22d3ee]/20',
    borderColor: 'border-[#10b981]/30',
    iconColor: 'text-[#22d3ee]',
    iconBg: 'bg-[#10b981]/10',
  },
  {
    number: '3.',
    title: 'Deploy',
    description: 'We implement and deploy your governance platform.',
    icon: Rocket,
    color: 'from-[#22d3ee]/20 to-[#5b8def]/20',
    borderColor: 'border-[#22d3ee]/30',
    iconColor: 'text-[#22d3ee]',
    iconBg: 'bg-[#22d3ee]/10',
  },
]

export function Services() {
  return (
    <section className="py-24 bg-[#0f1420]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            {"We Don't Just "}
            <span className="text-[#f59e0b]">Provide Software.</span>
            <br />
            {'We Help You '}
            <span className="text-[#22d3ee]">Make It Work.</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-xl">
            Forward deployed engineers partner with your team to implement governance faster, reduce risk, and ensure
            production-ready AI systems.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`bg-gradient-to-b ${step.color} border ${step.borderColor} rounded-xl overflow-hidden`}
            >
              {/* Icon Header */}
              <div className={`h-32 ${step.iconBg} flex items-center justify-center`}>
                <step.icon className={`h-12 w-12 ${step.iconColor}`} />
              </div>

              {/* Content */}
              <div className="p-6">
                <p className="text-sm text-muted-foreground mb-1">{step.number}</p>
                <h3 className="text-lg font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="relative rounded-2xl overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[#0a0e17]">
            {/* Dot pattern */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle, #22d3ee 1px, transparent 1px)`,
                backgroundSize: '20px 20px',
                opacity: 0.15,
              }}
            />
          </div>

          <div className="relative z-10 py-16 px-8 text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Govern your AI with confidence</h3>
            <p className="text-muted-foreground mb-8">Deploy governance across your AI systems today with ThndrAI.</p>
            <Button
              size="lg"
              className="bg-gradient-to-r from-[#5b8def] to-[#6366f1] hover:from-[#4a7cde] hover:to-[#5254e0] text-white px-8"
            >
              Book a Demo
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
