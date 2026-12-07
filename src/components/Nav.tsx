import { useEffect, useState } from 'react'
import { useActiveSection, useScrollProgress } from '../hooks'
import { nav, site } from '../data/site'

function scrollToId(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const progress = useScrollProgress()
  const active = useActiveSection(['home', 'work', 'about', 'stack', 'contact'])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/8 bg-ink-950/80 backdrop-blur-xl'
            : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-18 sm:px-8">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              scrollToId('home')
            }}
            className="group flex items-center gap-2.5"
            aria-label={`${site.brand} — home`}
          >
            <span className="relative grid size-9 place-items-center overflow-hidden rounded-xl border border-white/10 bg-ink-850">
              <span className="absolute inset-0 bg-gradient-to-br from-mint-400/25 via-transparent to-iris-400/25 opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
              <svg viewBox="0 0 24 24" className="relative size-4.5" fill="none" aria-hidden>
                <path
                  d="M7 18V8a2 2 0 0 1 2-2h3"
                  stroke="url(#navGrad)"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <path
                  d="M15 6v7a3 3 0 0 1-3 3h-.5"
                  stroke="url(#navGrad)"
                  strokeWidth="2.1"
                  strokeLinecap="round"
                />
                <circle cx="16.5" cy="17.5" r="2" fill="url(#navGrad)" />
                <defs>
                  <linearGradient id="navGrad" x1="7" y1="6" x2="18" y2="19">
                    <stop stopColor="#7ff2dc" />
                    <stop offset="0.55" stopColor="#46c8f5" />
                    <stop offset="1" stopColor="#c4b5fd" />
                  </linearGradient>
                </defs>
              </svg>
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display text-[15px] font-semibold tracking-tight text-white">
                {site.brand}
              </span>
              <span className="mt-0.5 font-mono text-[9.5px] tracking-[0.18em] text-slate-500 uppercase">
                {site.handle}
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {nav.map((item) => {
              const id = item.href.slice(1)
              const isActive = active === id
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault()
                    scrollToId(id)
                  }}
                  className={`relative rounded-full px-3.5 py-2 text-[13.5px] font-medium transition-colors duration-300 ${
                    isActive ? 'text-white' : 'text-slate-400 hover:text-slate-100'
                  }`}
                >
                  {isActive && (
                    <span className="absolute inset-0 rounded-full bg-white/7 ring-1 ring-white/8 ring-inset" />
                  )}
                  <span className="relative">{item.label}</span>
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.cv}
              download
              className="hidden items-center gap-1.5 rounded-full border border-white/12 px-3.5 py-2 text-[12.5px] font-medium text-slate-300 transition-colors duration-300 hover:border-mint-400/40 hover:text-white lg:inline-flex"
            >
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
                <path d="M12 4v10M8 11l4 4 4-4M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              CV
            </a>
            <a
              href={`mailto:${site.email}`}
              className="group relative hidden overflow-hidden rounded-full bg-white px-4.5 py-2 text-[13px] font-semibold text-ink-950 transition-transform duration-300 hover:-translate-y-px sm:inline-flex"
            >
              <span className="relative z-10">Let's talk</span>
              <span className="absolute inset-0 z-0 bg-gradient-to-r from-mint-300 via-aqua-400 to-iris-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </a>

            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid size-9.5 place-items-center rounded-full border border-white/10 text-slate-300 transition-colors hover:border-white/20 hover:text-white md:hidden"
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
            >
              <svg viewBox="0 0 24 24" className="size-4.5" fill="none" stroke="currentColor" strokeWidth="1.7">
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
                ) : (
                  <>
                    <path d="M4 8h16" strokeLinecap="round" />
                    <path d="M4 16h10" strokeLinecap="round" />
                  </>
                )}
              </svg>
            </button>
          </div>
        </div>

        <div
          className="h-px origin-left bg-gradient-to-r from-mint-400 via-aqua-400 to-iris-400 transition-opacity"
          style={{ transform: `scaleX(${progress})`, opacity: progress > 0.005 ? 0.85 : 0 }}
          aria-hidden
        />
      </header>

      {/* Mobile sheet */}
      <div
        className={`fixed inset-0 z-40 md:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
        aria-hidden={!open}
      >
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-ink-950/85 backdrop-blur-md transition-opacity duration-300 ${
            open ? 'opacity-100' : 'opacity-0'
          }`}
        />
        <nav
          className={`absolute inset-x-4 top-20 rounded-3xl border border-white/10 bg-ink-900/95 p-3 shadow-2xl shadow-black/60 transition-all duration-300 ${
            open ? 'translate-y-0 opacity-100' : '-translate-y-3 opacity-0'
          }`}
          aria-label="Mobile"
        >
          {nav.map((item, i) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => {
                e.preventDefault()
                setOpen(false)
                setTimeout(() => scrollToId(item.href.slice(1)), 160)
              }}
              className="flex items-center justify-between rounded-2xl px-4 py-3.5 text-[15px] font-medium text-slate-200 transition-colors hover:bg-white/5 hover:text-white"
            >
              {item.label}
              <span className="font-mono text-[10px] text-slate-600">0{i + 1}</span>
            </a>
          ))}
          <a
            href={`mailto:${site.email}`}
            className="mt-1 flex items-center justify-center rounded-2xl bg-gradient-to-r from-mint-300 via-aqua-400 to-iris-300 px-4 py-3.5 text-[15px] font-semibold text-ink-950"
          >
            Start a project
          </a>
        </nav>
      </div>
    </>
  )
}
