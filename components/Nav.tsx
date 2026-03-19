'use client'

import { useState, useEffect } from 'react'
import { useTheme } from '@/contexts/ThemeContext'

function SunIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <circle cx="12" cy="12" r="5" />
      <line x1="12" y1="1" x2="12" y2="3" />
      <line x1="12" y1="21" x2="12" y2="23" />
      <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
      <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
      <line x1="1" y1="12" x2="3" y2="12" />
      <line x1="21" y1="12" x2="23" y2="12" />
      <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
      <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
    </svg>
  )
}

function MoonIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
      <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
    </svg>
  )
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const { theme, toggle } = useTheme()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-t-bg border-b border-t-bd' : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between">
        {/* Logo */}
        <a
          href="/"
          className="font-mono text-xs tracking-[0.2em] uppercase text-t-tx hover:text-accent transition-colors duration-200"
        >
          PROMPT IRL NYC
        </a>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#what" className="font-mono text-[11px] tracking-widest uppercase text-t-tx3 hover:text-t-tx transition-colors">
            About
          </a>
          <a href="#how" className="font-mono text-[11px] tracking-widest uppercase text-t-tx3 hover:text-t-tx transition-colors">
            Format
          </a>
          <a href="#startups" className="font-mono text-[11px] tracking-widest uppercase text-t-tx3 hover:text-t-tx transition-colors">
            Host
          </a>

          {/* Theme toggle */}
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="flex items-center gap-1.5 font-mono text-[11px] tracking-widest uppercase text-t-tx3 hover:text-t-tx border border-t-bd hover:border-t-bd2 px-3 py-2 transition-all duration-200"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
            <span className="hidden lg:inline">{theme === 'dark' ? 'Light' : 'Dark'}</span>
          </button>

          <a
            href="#apply"
            className="font-mono text-[11px] tracking-widest uppercase bg-accent text-[#080808] px-4 py-2 font-medium hover:bg-t-tx transition-colors"
          >
            Apply →
          </a>
        </div>

        {/* Mobile */}
        <div className="md:hidden flex items-center gap-3">
          <button
            onClick={toggle}
            aria-label="Toggle theme"
            className="text-t-tx3 border border-t-bd p-2 transition-colors hover:border-t-bd2"
          >
            {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
          </button>
          <a
            href="#apply"
            className="font-mono text-[11px] tracking-widest uppercase bg-accent text-[#080808] px-3 py-2 font-medium"
          >
            Apply
          </a>
        </div>
      </div>
    </nav>
  )
}
