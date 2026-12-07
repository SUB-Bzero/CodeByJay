import { capabilities } from '../data/content'
import { useReveal } from '../hooks'
import Section, { SectionHeader } from './Section'

const icons: Record<string, React.ReactNode> = {
  layout: (
    <>
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      <path d="M3 9h18M9 9v11" />
    </>
  ),
  database: (
    <>
      <ellipse cx="12" cy="6" rx="8" ry="3" />
      <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6" />
      <path d="M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
    </>
  ),
  cloud: (
    <>
      <path d="M7 18a4 4 0 0 1-.5-7.97A5.5 5.5 0 0 1 17.5 10 3.5 3.5 0 0 1 17 18H7Z" />
      <path d="M12 14v4" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M15.5 8.5l-2 5-5 2 2-5 5-2Z" />
    </>
  ),
}

export default function Capabilities() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.08)

  return (
    <Section id="capabilities" className="py-24 sm:py-28">
      <SectionHeader
        index="02"
        eyebrow="What I do"
        title={
          <>
            One person across the{' '}
            <span className="text-gradient">whole stack</span> — no handoffs.
          </>
        }
        aside={<p className="max-w-xs">Design, build, deploy and hand over something the client can run.</p>}
      />

      <div ref={ref} className="mt-12 grid gap-4 sm:grid-cols-2">
        {capabilities.map((cap, i) => (
          <div
            key={cap.title}
            style={{ transitionDelay: `${i * 80}ms` }}
            className={`group relative overflow-hidden rounded-2xl border border-white/9 bg-ink-900/50 p-6 transition-all duration-700 hover:border-white/16 hover:bg-ink-900/80 sm:p-7 ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <div className="absolute -top-16 -right-16 size-40 rounded-full bg-mint-400/6 blur-3xl transition-opacity duration-500 group-hover:bg-mint-400/12" aria-hidden />

            <div className="relative flex items-start gap-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-white/10 bg-ink-850 text-mint-300 transition-colors duration-300 group-hover:border-mint-400/30 group-hover:text-mint-200">
                <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {icons[cap.icon]}
                </svg>
              </span>
              <div>
                <h3 className="font-display text-[17.5px] font-semibold tracking-[-0.01em]">{cap.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-slate-400">{cap.blurb}</p>
              </div>
            </div>

            <div className="relative mt-5 flex flex-wrap gap-1.5 pl-0 sm:pl-15">
              {cap.items.map((item) => (
                <span
                  key={item}
                  className="rounded-md bg-white/4 px-2 py-1 font-mono text-[10.5px] text-slate-400 ring-1 ring-white/6 ring-inset"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  )
}
