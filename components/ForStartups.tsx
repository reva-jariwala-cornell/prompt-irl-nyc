'use client'

import { useInView } from '@/hooks/useInView'

const BENEFITS = [
  {
    stat: '50+',
    label: 'Real users',
    desc: 'Motivated builders actively using your product for 60 minutes straight.',
  },
  {
    stat: '↺',
    label: 'Authentic feedback',
    desc: 'See how people actually reach for your tool under real creative pressure.',
  },
  {
    stat: '◎',
    label: 'Organic distribution',
    desc: 'Every build references your product. Projects get shared, linked, talked about.',
  },
  {
    stat: '⚡',
    label: 'Hiring signal',
    desc: 'Watch smart Gen Z talent work in real time. Best recruitment filter ever.',
  },
]

export default function ForStartups() {
  const { ref, visible } = useInView()

  return (
    <section id="startups" className="border-t border-[#1a1a1a] bg-accent relative overflow-hidden">
      {/* Background grid in accent */}
      <div
        className="absolute inset-0 pointer-events-none opacity-10"
        style={{
          backgroundImage:
            'linear-gradient(to right, #080808 1px, transparent 1px), linear-gradient(to bottom, #080808 1px, transparent 1px)',
          backgroundSize: '72px 72px',
        }}
      />

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 md:py-32" ref={ref}>
        {/* Section label */}
        <div className={`anim ${visible ? 'visible' : ''} mb-12`}>
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-[#080808]/50">
            04 / For startups
          </span>
        </div>

        {/* Headline */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start mb-16">
          <div className={`anim ${visible ? 'visible' : ''}`}>
            <h2
              className="font-display font-bold uppercase leading-[0.92] tracking-[-0.03em] text-[#080808]"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 5.5rem)' }}
            >
              Want 50 people using your product in real time?
            </h2>
          </div>
          <div className={`anim anim-delay-2 ${visible ? 'visible' : ''}`}>
            <p className="text-[#080808]/70 text-base md:text-lg leading-relaxed mb-8">
              PROMPT IRL NYC gives startups a live product moment — not a pitch
              deck, not a demo. Your tool becomes the canvas. Builders do the
              rest.
            </p>
            <p className="text-[#080808]/70 text-base leading-relaxed">
              Host a session at your office. Sponsor the prompt. Get real usage,
              real feedback, and visibility with one of the most capable and
              internet-native audiences in New York.
            </p>
          </div>
        </div>

        {/* Benefits grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[#080808]/20 mb-16">
          {BENEFITS.map((b, i) => (
            <div
              key={b.label}
              className={`anim anim-delay-${i + 1} ${visible ? 'visible' : ''} bg-accent p-8 group hover:bg-[#e8ef00] transition-colors duration-200`}
            >
              <div className="font-display font-bold text-[#080808] text-3xl mb-4">
                {b.stat}
              </div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-[#080808] font-medium mb-3">
                {b.label}
              </div>
              <p className="text-[#080808]/60 text-sm leading-relaxed">{b.desc}</p>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={`anim anim-delay-5 ${visible ? 'visible' : ''} flex flex-wrap gap-4`}>
          <a
            href="mailto:host@promptirl.nyc"
            className="inline-flex items-center gap-2 bg-[#080808] text-accent font-mono text-[12px] tracking-widest uppercase px-7 py-4 font-semibold hover:bg-[#111] transition-colors duration-200"
          >
            Host a session →
          </a>
          <a
            href="mailto:host@promptirl.nyc"
            className="inline-flex items-center gap-2 border-2 border-[#080808] text-[#080808] font-mono text-[12px] tracking-widest uppercase px-7 py-4 hover:bg-[#080808] hover:text-accent transition-all duration-200"
          >
            Sponsor the prompt
          </a>
        </div>
      </div>
    </section>
  )
}
