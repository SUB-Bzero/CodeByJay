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
              href={`https://wa.me/${site.whatsapp}`}
              target="_blank"
              rel="noreferrer noopener"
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
            href={`https://wa.me/${site.whatsapp}`}
            target="_blank"
            rel="noreferrer noopener"
            className="mt-1 flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-mint-300 via-aqua-400 to-iris-300 px-4 py-3.5 text-[15px] font-semibold text-ink-950"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
              <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
            </svg>
            Start a project
          </a>
        </nav>
      </div>
    </>
  )
}
