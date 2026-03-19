'use client'

import { useInView } from '@/hooks/useInView'

const PLACEHOLDER_CARDS = [
  { type: 'FEATURED SHIP',   label: 'Portfolio OS',  prompt: '#001' },
  { type: 'FEATURED SHIP',   label: 'Market Brief',  prompt: '#002' },
  { type: 'BUILD',           label: 'Coming soon',   prompt: '#003' },
  { type: 'BUILD',           label: 'Coming soon',   prompt: '#003' },
  { type: 'PROMPT ARCHIVE',  label: 'Gallery',       prompt: 'ALL'  },
  { type: 'BUILD',           label: 'Coming soon',   prompt: '#004' },
]

// Patterns using semi-transparent gray — visible on both dark and light bg
const PATTERNS = [
  'radial-gradient(circle, rgba(128,128,128,0.12) 1px, transparent 1px)',
  'linear-gradient(45deg, rgba(128,128,128,0.07) 25%, transparent 25%, transparent 75%, rgba(128,128,128,0.07) 75%), linear-gradient(45deg, rgba(128,128,128,0.07) 25%, transparent 25%, transparent 75%, rgba(128,128,128,0.07) 75%)',
  'repeating-linear-gradient(0deg, transparent, transparent 14px, rgba(128,128,128,0.07) 14px, rgba(128,128,128,0.07) 15px)',
  'repeating-linear-gradient(90deg, transparent, transparent 14px, rgba(128,128,128,0.07) 14px, rgba(128,128,128,0.07) 15px)',
  'radial-gradient(ellipse at 50% 50%, rgba(128,128,128,0.1) 0%, transparent 70%)',
  'linear-gradient(135deg, rgba(128,128,128,0.06) 25%, transparent 25%, transparent 50%, rgba(128,128,128,0.06) 50%, rgba(128,128,128,0.06) 75%, transparent 75%)',
]

const PATTERN_SIZES = ['20px 20px', '8px 8px', '15px 15px', '15px 15px', '100% 100%', '16px 16px']

export default function Gallery() {
  const { ref, visible } = useInView()

  return (
    <section className="border-t border-t-bd bg-t-bg">
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32" ref={ref}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className={`anim ${visible ? 'visible' : ''}`}>
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-t-tx4 block mb-4">
              06 / The floor
            </span>
            <h2
              className="font-display font-bold uppercase leading-[0.95] tracking-[-0.025em] text-t-tx"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4.5rem)' }}
            >
              Builds from
              <br />
              <span className="text-accent">the room</span>
            </h2>
          </div>
          <div className={`anim anim-delay-1 ${visible ? 'visible' : ''}`}>
            <p className="font-mono text-xs text-t-tx4 uppercase tracking-wider max-w-xs leading-relaxed">
              Real output from real sessions. This fills up fast.
            </p>
          </div>
        </div>

        {/* Grid — bg-t-bd creates the 1px gap lines */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-px bg-t-bd">
          {PLACEHOLDER_CARDS.map((card, i) => (
            <div
              key={i}
              className={`anim anim-delay-${(i % 4) + 1} ${visible ? 'visible' : ''} group relative aspect-[4/3] bg-t-surf overflow-hidden`}
            >
              {/* Pattern background */}
              <div
                className="absolute inset-0 opacity-70"
                style={{
                  backgroundImage: PATTERNS[i],
                  backgroundSize: PATTERN_SIZES[i],
                }}
              />

              {/* Hover overlay */}
              <div className="absolute inset-0 bg-t-bg opacity-0 group-hover:opacity-30 transition-opacity duration-300" />

              {/* Content */}
              <div className="absolute inset-0 p-5 md:p-6 flex flex-col justify-between">
                <div className="flex items-start justify-between">
                  <span className="font-mono text-[9px] md:text-[10px] tracking-widest uppercase text-t-tx4 border border-t-bd bg-t-surf/80 px-2 py-1 backdrop-blur-sm">
                    {card.type}
                  </span>
                  <span className="font-mono text-[9px] md:text-[10px] tracking-widest text-t-tx4">
                    PROMPT {card.prompt}
                  </span>
                </div>

                <div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-t-tx3 mb-1">
                    {card.label === 'Coming soon' ? '—' : card.label}
                  </div>
                  {card.label === 'Coming soon' ? (
                    <div className="flex items-center gap-2">
                      <div className="w-1 h-1 rounded-full bg-t-tx4 animate-pulse" />
                      <span className="font-mono text-[10px] tracking-widest uppercase text-t-tx4">
                        Build coming soon
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <span className="font-mono text-[10px] tracking-widest uppercase text-accent">
                        View build →
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Footer note */}
        <div className={`anim anim-delay-5 ${visible ? 'visible' : ''} mt-8 flex items-center gap-3`}>
          <div className="flex-1 h-px bg-t-bd" />
          <span className="font-mono text-[10px] tracking-widest uppercase text-t-tx4 whitespace-nowrap">
            Gallery updates after each session
          </span>
          <div className="flex-1 h-px bg-t-bd" />
        </div>
      </div>
    </section>
  )
}
