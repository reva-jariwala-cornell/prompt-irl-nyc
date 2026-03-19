'use client'

import { useInView } from '@/hooks/useInView'

const STEPS = [
  {
    num: '01',
    title: 'Show up',
    desc: 'Arrive at a curated startup office in NYC. Bring your laptop. Meet the room.',
  },
  {
    num: '02',
    title: 'Prompt drops live',
    desc: 'At the start of the session, a single prompt is revealed. No previews. No prep.',
  },
  {
    num: '03',
    title: 'Build for 60 min',
    desc: "Use the featured startup's tool to respond to the prompt. Solo. No teams.",
  },
  {
    num: '04',
    title: 'Ship your link',
    desc: "When time's up, drop your project link in the shared thread. Done.",
  },
  {
    num: '05',
    title: 'Top builds get featured',
    desc: 'Selected projects get demoed or shared after the session. Your work gets seen.',
  },
]

export default function HowItWorks() {
  const { ref, visible } = useInView()

  return (
    <section id="how" className="border-t border-t-bd bg-t-alt">
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32" ref={ref}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-16 md:mb-20">
          <div className={`anim ${visible ? 'visible' : ''}`}>
            <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-t-tx4 block mb-4">
              02 / The format
            </span>
            <h2
              className="font-display font-bold uppercase leading-[0.95] tracking-[-0.025em] text-t-tx"
              style={{ fontSize: 'clamp(2rem, 4.5vw, 4.5rem)' }}
            >
              How it
              <br />
              <span className="text-accent">works</span>
            </h2>
          </div>
          <div className={`anim anim-delay-1 ${visible ? 'visible' : ''}`}>
            <p className="font-mono text-xs text-t-tx4 uppercase tracking-wider max-w-xs leading-relaxed">
              Five steps. One hour. One thing to show at the end.
            </p>
          </div>
        </div>

        {/* Steps */}
        <div className="space-y-0">
          {STEPS.map((step, i) => (
            <div
              key={step.num}
              className={`anim anim-delay-${i + 1} ${visible ? 'visible' : ''} group border-t border-t-bd py-8 md:py-10 flex flex-col md:flex-row md:items-center gap-4 md:gap-0 hover:bg-t-hov transition-colors duration-200 px-0 md:px-2 -mx-2`}
            >
              {/* Number */}
              <div className="md:w-28 flex-shrink-0">
                <span className="font-mono font-medium text-accent text-sm tracking-widest">
                  {step.num}
                </span>
              </div>

              {/* Title */}
              <div className="md:w-64 flex-shrink-0">
                <h3 className="font-display font-semibold text-t-tx text-xl md:text-2xl tracking-tight group-hover:text-accent transition-colors duration-200">
                  {step.title}
                </h3>
              </div>

              {/* Divider */}
              <div className="hidden md:block flex-1 mx-10 h-px bg-t-bd" />

              {/* Description */}
              <div className="md:w-72 flex-shrink-0">
                <p className="text-t-tx3 text-sm leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
          <div className="border-t border-t-bd" />
        </div>
      </div>
    </section>
  )
}
