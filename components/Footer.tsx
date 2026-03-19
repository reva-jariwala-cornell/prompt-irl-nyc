export default function Footer() {
  return (
    <footer className="border-t border-t-bd bg-t-bg">
      <div className="max-w-7xl mx-auto px-6 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <div className="font-mono text-[11px] tracking-[0.2em] uppercase text-t-tx mb-1">
            PROMPT IRL NYC
          </div>
          <div className="font-mono text-[10px] tracking-widest uppercase text-t-tx4">
            The internet, but live.
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          {[
            { label: 'Apply',   href: '#apply'    },
            { label: 'Host',    href: '#startups' },
            { label: 'Contact', href: 'mailto:host@promptirl.nyc' },
            { label: '@promptirl', href: '#'      },
          ].map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="font-mono text-[10px] tracking-widest uppercase text-t-tx3 hover:text-t-tx transition-colors"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="font-mono text-[10px] tracking-widest uppercase text-t-tx5">
          © 2025 PROMPT IRL NYC
        </div>
      </div>
    </footer>
  )
}
