import { Button } from '@/components/ui/button'
import { ArrowRight, Plug, Workflow, Shield } from 'lucide-react'

const steps = [
  {
    number: '1.',
    title: 'Assess',
    description: 'We analyze your environment and governance needs.',
    icon: Plug,
    color: 'text-[#8686ff]',
    glowColor: 'bg-[#8686ff]/20',
    chamberBg: 'bg-[#8686ff]/5',
    borderColor: 'border-[#4c4cf4]',
    iconBg: 'bg-[#1a1c4b]',
  },
  {
    number: '2.',
    title: 'Architect',
    description: 'We design governance aligned with your infrastructure.',
    icon: Workflow,
    color: 'text-[#14b8a6]',
    glowColor: 'bg-[#14b8a6]/20',
    chamberBg: 'bg-[#14b8a6]/5',
    borderColor: 'border-[#0f766e]/60',
    iconBg: 'bg-[#0b2b2b]',
  },
  {
    number: '3.',
    title: 'Deploy',
    description: 'We implement and deploy your governance platform.',
    icon: Shield,
    color: 'text-[#38bdf8]',
    glowColor: 'bg-[#38bdf8]/20',
    chamberBg: 'bg-[#38bdf8]/5',
    borderColor: 'border-[#0369a1]/60',
    iconBg: 'bg-[#163548]',
  },
]

export function Services() {
  return (
    <section className="py-32 bg-[#020617] relative overflow-hidden">
      {/* Background Lighting Effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#5b8def]/5 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#10b981]/5 rounded-full blur-[120px] translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            {"We Don't Just "}
            <span className="text-[#f59e0b]">Provide Software.</span>
            <br />
            {'We Help You '}
            <span className="text-[#2DD4BF]">Make It Work.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-lg leading-relaxed">
            Forward deployed engineers partner with your team to implement governance faster, reduce risk, and ensure
            production-ready AI systems.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-32">
          {steps.map((step, index) => (
            <div
              key={index}
              className={`group relative flex flex-col bg-[#0f172a]/20 backdrop-blur-sm border ${step.borderColor} rounded-lg overflow-hidden transition-all duration-300`}
            >
              {/* Icon Chamber */}
              <div className="relative h-48 flex items-center justify-center overflow-hidden px-8 pt-8">
                <div className={`relative z-10 w-full h-full ${step.iconBg} rounded-xl flex items-center justify-center border border-white/5`}>
                  <step.icon className={`h-12 w-12 ${step.color} relative z-10`} strokeWidth={1.5} />
                </div>
              </div>

              {/* Content */}
              <div className="p-8 pt-6">
                <p className="text-sm font-bold text-white mb-2">{step.number}</p>
                <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="relative rounded-[2.5rem] overflow-hidden border border-white/5 group">
          {/* Background and Patterns */}
          <div className="absolute inset-0 bg-[#0b1222]">
            {/* Dense Dot pattern */}
            <div
              className="absolute inset-0 opacity-[0.4]"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, #22d3ee 1.5px, transparent 0)`,
                backgroundSize: '24px 24px',
                maskImage: 'radial-gradient(ellipse 80% 80% at 50% 50%, black, transparent)',
              }}
            />
            {/* Edge Bleeds */}
            <div className="absolute -left-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-[#5b8def]/20 rounded-full blur-[80px]" />
            <div className="absolute -right-20 top-1/2 -translate-y-1/2 w-64 h-64 bg-[#22d3ee]/20 rounded-full blur-[80px]" />
          </div>

          <div className="relative z-10 py-24 px-8 text-center">
            <h3 className="text-4xl md:text-5xl font-bold text-white mb-6">Govern your AI with confidence</h3>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">
              Deploy governance across your AI systems today with ThndrAI.
            </p>
            <Button
              size="lg"
              className="h-14 px-10 text-lg font-semibold bg-gradient-to-r from-[#5b8def] via-[#4f46e5] to-[#22d3ee] hover:scale-105 transition-transform text-white rounded-xl shadow-xl shadow-blue-500/20"
            >
              Book a Demo
              <ArrowRight className="ml-3 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
