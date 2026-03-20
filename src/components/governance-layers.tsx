import { useState } from 'react'
import { Database, Cpu, Rocket, Bot, Check, X, ArrowRight } from 'lucide-react'

const governanceTabs = [
  {
    id: 'data',
    label: 'Data Governance',
    icon: Database,
  },
  {
    id: 'model',
    label: 'AI Model Governance',
    icon: Cpu,
  },
  {
    id: 'deployment',
    label: 'Deployment Governance',
    icon: Rocket,
  },
  {
    id: 'agent',
    label: 'Agent Governance',
    icon: Bot,
  },
]

const governanceContent = {
  data: {
    title: 'Data Governance',
    subtitle: 'Build AI on trusted, compliant data.',
    description: 'Ensure visibility, control, and accountability from data ingestion to model input.',
    features: [
      'Data sourcing, ownership, and cataloging',
      'Privacy-preserving transformations and lineage',
      'Automated compliance checks and audits',
      'Access control and consent management',
    ],
  },
  model: {
    title: 'AI Model Governance',
    subtitle: 'Manage models with full lifecycle oversight.',
    description: 'Track model development, validation, and performance across your AI portfolio.',
    features: [
      'Model registry and version control',
      'Bias detection and fairness testing',
      'Performance monitoring and drift detection',
      'Documentation and audit trails',
    ],
  },
  deployment: {
    title: 'Deployment Governance',
    subtitle: 'Deploy with confidence and control.',
    description: 'Ensure safe, compliant deployment of AI systems across environments.',
    features: [
      'Environment-specific governance policies',
      'Automated deployment validation',
      'Rollback and incident management',
      'Production monitoring and alerting',
    ],
  },
  agent: {
    title: 'Agent Governance',
    subtitle: 'Control autonomous AI agents.',
    description: 'Maintain oversight of AI agents operating in production environments.',
    features: [
      'Agent action logging and audit',
      'Boundary and permission controls',
      'Real-time intervention capabilities',
      'Workflow and escalation management',
    ],
  },
}

const comparisonFeatures = [
  {
    feature: 'End-to-End Governance',
    thndr: 'Oversight across data, models, deployment, and agents in one unified system.',
    vendorLocked: false,
  },
  {
    feature: 'Multi-vendor Support',
    thndr: 'Works across different AI tools, cloud providers, and model vendors.',
    vendorLocked: false,
  },
  {
    feature: 'Automated Compliance',
    thndr: 'Built-in policy enforcement, reporting, and audit documentation.',
    vendorLocked: true,
  },
  {
    feature: 'Real-time Monitoring',
    thndr: 'Continuous tracking of performance, risk, drift, and incidents in production.',
    vendorLocked: true,
  },
  {
    feature: 'Agent Governance',
    thndr: 'Controls and monitors autonomous agents, workflows, and permissions.',
    vendorLocked: false,
  },
]

