import { AlertTriangle, CircleDashed, Users, Scale, ShieldCheck, Unplug } from 'lucide-react'

const challenges = [
  {
    icon: Unplug,
    title: 'Disconnected ML Tools',
    description: 'Too many vendors, no seamless integration.',
    color: 'text-[#5b8def]',
  },
  {
    icon: AlertTriangle,
    title: 'Scattered Systems',
    description: 'Data, models, and infrastructure are fragmented.',
    color: 'text-[#f59e0b]',
  },
  {
    icon: CircleDashed,
    title: 'Complex AI Lifecycle',
    description: 'Manual workflows slow delivery and scaling.',
    color: 'text-muted-foreground',
  },
  {
    icon: Users,
    title: 'Team Silos',
    description: 'Teams operate without shared visibility.',
    color: 'text-[#5b8def]',
  },
  {
    icon: Scale,
    title: 'Rising Accountability',
    description: 'Regulations demand control and explainability.',
    color: 'text-[#5b8def]',
  },
  {
    icon: ShieldCheck,
    title: 'Customer Governance Requirements',
    description: 'Trust requires transparency and proof.',
    color: 'text-[#5b8def]',
  },
]

export function Challenges() {
  return (
    <section className="py-20 bg-gradient-to-b from-[#0a0e17] to-[#0f1420]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            {"AI is scaling fast. Governance isn't."}
          </h2>
          <p className="text-muted-foreground text-lg">
            Six structural challenges preventing safe, scalable AI.
          </p>
        </div>

        {/* Challenge Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
          {challenges.map((challenge, index) => (
            <div
              key={index}
              className="bg-[#0f1420] border border-border/50 rounded-lg p-5 hover:border-border transition-colors"
            >
              <div className="flex items-start gap-3">
                <challenge.icon className={`h-5 w-5 ${challenge.color} mt-0.5 flex-shrink-0`} />
                <div>
                  <h3 className="font-semibold text-foreground mb-1">{challenge.title}</h3>
                  <p className="text-sm text-muted-foreground">{challenge.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Text */}
        <p className="text-muted-foreground max-w-3xl">
          We understand the frustration, with over 15 years of experience, we help teams deliver AI products
        </p>
      </div>
    </section>
  )
}
