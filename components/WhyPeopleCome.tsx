'use client'

import { useInView } from '@/hooks/useInView'

const REASONS = [
  {
    icon: '⌗',
    title: 'Build something real',
    desc: 'Not a workshop. Not a demo day. You actually make something in 60 minutes and ship it.',
  },
  {
    icon: '↗',
    title: 'Meet ambitious people',
    desc: "Everyone in the room builds things. It's a self-selecting crowd — curious, fast, interesting.",
  },
  {
    icon: '◈',
    title: 'Learn new tools fast',
    desc: 'Every session features a different startup tool. Best way to explore something new? Under pressure.',
  },
  {
    icon: '✦',
    title: 'Get your work seen',
    desc: 'The best builds get demoed, linked, and shared. Your output lives beyond the room.',
  },
]

export default function WhyPeopleCome() {
  const { ref, visible } = useInView()

  return (
    <section className="border-t border-t-bd bg-t-bg">
      <div className="max-w-7xl mx-auto px-6 py-24 md:py-32" ref={ref}>
        {/* Header */}
        <div className={`anim ${visible ? 'visible' : ''} mb-16`}>
          <span className="font-mono text-[10px] tracking-[0.25em] uppercase text-t-tx4 block mb-4">
            03 / For builders
          </span>
          <h2
            className="font-display font-bold uppercase leading-[0.95] tracking-[-0.025em] text-t-tx"
            style={{ fontSize: 'clamp(2rem, 4.5vw, 4.5rem)' }}
          >
            Why people
            <br />
            <span className="text-accent">show up</span>
          </h2>
        </div>

        {/* Cards grid — gap-px trick with themed bg */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-t-bd">
          {REASONS.map((reason, i) => (
            <div
              key={reason.title}
              className={`anim anim-delay-${i + 1} ${visible ? 'visible' : ''} bg-t-bg p-8 md:p-10 group hover:bg-t-hov transition-colors duration-200 relative overflow-hidden`}
            >
              {/* Icon */}
              <div className="font-mono text-2xl text-t-bd2 mb-8 group-hover:text-accent transition-colors duration-300">
                {reason.icon}
              </div>

              {/* Title */}
              <h3 className="font-display font-semibold text-t-tx text-lg md:text-xl tracking-tight mb-4 group-hover:text-accent transition-colors duration-200">
                {reason.title}
              </h3>

              {/* Desc */}
              <p className="text-t-tx3 text-sm leading-relaxed">{reason.desc}</p>

              {/* Accent bottom border on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </div>
          ))}
        </div>

        {/* Note */}
        <div className={`anim anim-delay-5 ${visible ? 'visible' : ''} mt-12`}>
          <p className="font-mono text-xs text-t-tx4 uppercase tracking-wider">
            Sessions are selective. Apply below to join the list.
          </p>
        </div>
      </div>
    </section>
  )
}
