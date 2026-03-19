'use client'

import { useInView } from '@/hooks/useInView'

const PROMPTS = [
  {
    id: '001',
    date: 'FEB 2025',
    tool: 'v0 by Vercel',
    toolTag: 'UI GENERATION',
    prompt:
      'Use v0 to design a portfolio for an internet-native founder. One page. No fluff. Should feel like a personal OS.',
    status: 'COMPLETED',
    builds: '47 builds',
  },
  {
    id: '002',
    date: 'MAR 2025',
    tool: 'Quadrillion',
    toolTag: 'MARKET INTELLIGENCE',
    prompt:
      'Use Quadrillion to generate a sharp market insight deck on an emerging trend in the creator economy.',
    status: 'COMPLETED',
    builds: '43 builds',
  },
]

export default function PromptArchive() {
  const { ref, visible } = useInView()

  return (
    <section className="border-t border-t-bd bg-t-alt">
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32" ref={ref}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16">
          <div className={`anim ${visible ? 'visible' : ''}`}>
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-t-tx4 block mb-4">
              05 / The archive
            </span>
            <h2
              className="font-display font-bold uppercase leading-[0.95] tracking-[-0.025em] text-t-tx"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4.5rem)' }}
            >
              Past
              <br />
              <span className="text-accent">prompts</span>
            </h2>
          </div>
          <div className={`anim anim-delay-1 ${visible ? 'visible' : ''}`}>
            <p className="font-mono text-xs text-t-tx4 max-w-xs leading-relaxed uppercase tracking-wider">
              Every session, a new prompt. Every prompt, a new tool.
            </p>
          </div>
        </div>

        {/* Prompt cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-10">
          {PROMPTS.map((p, i) => (
            <div
              key={p.id}
              className={`anim anim-delay-${i + 1} ${visible ? 'visible' : ''} group border border-t-bd bg-t-surf p-8 hover:border-accent/30 transition-all duration-300 relative overflow-hidden`}
            >
              {/* Top bar */}
              <div className="flex items-center justify-between mb-8 pb-6 border-b border-t-bd">
                <div className="flex items-center gap-4">
                  <span className="font-mono text-accent text-sm font-medium tracking-widest">
                    PROMPT #{p.id}
                  </span>
                  <span className="font-mono text-[10px] text-t-tx4 tracking-widest">{p.date}</span>
                </div>
                <span className="font-mono text-[10px] tracking-widest uppercase text-t-tx4 border border-t-bd px-2 py-1">
                  {p.status}
                </span>
              </div>

              {/* Prompt text */}
              <div className="mb-8">
                <p className="text-t-tx text-base md:text-lg leading-relaxed font-sans">
                  "{p.prompt}"
                </p>
              </div>

              {/* Bottom metadata */}
              <div className="flex items-end justify-between">
                <div>
                  <div className="font-mono text-[10px] tracking-widest uppercase text-t-tx4 mb-1">
                    Featured tool
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-sm text-t-tx2">{p.tool}</span>
                    <span className="font-mono text-[10px] uppercase tracking-wider text-t-tx3 border border-t-bd px-2 py-0.5">
                      {p.toolTag}
                    </span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-mono text-[10px] tracking-widest uppercase text-t-tx4 mb-1">
                    Submissions
                  </div>
                  <span className="font-mono text-sm text-t-tx2">{p.builds}</span>
                </div>
              </div>

              {/* Hover glow */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-br from-accent/3 to-transparent" />
            </div>
          ))}
        </div>

        {/* Upcoming teaser */}
        <div className={`anim anim-delay-3 ${visible ? 'visible' : ''} border border-dashed border-t-bd2 p-8 flex flex-col md:flex-row items-center justify-between gap-6`}>
          <div>
            <div className="font-mono text-[10px] tracking-widest uppercase text-accent mb-2">NEXT UP</div>
            <p className="font-display font-semibold text-t-tx text-xl">Prompt #003 — Coming soon</p>
            <p className="text-t-tx3 text-sm mt-1">Apply to be in the room.</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
            <span className="font-mono text-xs text-accent tracking-widest uppercase">Applications open</span>
          </div>
        </div>
      </div>
    </section>
  )
}
