import { usePointer } from '../hooks'
import { site } from '../data/site'

const codeLines: { indent: number; content: React.ReactNode }[] = [
  {
    indent: 0,
    content: (
      <>
        <span className="text-iris-300">const</span>{' '}
        <span className="text-white">jay</span>{' '}
        <span className="text-slate-500">=</span> <span className="text-slate-400">{'{'}</span>
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <span className="text-mint-300">role</span>
        <span className="text-slate-500">:</span>{' '}
        <span className="text-amber-200/90">'full-stack developer'</span>
        <span className="text-slate-500">,</span>
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <span className="text-mint-300">stack</span>
        <span className="text-slate-500">:</span> <span className="text-slate-400">[</span>
        <span className="text-amber-200/90">'react'</span>
        <span className="text-slate-500">,</span>{' '}
        <span className="text-amber-200/90">'ts'</span>
        <span className="text-slate-500">,</span>{' '}
        <span className="text-amber-200/90">'aws'</span>
        <span className="text-slate-400">]</span>
        <span className="text-slate-500">,</span>
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <span className="text-mint-300">ships</span>
        <span className="text-slate-500">:</span>{' '}
        <span className="text-white">true</span>
        <span className="text-slate-500">,</span>
      </>
    ),
  },
  {
    indent: 1,
    content: (
      <>
        <span className="text-mint-300">location</span>
        <span className="text-slate-500">:</span>{' '}
        <span className="text-amber-200/90">'Pretoria, ZA'</span>
        <span className="text-slate-500">,</span>
      </>
    ),
  },
  {
    indent: 0,
    content: <span className="text-slate-400">{'}'}</span>,
  },
]

