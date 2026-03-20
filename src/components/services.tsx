import { Button } from '@/components/ui/button'
import { ArrowRight, Plug, Workflow, ShieldCheck } from 'lucide-react'

const steps = [
  {
    number: '1.',
    title: 'Assess',
    description: 'We analyze your environment and governance needs.',
    icon: Plug,
    color: 'text-[#5b8def]',
    glowColor: 'bg-[#5b8def]/20',
    chamberBg: 'bg-[#5b8def]/5',
  },
  {
    number: '2.',
    title: 'Architect',
    description: 'We design governance aligned with your infrastructure.',
    icon: Workflow,
    color: 'text-[#10b981]',
    glowColor: 'bg-[#10b981]/20',
    chamberBg: 'bg-[#10b981]/5',
  },
  {
    number: '3.',
    title: 'Deploy',
    description: 'We implement and deploy your governance platform.',
    icon: ShieldCheck,
    color: 'text-[#22d3ee]',
    glowColor: 'bg-[#22d3ee]/20',
    chamberBg: 'bg-[#22d3ee]/5',
  },
]

export function Services() {
  return (
    <section className="py-32 bg-[#0b1222] relative overflow-hidden">
      {/* Background Lighting Effects */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[#5b8def]/10 rounded-full blur-[120px] -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#10b981]/10 rounded-full blur-[120px] translate-y-1/2 pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            {"We Don't Just "}
            <span className="text-[#f59e0b]">Provide Software.</span>
            <br />
            {'We Help You '}
            <span className="text-[#22d3ee]">Make It Work.</span>
          </h2>
          <p className="text-slate-400 text-lg max-w-2xl leading-relaxed">
            Forward deployed engineers partner with your team to implement governance faster, reduce risk, and ensure
            production-ready AI systems.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-32">
          {steps.map((step, index) => (
            <div
              key={index}
              className="group relative flex flex-col bg-[#0f172a]/40 backdrop-blur-sm border border-white/5 rounded-[2rem] overflow-hidden transition-all duration-300 hover:border-white/10 hover:shadow-2xl hover:shadow-white/5"
            >
              {/* Icon Chamber */}
              <div className="relative h-56 flex items-center justify-center overflow-hidden">
                <div className={`absolute inset-0 opacity-20 ${step.chamberBg}`} />
                <div className="relative z-10 w-32 h-20 bg-[#1e293b]/80 border border-white/10 rounded-2xl flex items-center justify-center shadow-inner overflow-hidden">
                  <div className={`absolute inset-0 blur-xl opacity-30 ${step.glowColor}`} />
                  <step.icon className={`h-10 w-10 ${step.color} relative z-10`} />
                </div>
              </div>

              {/* Content */}
              <div className="p-10 pt-4">
                <p className="text-base font-medium text-slate-500 mb-2">{step.number}</p>
                <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
                <p className="text-slate-400 leading-relaxed">{step.description}</p>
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
