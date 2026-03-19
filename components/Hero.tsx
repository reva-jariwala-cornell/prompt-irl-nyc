'use client'

import { useEffect, useState } from 'react'

const TICKER_TEXT = 'NYC · MONTHLY · INVITE-FORWARD · 60 MINUTES TO BUILD · INDIVIDUAL BUILDS · STARTUP TOOLS · '

export default function Hero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex flex-col overflow-hidden bg-t-bg noise">
      {/* Grid background */}
      <div className="absolute inset-0 grid-bg pointer-events-none" />

      {/* Top ticker strip */}
      <div className="relative z-10 mt-[72px] border-b border-t-bd bg-t-bg py-2 overflow-hidden">
        <div className="ticker-wrap">
          <div className="ticker-inner">
            {Array(6).fill(TICKER_TEXT).map((text, i) => (
              <span key={i} className="font-mono text-[10px] tracking-[0.25em] uppercase text-t-tx4 pr-0">
                {text}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto w-full px-6 py-16 md:py-24">
        {/* Label */}
        <div className={`mb-10 transition-all duration-700 delay-100 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] uppercase text-accent border border-accent/30 px-3 py-1.5">
            <span className="inline-block w-1.5 h-1.5 bg-accent rounded-full animate-pulse-slow" />
            NYC · Monthly · Invite-forward
          </span>
        </div>

        {/* Headline */}
        <div className={`mb-8 transition-all duration-700 delay-200 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}>
          <h1
            className="font-display font-bold uppercase leading-[0.9] tracking-[-0.03em]"
            style={{ fontSize: 'clamp(3.2rem, 10vw, 9.5rem)' }}
          >
            <div className="text-t-tx">50 Builders.</div>
            <div className="text-t-tx">60 Minutes.</div>
            <div className="text-accent">1 Live Prompt.</div>
          </h1>
        </div>

        {/* Subhead */}
        <p className={`text-t-tx2 text-base md:text-lg max-w-lg leading-relaxed mb-10 transition-all duration-700 delay-300 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          A monthly build night for ambitious builders, creatives, and
          startup-curious people in New York. A live prompt drops. Everyone
          builds individually. The best ships get seen.
        </p>

        {/* CTAs */}
        <div className={`flex flex-wrap gap-3 mb-20 transition-all duration-700 delay-[400ms] ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <a
            href="#apply"
            className="group inline-flex items-center gap-2 bg-accent text-[#080808] font-mono text-[12px] tracking-widest uppercase px-7 py-4 font-semibold hover:bg-t-tx transition-all duration-200"
          >
            Apply to Join
            <span className="group-hover:translate-x-1 transition-transform duration-200">→</span>
          </a>
          <a
            href="#startups"
            className="inline-flex items-center gap-2 border border-t-bd2 text-t-tx2 font-mono text-[12px] tracking-widest uppercase px-7 py-4 hover:border-t-tx hover:text-t-tx transition-all duration-200"
          >
            Host a Session
          </a>
        </div>

        {/* Stats row */}
        <div className={`border-t border-t-bd pt-8 flex flex-wrap gap-8 md:gap-16 transition-all duration-700 delay-500 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          {[
            { label: 'Format',       value: 'Individual builds' },
            { label: 'Location',     value: 'Startup offices, NYC' },
            { label: 'Capacity',     value: '40–50 per session' },
            { label: 'Build window', value: '60 minutes' },
          ].map((stat) => (
            <div key={stat.label}>
              <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-t-tx5 mb-1">{stat.label}</div>
              <div className="font-mono text-sm text-t-tx2">{stat.value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll hint */}
      <div className="relative z-10 pb-10 flex flex-col items-center gap-3">
        <div className="w-px h-10 bg-gradient-to-b from-t-tx3 to-transparent" />
        <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-t-tx4">scroll</span>
      </div>

      {/* Corner decorations */}
      <div className="absolute bottom-0 right-0 w-32 h-32 border-t border-l border-t-bd pointer-events-none" />
      <div className="absolute top-[72px] right-0 w-16 h-16 border-b border-l border-t-bd pointer-events-none" />
    </section>
  )
}
