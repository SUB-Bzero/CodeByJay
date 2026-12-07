import { useReveal } from '../hooks'
import Section, { SectionHeader } from './Section'

const groups = [
  {
    label: 'Frontend',
    tone: 'text-mint-300 border-mint-400/25 bg-mint-400/6',
    dot: 'bg-mint-400 ring-mint-400/20',
    items: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Vite', 'HTML / CSS', 'Accessibility'],
  },
  {
    label: 'Backend & data',
    tone: 'text-aqua-400 border-aqua-400/25 bg-aqua-400/6',
    dot: 'bg-aqua-400 ring-aqua-400/20',
    items: ['Firebase Auth', 'Firestore', 'Security rules', 'Node.js', 'Flask', 'PostgreSQL'],
  },
  {
    label: 'Infrastructure',
    tone: 'text-iris-300 border-iris-400/25 bg-iris-400/6',
    dot: 'bg-iris-300 ring-iris-400/20',
    items: ['AWS', 'Terraform', 'Docker', 'GitHub Actions', 'ECR / SSM', 'CloudWatch'],
  },
  {
    label: 'Also comfortable with',
    tone: 'text-slate-300 border-white/15 bg-white/5',
    dot: 'bg-slate-400 ring-white/10',
    items: ['Netlify', 'Firebase Hosting', 'GA4 / GTM', 'WhatsApp Business', 'Figma handoff', 'Git'],
  },
]

export default function Stack() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.06)

  return (
    <Section id="stack" className="py-24 sm:py-28">
      <SectionHeader
        index="05"
        eyebrow="Toolkit"
        title={
          <>
            The stack I <span className="text-gradient">actually reach for.</span>
          </>
        }
        aside={<p className="max-w-[15rem]">Chosen for speed of delivery, not for the CV.</p>}
      />

      <div ref={ref} className="mt-12 grid gap-4 sm:grid-cols-2">
        {groups.map((group, i) => (
          <div
            key={group.label}
            style={{ transitionDelay: `${i * 80}ms` }}
            className={`rounded-2xl border border-white/8 bg-ink-900/40 p-6 transition-all duration-700 ${
              visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <span className={`size-1.5 rounded-full ring-4 ${group.dot}`} />
              <h3 className="font-mono text-[10.5px] tracking-[0.18em] text-slate-400 uppercase">
                {group.label}
              </h3>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className={`rounded-lg border px-2.5 py-1.5 text-[12.5px] font-medium transition-transform duration-200 hover:-translate-y-0.5 ${group.tone}`}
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
