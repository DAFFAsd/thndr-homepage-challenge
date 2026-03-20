import { useState } from 'react'
import { Database, Cpu, Rocket, Bot, Check, X } from 'lucide-react'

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

  return (
    <section className="py-24 bg-[#0f1420]">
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
          <div className="space-y-2">
            {governanceTabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left px-4 py-3 rounded-lg transition-all flex items-center gap-3 ${
                  activeTab === tab.id
                    ? 'text-[#22d3ee] border-l-2 border-[#22d3ee] bg-[#22d3ee]/5'
                    : 'text-muted-foreground hover:text-foreground border-l-2 border-transparent'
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
                  <Database className="h-10 w-10 text-[#22d3ee]" />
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
          <div className="bg-[#0a0e17] rounded-xl p-6 border border-border/50">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#22d3ee] to-[#5b8def] flex items-center justify-center mb-4">
              <Database className="h-5 w-5 text-white" />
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
        <div className="mb-16">
          <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4 text-center text-balance">
            The Platform built for real-world AI operations
          </h3>
          <p className="text-muted-foreground text-center max-w-3xl mx-auto mb-12">
            Unlike fragmented governance tools, Thndr AI gives every stakeholder full visibility, automated compliance,
            and scalable governance without being locked into a single vendor ecosystem.
          </p>

          {/* Comparison Table */}
          <div className="bg-[#0a0e17] rounded-xl border border-border/50 overflow-hidden max-w-4xl mx-auto">
            {/* Header */}
            <div className="grid grid-cols-3 gap-4 px-6 py-4 border-b border-border/50">
              <div className="text-sm font-medium text-muted-foreground">Feature</div>
              <div className="text-sm font-medium text-[#22d3ee] text-center border-x border-border/30 px-4">Thndr AI</div>
              <div className="text-sm font-medium text-muted-foreground text-center">Vendor-locked</div>
            </div>

            {/* Rows */}
            {comparisonFeatures.map((item, index) => (
              <div
                key={index}
                className={`grid grid-cols-3 gap-4 px-6 py-4 ${
                  index < comparisonFeatures.length - 1 ? 'border-b border-border/30' : ''
                }`}
              >
                <div className="text-sm text-muted-foreground">{item.feature}</div>
                <div className="text-sm text-muted-foreground border-x border-border/30 px-4">
                  <div className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-[#22d3ee] mt-0.5 flex-shrink-0" />
                    <span>{item.thndr}</span>
                  </div>
                </div>
                <div className="flex justify-center">
                  {item.vendorLocked ? (
                    <Check className="h-4 w-4 text-[#22d3ee]" />
                  ) : (
                    <X className="h-4 w-4 text-muted-foreground" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
