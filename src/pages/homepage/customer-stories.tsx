import { useState } from 'react'

const testimonials = [
  {
    quote: 'Thndr AI helped us achieve compliance 3x faster while maintaining full visibility.',
    role: 'Chief AI Officer',
    company: 'Enterprise Healthcare',
    metric: '80% reduction in compliance time',
    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&h=200&fit=crop',
  },
  {
    quote: 'Complete governance across 50+ models without adding overhead to ML teams.',
    role: 'VP of Engineering',
    company: 'Enterprise Healthcare',
    metric: '100% model coverage',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?w=400&h=200&fit=crop',
  },
  {
    quote: 'Seamless integration with our stack. Audit-ready in weeks, not months.',
    role: 'Head of ML Operations',
    company: 'Financial Services',
    metric: '25% faster time to market',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=200&fit=crop',
  },
  {
    quote: 'Automated governance that scaled with our rapid AI deployment.',
    role: 'CTO',
    company: 'Tech Scale-up',
    metric: '50+ agents governed',
    image: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?w=400&h=200&fit=crop',
  },
]

function TestimonialImage({ src, alt }: { src: string; alt: string }) {
  const [errored, setErrored] = useState(false)

  if (errored) {
    return (
      <div className="w-full h-full bg-gradient-to-br from-[#1a2a4a] to-[#0f1420] flex items-center justify-center">
        <span className="text-xs text-muted-foreground/50 select-none">No image</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className="w-full h-full object-cover"
      onError={() => setErrored(true)}
    />
  )
}

export function CustomerStories() {
  return (
    <section className="py-24 bg-[#101323]">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Customer Stories</h2>
          <p className="text-muted-foreground text-lg">
            How organizations use Thndr AI to govern AI with clarity and control.
          </p>
        </div>

        {/* Testimonial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-[#1a1f33] border border-border/50 rounded-xl overflow-hidden hover:border-border transition-colors"
            >
              {/* Image */}
              <div className="h-40 overflow-hidden">
                <TestimonialImage
                  src={testimonial.image}
                  alt={`${testimonial.company} team`}
                />
              </div>

              {/* Content */}
              <div className="p-5">
                <p className="text-sm text-foreground mb-4 italic">{`"${testimonial.quote}"`}</p>
                <div className="mb-4">
                  <p className="font-medium text-foreground text-sm">{testimonial.role}</p>
                  <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                </div>

                {/* Metric Badge */}
                <div className="inline-block px-3 py-1.5 rounded-full bg-[#10b981]/10 border border-[#10b981]/30">
                  <span className="text-xs text-[#10b981] font-medium">{testimonial.metric}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
