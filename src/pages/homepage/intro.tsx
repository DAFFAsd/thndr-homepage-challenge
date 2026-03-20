import { useState } from 'react'
import { Play } from 'lucide-react'

export function Intro() {
  const [imgErrored, setImgErrored] = useState(false)

  function handlePlayActivate() {
    // Placeholder: wire up a modal or video player here
  }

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
        <div
          className="relative max-w-4xl mx-auto rounded-xl overflow-hidden border border-border/50 group cursor-pointer"
          role="button"
          tabIndex={0}
          aria-label="Watch how ThndrAI works"
          onClick={handlePlayActivate}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              handlePlayActivate()
            }
          }}
        >
          {/* Video Thumbnail Background */}
          <div className="aspect-video relative">
            {imgErrored ? (
              <div className="w-full h-full bg-gradient-to-br from-[#1a2a4a] to-[#0f1420]" />
            ) : (
              <img
                src="/thumbnails/thumbnail1.png"
                alt=""
                aria-hidden
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                onError={() => setImgErrored(true)}
              />
            )}
            {/* Overlay */}
            <div className="absolute inset-0 bg-[#0f1420]/40 group-hover:bg-[#0f1420]/30 transition-colors duration-300" />

            {/* Play Button */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-[#22d3ee] to-[#5b8def] flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-[#22d3ee]/20 ring-4 ring-white/10">
                <Play className="h-8 w-8 text-white ml-1" fill="white" aria-hidden />
              </div>
              <p className="text-base font-medium text-white mt-6 drop-shadow-md">Watch How ThndrAI Works</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
