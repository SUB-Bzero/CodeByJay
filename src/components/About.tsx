import { timeline } from '../data/content'
import { site } from '../data/site'
import { useReveal } from '../hooks'
import Section, { SectionHeader } from './Section'

export default function About() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.08)

  return (
    <Section id="about" className="relative py-24 sm:py-32">
      <div className="pointer-events-none absolute top-1/3 -left-40 size-[30rem] rounded-full bg-iris-400/8 blur-[110px]" aria-hidden />

      <SectionHeader
        index="03"
        eyebrow="About"
        title={
          <>
            I like the part where it{' '}
            <span className="text-gradient">actually ships.</span>
          </>
        }
      />

      <div ref={ref} className="mt-12 grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        <div
          className={`space-y-5 transition-all duration-700 ${
            visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-[16px] leading-relaxed text-slate-300">
            I'm {site.name} — a full-stack developer based in {site.location}. I build web platforms
            for businesses that need more than a brochure site: bookings, order tracking, admin
            dashboards, customer accounts and content they can edit themselves without waiting on a
            developer.
          </p>
          <p className="text-[15px] leading-relaxed text-slate-400">
            Most of my work starts with a real operational problem. A laundry owner losing track of
            pickups. A salon paying someone to change a photo. A clinic that needs to know exactly
            which staff member may see a patient record. So the interesting engineering is usually
            in the parts nobody screenshots — data models, security rules, admin flows, and the
            deploy pipeline that makes changing them safe.
          </p>
          <p className="text-[15px] leading-relaxed text-slate-400">
            I write TypeScript by default, keep the dependency count deliberately low, and I'd
            rather ship a fast static site than a slow framework demo. When a project needs
            infrastructure, I do that too — Terraform, AWS and GitHub Actions, with health checks
            and automatic rollback rather than a manual SSH session at 11pm.
          </p>

          <div className="grid gap-3 pt-2 sm:grid-cols-2">
            {[
              ['Based in', site.location],
              ['Working style', 'Remote-first, async-friendly'],
              ['Best at', 'React + TypeScript + Firebase'],
              ['Also does', 'AWS, Terraform, CI/CD'],
              ['Languages', 'Portuguese (native), English (fluent)'],
              ['Education', 'Cloud Computing & DevOps with AI'],
            ].map(([k, v]) => (
              <div key={k} className="rounded-xl border border-white/8 bg-white/2 px-4 py-3">
                <div className="font-mono text-[9.5px] tracking-[0.16em] text-slate-600 uppercase">
                  {k}
                </div>
                <div className="mt-1 text-[13.5px] font-medium text-slate-200">{v}</div>
              </div>
            ))}
          </div>
        </div>

        {/* timeline */}
        <div className="relative">
          <div className="absolute top-2 bottom-2 left-[7px] w-px bg-gradient-to-b from-mint-400/50 via-white/10 to-transparent" aria-hidden />
          <ol className="space-y-8">
            {timeline.map((item, i) => (
              <li
                key={item.role}
                style={{ transitionDelay: `${120 + i * 90}ms` }}
                className={`relative pl-8 transition-all duration-700 ${
                  visible ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                }`}
              >
                <span className="absolute top-1.5 left-0 grid size-3.5 place-items-center rounded-full border border-mint-400/40 bg-ink-950">
                  <span className="size-1.5 rounded-full bg-mint-400" />
                </span>
                <div className="font-mono text-[10.5px] tracking-[0.12em] text-mint-300/80 uppercase">
                  {item.period}
                </div>
                <h3 className="mt-1.5 font-display text-[16px] font-semibold text-white">
                  {item.role}
                </h3>
                <div className="text-[12.5px] text-slate-500">{item.org}</div>
                <p className="mt-2 text-[13px] leading-relaxed text-slate-400">{item.detail}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
