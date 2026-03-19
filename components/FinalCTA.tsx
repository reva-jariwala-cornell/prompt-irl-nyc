'use client'

import { useInView } from '@/hooks/useInView'

export default function FinalCTA() {
  const { ref, visible } = useInView()

  return (
    <section
      id="apply"
      className="border-t border-t-bd bg-t-alt relative overflow-hidden"
    >
      {/* Grid bg */}
      <div className="absolute inset-0 grid-bg pointer-events-none opacity-50" />

      {/* Large watermark text — uses t-bd so it's always subtle */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span
          className="font-display font-bold uppercase text-t-bd select-none whitespace-nowrap"
          style={{ fontSize: 'clamp(8rem, 25vw, 24rem)', letterSpacing: '-0.04em', lineHeight: 1 }}
        >
          BUILD
        </span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-32 md:py-48" ref={ref}>
        <div className="max-w-3xl">
          {/* Label */}
          <div className={`anim ${visible ? 'visible' : ''} mb-8`}>
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-t-tx4">
              07 / Come build
            </span>
          </div>

          {/* Headline */}
          <h2
            className={`anim anim-delay-1 ${visible ? 'visible' : ''} font-display font-bold uppercase leading-[0.92] tracking-[-0.03em] text-t-tx mb-8`}
            style={{ fontSize: 'clamp(3rem, 8vw, 7.5rem)' }}
          >
            Come build
            <br />
            <span className="text-accent">with us.</span>
          </h2>

          {/* Subhead */}
          <p className={`anim anim-delay-2 ${visible ? 'visible' : ''} text-t-tx3 text-base md:text-xl leading-relaxed mb-4 max-w-lg`}>
            Apply for the next drop. Show up. Build something in 60 minutes.
            See what happens when the internet goes IRL.
          </p>
          <p className={`anim anim-delay-3 ${visible ? 'visible' : ''} font-mono text-sm text-t-tx4 mb-12 uppercase tracking-widest`}>
            Bring your laptop. We'll bring the prompt.
          </p>

          {/* Buttons */}
          <div className={`anim anim-delay-4 ${visible ? 'visible' : ''} flex flex-wrap gap-4`}>
            <a
              href="https://airtable.com"
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 bg-accent text-[#080808] font-mono text-[12px] tracking-widest uppercase px-8 py-5 font-semibold hover:bg-t-tx transition-all duration-200"
            >
              Apply to join
              <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
            </a>
            <a
              href="mailto:host@promptirl.nyc"
              className="inline-flex items-center gap-3 border border-t-bd2 text-t-tx3 font-mono text-[12px] tracking-widest uppercase px-8 py-5 hover:border-t-tx hover:text-t-tx transition-all duration-200"
            >
              Host a session
            </a>
          </div>

          {/* Social hint */}
          <div className={`anim anim-delay-5 ${visible ? 'visible' : ''} mt-16 flex items-center gap-4`}>
            <span className="font-mono text-[10px] tracking-widest uppercase text-t-tx4">Follow the drop</span>
            <span className="font-mono text-[10px] tracking-widest uppercase text-accent">@promptirl</span>
            <span className="font-mono text-[10px] text-t-tx5">·</span>
            <span className="font-mono text-[10px] tracking-widest uppercase text-t-tx4">NYC · Monthly</span>
          </div>
        </div>
      </div>
    </section>
  )
}
