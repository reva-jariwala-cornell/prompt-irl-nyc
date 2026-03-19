'use client'

import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const dotRef  = useRef<HTMLDivElement>(null)
  const boltRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only enable on devices with a fine pointer (mouse)
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

    const dot  = dotRef.current
    const bolt = boltRef.current
    if (!dot || !bolt) return

    let raf: number
    let mx = -200, my = -200

    const move = (e: MouseEvent) => {
      mx = e.clientX
      my = e.clientY
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        // Bolt: tip at cursor position
        bolt.style.transform = `translate(${mx - 10}px, ${my - 3}px)`
        bolt.style.opacity   = '1'
        // Dot: tiny accent dot centered on cursor
        dot.style.transform  = `translate(${mx - 3}px, ${my - 3}px)`
        dot.style.opacity    = '1'
      })
    }

    const down = () => {
      bolt.style.transform = bolt.style.transform.replace(/scale\([^)]*\)/, '') + ' scale(0.75)'
    }
    const up = () => {
      bolt.style.transform = bolt.style.transform.replace(/ scale\([^)]*\)/, '')
    }
    const hide = () => { bolt.style.opacity = '0'; dot.style.opacity = '0' }
    const show = () => { bolt.style.opacity = '1'; dot.style.opacity = '1' }

    window.addEventListener('mousemove', move, { passive: true })
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup',   up)
    document.addEventListener('mouseleave', hide)
    document.addEventListener('mouseenter', show)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup',   up)
      document.removeEventListener('mouseleave', hide)
      document.removeEventListener('mouseenter', show)
    }
  }, [])

  return (
    <>
      {/* Lightning bolt */}
      <div
        ref={boltRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          pointerEvents: 'none',
          zIndex: 99999,
          opacity: 0,
          willChange: 'transform',
        }}
      >
        <svg
          width="28"
          height="34"
          viewBox="0 0 18 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Glow layer */}
          <path
            d="M13 1L3 14H9L8 23L17 10H11L13 1Z"
            fill="#f5ff00"
            opacity="0.25"
            style={{ filter: 'blur(4px)' }}
          />
          {/* Bolt fill */}
          <path
            d="M13 1L3 14H9L8 23L17 10H11L13 1Z"
            fill="#f5ff00"
            stroke="#1a1a0a"
            strokeWidth="0.6"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      {/* Small trailing dot */}
      <div
        ref={dotRef}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: 6,
          height: 6,
          borderRadius: '50%',
          background: '#f5ff00',
          pointerEvents: 'none',
          zIndex: 99998,
          opacity: 0,
          willChange: 'transform',
          boxShadow: '0 0 8px 2px rgba(245,255,0,0.5)',
          mixBlendMode: 'screen',
        }}
      />
    </>
  )
}
