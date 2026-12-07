import { useReveal } from '../hooks'
import Section, { SectionHeader } from './Section'

const steps = [
  {
    n: '01',
    title: 'Understand the business',
    body: 'Not the ticket — the operation. Who touches the system, what breaks today, and what "done" looks like for the person paying for it.',
  },
  {
    n: '02',
    title: 'Design the data first',
    body: 'Schema, roles and security rules before pixels. Getting this right early is what stops a rebuild three months in.',
  },
  {
    n: '03',
    title: 'Build the interface',
    body: 'React and Tailwind, responsive from 360px up. Motion where it earns attention, static where it does not.',
  },
  {
    n: '04',
    title: 'Ship and hand over',
    body: 'Deployed with a pipeline, monitored, and documented so the client can run it themselves. Then iterate on real usage.',
  },
]

export default function Process() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.08)

  return (
    <Section id="process" className="py-24 sm:py-28">
      <SectionHeader
        index="04"
        eyebrow="How I work"
        title={
          <>
            Four steps, <span className="text-gradient">no surprises.</span>
          </>
        }
      />

      <div ref={ref} className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-white/9 bg-white/7 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, i) => (
          <div
            key={step.n}
            style={{ transitionDelay: `${i * 80}ms` }}
            className={`group relative bg-ink-950 p-6 transition-all duration-700 hover:bg-ink-900 ${
              visible ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div className="font-mono text-[28px] leading-none font-medium text-white/8 transition-colors duration-500 group-hover:text-mint-400/30">
              {step.n}
            </div>
            <h3 className="mt-4 font-display text-[15.5px] font-semibold leading-snug text-white">
              {step.title}
            </h3>
            <p className="mt-2 text-[13px] leading-relaxed text-slate-500">{step.body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