export function GovernanceLayers() {
  const [activeTab, setActiveTab] = useState('data')
  const content = governanceContent[activeTab as keyof typeof governanceContent]
  const activeTabMeta = governanceTabs.find((t) => t.id === activeTab)!
  const ActiveIcon = activeTabMeta.icon

  return (
    <section className="py-24 bg-[#0b1222]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-balance">
            Govern Every Layer of Your
            <br />
            AI Stack
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            From data to models to deployment and autonomous systems, Thndr AI provides end-to-end governance across your
            entire AI lifecycle.
          </p>
        </div>

        {/* Tabs and Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {/* Tab List */}
          <div className="flex lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-2 scrollbar-none">
            {governanceTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex-shrink-0 lg:w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3 whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'text-[#22d3ee] border-b-2 lg:border-b-0 lg:border-l-2 border-[#22d3ee] bg-[#22d3ee]/5'
                    : 'text-muted-foreground hover:text-foreground border-b-2 lg:border-b-0 lg:border-l-2 border-transparent'
                }`}
              >
                <tab.icon className="h-4 w-4" />
                {tab.label}
              </button>
            ))}
          </div>

          {/* Visual */}
          <div className="flex items-center justify-center">
            <div className="relative w-64 h-64 rounded-xl overflow-hidden border border-border/50">
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a2a4a] to-[#0f1420]" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-20 h-20 rounded-xl bg-gradient-to-br from-[#22d3ee]/20 to-[#5b8def]/20 border border-[#22d3ee]/30 flex items-center justify-center">
                  <ActiveIcon className="h-10 w-10 text-[#22d3ee]" />
                </div>
              </div>
              {/* Grid pattern */}
              <div className="absolute inset-0 opacity-20">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="absolute h-px w-full bg-[#22d3ee]/30" style={{ top: `${(i + 1) * 12.5}%` }} />
                ))}
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="absolute w-px h-full bg-[#22d3ee]/30" style={{ left: `${(i + 1) * 12.5}%` }} />
                ))}
              </div>
            </div>
          </div>

          {/* Content Panel */}
          <div className="bg-[#0b1222] rounded-xl p-6 border border-border/50">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#22d3ee] to-[#5b8def] flex items-center justify-center mb-4">
              <ActiveIcon className="h-5 w-5 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-foreground mb-1">{content.title}</h3>
            <p className="text-[#22d3ee] text-sm mb-4">{content.subtitle}</p>
            <p className="text-sm text-muted-foreground mb-6">{content.description}</p>
            <ul className="space-y-3">
              {content.features.map((feature, i) => (
                <li key={i} className="flex items-start gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#22d3ee] mt-2 flex-shrink-0" />
                  <span className="text-sm text-muted-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Comparison Section */}
        <div className="mt-32 relative">
          {/* Section Glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-[#22d3ee]/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6 tracking-tight">
              The Platform built for real-world AI operations
            </h2>
            <p className="text-slate-400 text-lg max-w-3xl mx-auto leading-relaxed">
              Unlike fragmented governance tools, Thndr AI gives every stakeholder full visibility, automated compliance,
              and scalable governance without being locked into a single vendor ecosystem.
            </p>
          </div>

          {/* Comparison Table */}
          <div className="relative max-w-5xl mx-auto px-4 md:px-0">
            {/* Scroll Container */}
            <div className="overflow-x-auto pb-8 mask-fade-right">
              <div className="relative min-w-[800px] bg-[#0b1222]/40 backdrop-blur-md rounded-[2.5rem] border border-white/5 overflow-hidden shadow-2xl">
                
                {/* Highlight Frame for Thndr AI Column */}
                <div className="absolute top-0 bottom-0 left-[36%] right-[33.5%] z-0 border border-[#22d3ee]/40 bg-[#22d3ee]/[0.03] shadow-[0_0_25px_rgba(34,211,238,0.1)] pointer-events-none" />
                
                {/* Table Content */}
                <div className="relative z-10">
                  {/* Header */}
                  <div className="grid grid-cols-[1.2fr_1fr_1fr] border-b border-white/5">
                    <div className="px-8 py-8 text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">Feature</div>
                    <div className="px-8 py-8 text-xl font-bold text-[#22d3ee] text-center flex flex-col items-center justify-center">
                      Thndr AI
                      <div className="w-12 h-1 bg-[#22d3ee] mt-2 rounded-full shadow-[0_0_10px_#22d3ee]" />
                    </div>
                    <div className="px-8 py-8 text-xs font-bold text-slate-500 uppercase tracking-[0.2em] text-center flex items-center justify-center">
                      Vendor-locked
                    </div>
                  </div>

                  {/* Rows */}
                  {comparisonFeatures.map((item, index) => (
                    <div
                      key={index}
                      className={`grid grid-cols-[1.2fr_1fr_1fr] transition-colors hover:bg-white/[0.01] ${
                        index < comparisonFeatures.length - 1 ? 'border-b border-white/5' : ''
                      }`}
                    >
                      <div className="px-8 py-8 text-base font-semibold text-slate-300 flex items-center">
                        {item.feature}
                      </div>
                      <div className="px-8 py-8 flex flex-col justify-center">
                        <div className="flex items-start gap-4">
                          <div className="mt-1 w-6 h-6 rounded-full bg-[#22d3ee]/20 flex items-center justify-center flex-shrink-0 shadow-[0_0_10px_rgba(34,211,238,0.2)]">
                            <Check className="h-3.5 w-3.5 text-[#22d3ee]" strokeWidth={4} />
                          </div>
                          <span className="text-sm text-slate-300 font-medium leading-relaxed">{item.thndr}</span>
                        </div>
                      </div>
                      <div className="px-8 py-8 flex items-center justify-center">
                        {item.vendorLocked ? (
                          <div className="w-6 h-6 rounded-full bg-[#10b981]/20 flex items-center justify-center shadow-[0_0_10px_rgba(16,185,129,0.2)]">
                            <Check className="h-3.5 w-3.5 text-[#10b981]" strokeWidth={4} />
                          </div>
                        ) : (
                          <div className="w-6 h-6 rounded-full bg-slate-800/50 flex items-center justify-center">
                            <X className="h-3.5 w-3.5 text-slate-500" strokeWidth={4} />
                          </div>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            
            {/* Table Bottom Decorative Glow */}
            <div className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-[#22d3ee]/20 blur-[100px] rounded-full opacity-30 pointer-events-none" />

            {/* Mobile Scroll Indicator Tip */}
            <div className="md:hidden text-center mt-4 group">
              <p className="text-slate-500 text-xs font-medium uppercase tracking-widest flex items-center justify-center gap-2">
                <ArrowRight className="h-3 w-3 animate-pulse rotate-180" />
                Scroll to compare
                <ArrowRight className="h-3 w-3 animate-pulse" />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
