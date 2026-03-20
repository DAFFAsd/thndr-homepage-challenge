import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'

interface ComingSoonProps {
  pageName: string
}

export function ComingSoon({ pageName }: ComingSoonProps) {
  return (
    <main className="min-h-[calc(100vh-140px)] flex items-center justify-center bg-[#020617] pt-20">
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(139,92,246,0.15)_0%,transparent_70%)]" />
      </div>

      <div className="relative z-10 text-center px-6 max-w-lg mx-auto">
        <p className="text-[#22d3ee] text-sm font-medium tracking-widest uppercase mb-6">
          {pageName}
        </p>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight">
          Coming Soon
        </h1>
        <p className="text-muted-foreground text-lg mb-10 leading-relaxed">
          This page is under construction. We&apos;re working on something great — check back soon.
        </p>
        <Link to="/">
          <Button
            size="lg"
            className="bg-gradient-to-r from-[#6366f1] to-[#22d3ee] hover:from-[#4f46e5] hover:to-[#0891b2] text-white px-8 py-6 text-base font-medium rounded-lg shadow-xl shadow-cyan-900/20 border border-white/10 transition-all duration-300 hover:scale-[1.02]"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Home
          </Button>
        </Link>
      </div>
    </main>
  )
}