export default function Hero() {
  const { x, y } = usePointer()

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      {/* atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="grid-lines absolute inset-0 opacity-70 [mask-image:radial-gradient(ellipse_75%_60%_at_50%_0%,#000_20%,transparent_75%)]" />
        <div
          className="absolute -top-40 left-1/2 size-[52rem] -translate-x-1/2 animate-drift rounded-full blur-[110px]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(78,227,200,0.20), rgba(34,168,224,0.10) 45%, transparent 68%)',
          }}
        />
        <div
          className="absolute top-32 -right-40 size-[34rem] animate-drift rounded-full blur-[100px] [animation-delay:-9s]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(167,139,250,0.20), transparent 68%)',
          }}
        />
        <div className="noise absolute inset-0 opacity-[0.035] mix-blend-overlay" />
      </div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-10">
        {/* ---------------------------- copy ---------------------------- */}
        <div className="animate-rise">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/4 py-1.5 pr-4 pl-1.5 backdrop-blur-sm">
            <span className="relative grid size-5.5 place-items-center">
              <span className="absolute size-5.5 animate-pulse-soft rounded-full bg-mint-400/20" />
              <span className="size-1.5 rounded-full bg-mint-400 shadow-[0_0_10px_2px_rgba(78,227,200,0.7)]" />
            </span>
            <span className="text-[11.5px] font-medium tracking-wide text-slate-300">
              {site.availability}
            </span>
          </div>

          <h1 className="mt-7 font-display text-[clamp(2.6rem,6.4vw,4.35rem)] leading-[0.98] font-semibold tracking-[-0.035em] text-white">
            I build products
            <br />
            that go{' '}
            <span className="relative inline-block">
              <span className="text-gradient animate-shimmer bg-[length:200%_auto]">live.</span>
              <svg
                viewBox="0 0 220 14"
                className="absolute -bottom-1.5 left-0 w-full text-aqua-400/50"
                fill="none"
                aria-hidden
              >
                <path
                  d="M2 9c38-5 78-6 118-4 32 1.6 64 3.6 98 6"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h1>

          <p className="mt-7 max-w-lg text-[16.5px] leading-relaxed text-slate-400">
            {site.tagline}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-white px-6 py-3 text-[14px] font-semibold text-ink-950 transition-transform duration-300 hover:-translate-y-0.5"
            >
              <span className="relative z-10">View selected work</span>
              <svg
                viewBox="0 0 24 24"
                className="relative z-10 size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden
              >
                <path d="M5 12h13M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="absolute inset-0 bg-gradient-to-r from-mint-300 via-aqua-400 to-iris-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </a>

            <a
              href={site.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/3 px-5 py-3 text-[14px] font-medium text-slate-200 backdrop-blur-sm transition-colors duration-300 hover:border-white/25 hover:bg-white/6 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
                <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.48v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.48A9.76 9.76 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
              </svg>
              @{site.githubHandle}
            </a>

            <a
              href={site.cv}
              download
              className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/3 px-5 py-3 text-[14px] font-medium text-slate-200 backdrop-blur-sm transition-colors duration-300 hover:border-mint-400/40 hover:text-white"
            >
              <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
                <path d="M12 4v10M8 11l4 4 4-4M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Download CV
            </a>
          </div>

          <dl className="mt-12 grid max-w-md grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/6">
            {[
              ['6', 'client platforms'],
              ['4', 'stage CI/CD'],
              ['100%', 'typed'],
            ].map(([value, label]) => (
              <div key={label} className="bg-ink-950/90 px-4 py-4">
                <dt className="font-display text-xl font-semibold tracking-tight text-white">
                  {value}
                </dt>
                <dd className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-slate-500 uppercase">
                  {label}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* --------------------------- code panel --------------------------- */}
        <div
          className="animate-rise relative [animation-delay:160ms]"
          style={{ perspective: '1400px' }}
        >
          <div
            className="relative transition-transform duration-500 ease-out will-change-transform"
            style={{
              transform: `rotateY(${x * -5}deg) rotateX(${y * 3.4}deg)`,
            }}
          >
            <div className="absolute -inset-6 -z-10 rounded-[2rem] bg-gradient-to-br from-mint-400/14 via-aqua-400/8 to-iris-400/14 blur-2xl" />

            <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink-900/90 shadow-2xl shadow-black/60 backdrop-blur-xl">
              <div className="flex items-center gap-2 border-b border-white/7 bg-white/2 px-4 py-3">
                <span className="size-2.5 rounded-full bg-[#ff5f57]/80" />
                <span className="size-2.5 rounded-full bg-[#febc2e]/80" />
                <span className="size-2.5 rounded-full bg-[#28c840]/80" />
                <span className="ml-2 font-mono text-[11px] text-slate-500">profile.ts</span>
                <span className="ml-auto font-mono text-[10px] text-slate-600">typescript</span>
              </div>

              <pre className="overflow-x-auto px-4 py-5 font-mono text-[12.5px] leading-[1.95] sm:text-[13px]">
                <code>
                  {codeLines.map((line, i) => (
                    <div key={i} className="flex">
                      <span className="w-6 shrink-0 text-right text-[10.5px] text-slate-700 select-none">
                        {i + 1}
                      </span>
                      <span className="pl-4" style={{ paddingLeft: `${1 + line.indent * 1.35}rem` }}>
                        {line.content}
                      </span>
                    </div>
                  ))}
                  <div className="flex">
                    <span className="w-6 shrink-0 text-right text-[10.5px] text-slate-700 select-none">
                      7
                    </span>
                    <span className="pl-4">
                      <span className="inline-block h-3.5 w-1.5 animate-blink bg-mint-400 align-middle" />
                    </span>
                  </div>
                </code>
              </pre>

              <div className="grid grid-cols-3 gap-px border-t border-white/7 bg-white/6">
                {[
                  { k: 'Build', v: 'passing', tone: 'text-mint-300' },
                  { k: 'Deploy', v: 'healthy', tone: 'text-aqua-400' },
                  { k: 'Lighthouse', v: '98', tone: 'text-iris-300' },
                ].map((s) => (
                  <div key={s.k} className="bg-ink-900 px-3 py-2.5 text-center">
                    <div className="font-mono text-[9px] tracking-[0.14em] text-slate-600 uppercase">
                      {s.k}
                    </div>
                    <div className={`mt-0.5 font-mono text-[11.5px] font-medium ${s.tone}`}>{s.v}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* floating chip */}
            <div className="absolute -bottom-5 -left-4 hidden animate-float rounded-xl border border-white/10 bg-ink-850/95 px-3.5 py-2.5 shadow-xl shadow-black/50 backdrop-blur-md sm:block">
              <div className="font-mono text-[9px] tracking-[0.14em] text-slate-500 uppercase">
                currently
              </div>
              <div className="mt-0.5 flex items-center gap-1.5 text-[12px] font-medium text-white">
                <span className="size-1.5 rounded-full bg-mint-400" />
                shipping client builds
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
