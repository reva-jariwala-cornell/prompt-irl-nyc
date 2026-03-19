'use client'

import { useInView } from '@/hooks/useInView'

export default function WhatItIs() {
  const { ref, visible } = useInView()

  return (
    <section id="what" className="border-t border-t-bd bg-t-bg">
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32" ref={ref}>
        {/* Section label */}
        <div className={`anim ${visible ? 'visible' : ''} mb-16`}>
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-t-tx4">
            01 / What it is
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          {/* Left: big pull quote */}
          <div className={`anim ${visible ? 'visible' : ''}`}>
            <h2
              className="font-display font-bold uppercase leading-[0.95] tracking-[-0.025em] text-t-tx"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 5rem)' }}
            >
              Not a hackathon.
              <br />
              Not a meetup.
              <br />
              <span className="text-accent">Something better.</span>
            </h2>

            <div className="mt-10 pt-10 border-t border-t-bd">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-8 h-px bg-accent mt-3" />
                <p className="font-mono text-xs text-t-tx3 leading-relaxed uppercase tracking-wider">
                  "The internet has all the energy — we're just moving it offline
                  for 60 minutes."
                </p>
              </div>
            </div>
          </div>

          {/* Right: explanation */}
          <div className={`anim anim-delay-2 ${visible ? 'visible' : ''} space-y-6`}>
            <p className="text-t-tx2 text-base md:text-lg leading-relaxed">
              PROMPT IRL NYC brings together{' '}
              <span className="text-t-tx">high-agency builders, creatives, and operators</span>{' '}
              in New York. No teams. No prep. Just you and your laptop.
            </p>
            <p className="text-t-tx2 text-base md:text-lg leading-relaxed">
              A live prompt drops. Everyone builds for{' '}
              <span className="text-t-tx">60 minutes</span> using a featured
              startup's product. Then the best projects get shared — demoed, linked, seen.
            </p>
            <p className="text-t-tx2 text-base md:text-lg leading-relaxed">
              Around{' '}
              <span className="text-t-tx">40–50 people per session</span>,
              in a cool startup office. Selective, not exclusive. The room is
              full of people who actually build things.
            </p>

            {/* Tags */}
            <div className="pt-4 flex flex-wrap gap-2">
              {['Individual builds', 'Monthly cadence', 'Featured tool each session', 'Demo at the end'].map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[10px] tracking-wider uppercase border border-t-bd text-t-tx3 px-3 py-1.5 transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
