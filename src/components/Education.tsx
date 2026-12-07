import { education, languages } from '../data/content'
import { useReveal } from '../hooks'
import Section, { SectionHeader } from './Section'

export default function Education() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.08)

  return (
    <Section id="education" className="relative py-24 sm:py-28">
      <div
        className="pointer-events-none absolute top-1/4 -right-40 size-[26rem] rounded-full bg-mint-400/6 blur-[110px]"
        aria-hidden
      />

      <SectionHeader
        index="06"
        eyebrow="Education"
        title={
          <>
            Credentials behind the <span className="text-gradient">cloud work.</span>
          </>
        }
        aside={<p className="max-w-[15rem]">Formal training in cloud architecture and DevOps, applied to every deploy.</p>}
      />

      <div ref={ref} className="mt-12 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
        {/* ---- qualifications --------------------------------------------- */}
        <ol className="relative space-y-6 border-l border-white/10 pl-6">
          {education.map((item, i) => (
            <li
              key={item.qualification}
              style={{ transitionDelay: `${i * 90}ms` }}
              className={`relative transition-all duration-700 ${
                visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
              }`}
            >
              <span className="absolute top-2 -left-[1.72rem] size-2 rounded-full bg-mint-400 ring-4 ring-mint-400/15" />
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="text-[15.5px] leading-snug font-semibold text-white">
                  {item.qualification}
                </h3>
                <span className="font-mono text-[10.5px] tracking-[0.12em] text-slate-500 uppercase">
                  {item.period}
                </span>
              </div>
              <p className="mt-1 text-[13.5px] text-slate-400">{item.institution}</p>
              {'note' in item && item.note && (
                <p className="mt-2 max-w-xl text-[13px] leading-relaxed text-slate-500">
                  {item.note}
                </p>
              )}
            </li>
          ))}
        </ol>

        {/* ---- spoken languages ------------------------------------------- */}
        <div
          style={{ transitionDelay: '180ms' }}
          className={`rounded-2xl border border-white/8 bg-ink-900/40 p-6 transition-all duration-700 ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
          }`}
        >
          <div className="flex items-center gap-2.5">
            <span className="size-1.5 rounded-full bg-aqua-400 ring-4 ring-aqua-400/20" />
            <h3 className="font-mono text-[10.5px] tracking-[0.18em] text-slate-400 uppercase">
              Languages spoken
            </h3>
          </div>

          <div className="mt-5 space-y-5">
            {languages.map((lang) => (
              <div key={lang.name}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[13.5px] font-medium text-white">{lang.name}</span>
                  <span className="font-mono text-[10px] tracking-[0.12em] text-slate-500 uppercase">
                    {lang.level}
                  </span>
                </div>
                <div className="mt-2 h-1 overflow-hidden rounded-full bg-white/8">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-aqua-400 to-iris-300 transition-[width] duration-1000 ease-out"
                    style={{ width: visible ? `${lang.fluency}%` : '0%' }}
                  />
                </div>
              </div>
            ))}
          </div>

          <p className="mt-5 border-t border-white/8 pt-4 text-[12.5px] leading-relaxed text-slate-500">
            Portuguese is my first language — I work with clients and teams in both Portuguese and
            English.
          </p>
        </div>
      </div>
    </Section>
  )
}
