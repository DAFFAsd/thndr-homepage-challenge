import { Play } from 'lucide-react'

export function Intro() {
  return (
    <section className="py-24 bg-[#0f1420]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-12">
          <p className="text-[#22d3ee] text-sm font-medium tracking-wider uppercase mb-4">
            INTRODUCING THNDR AI
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-6 text-balance">
            A Unified Approach to AI Governance
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Thndr AI connects your existing AI infrastructure and automates governance across models, agents, and
            environments.
          </p>
        </div>

        {/* Video Preview */}
        <div className="relative max-w-4xl mx-auto rounded-xl overflow-hidden border border-border/50">
          {/* Video Thumbnail Background */}
          <div className="aspect-video bg-gradient-to-br from-[#1a2a4a] to-[#0f1420] relative">
            {/* Mock UI Elements */}
            <div className="absolute inset-0 p-6 opacity-60">
              {/* Left Panel */}
              <div className="absolute left-6 top-6 bottom-6 w-48 bg-[#1a1f2e]/80 rounded-lg p-4 hidden md:block">
                <div className="text-xs text-muted-foreground mb-4">Film Settings</div>
                {['Film Stock', 'Color', 'Curve', 'Print Film Emulation', 'Film Size', 'Grain Response'].map(
                  (item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                      <div className="w-3 h-3 rounded-full bg-[#22d3ee]/30" />
                      <span>{item}</span>
                    </div>
                  ),
                )}
              </div>

              {/* Right Panel */}
              <div className="absolute right-6 top-6 bottom-6 w-48 hidden md:block">
                {['Size', 'Softness', 'Strength', 'Saturation'].map((item, i) => (
                  <div key={i} className="mb-4">
                    <div className="text-xs text-muted-foreground mb-1">{item}</div>
                    <div className="h-1 bg-[#1a1f2e] rounded-full">
                      <div
                        className="h-full bg-gradient-to-r from-[#22d3ee] to-[#5b8def] rounded-full"
                        style={{ width: `${60 + i * 10}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Play Button */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <button
                type="button"
                aria-label="Play video: How ThndrAI Works"
                className="w-16 h-16 rounded-full bg-gradient-to-r from-[#22d3ee] to-[#5b8def] flex items-center justify-center hover:scale-105 transition-transform shadow-lg shadow-[#22d3ee]/20"
              >
                <Play className="h-6 w-6 text-white ml-1" fill="white" aria-hidden />
              </button>
              <p className="text-sm text-muted-foreground mt-4">Watch How ThndrAI Works</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
