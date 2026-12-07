import { useState } from 'react'
import { projects, type Project } from '../data/content'
import { useReveal } from '../hooks'
import Section, { SectionHeader } from './Section'

const filters = ['All', 'Product', 'Platform', 'Infrastructure'] as const
type Filter = (typeof filters)[number]

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { ref, visible } = useReveal<HTMLElement>(0.1)
  const [open, setOpen] = useState(false)

  return (
    <article
      ref={ref}
      style={{ transitionDelay: `${Math.min(index, 4) * 70}ms` }}
      className={`group relative overflow-hidden rounded-2xl border border-white/9 bg-ink-900/60 transition-all duration-700 hover:border-white/18 ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
      }`}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-br opacity-0 transition-opacity duration-500 group-hover:opacity-100 ${project.accent}`}
        aria-hidden
      />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden />

      <div className="relative flex h-full flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="rounded-full border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.14em] text-slate-300 uppercase">
              {project.category}
            </span>
            {project.status === 'Live' ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-mint-400/10 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.12em] text-mint-300 uppercase">
                <span className="size-1.5 rounded-full bg-mint-400 shadow-[0_0_8px_1px_rgba(78,227,200,0.6)]" />
                Live
              </span>
            ) : (
              <span className="rounded-full bg-white/5 px-2.5 py-1 font-mono text-[9.5px] tracking-[0.12em] text-slate-500 uppercase">
                Case study
              </span>
            )}
          </div>
          <span className="font-mono text-[10.5px] text-slate-600">{project.year}</span>
        </div>

        <h3 className="mt-5 font-display text-[22px] leading-tight font-semibold tracking-[-0.02em] text-white transition-colors">
          {project.name}
        </h3>
        <p className="mt-1.5 text-[13.5px] leading-snug text-mint-300/85">{project.tagline}</p>

        <p className="mt-4 text-[13.5px] leading-relaxed text-slate-400">{project.summary}</p>

        {/* expandable detail */}
        <div
          className={`grid transition-all duration-500 ease-out ${
            open ? 'mt-5 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
          }`}
        >
          <div className="overflow-hidden">
            <ul className="space-y-2 border-l border-mint-400/25 pl-4">
              {project.highlights.map((h) => (
                <li key={h} className="relative text-[13px] leading-relaxed text-slate-400">
                  <span className="absolute top-2 -left-[1.32rem] size-1 rounded-full bg-mint-400/60" />
                  {h}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/8 bg-ink-850 px-2 py-1 font-mono text-[10.5px] text-slate-400"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-6">
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-slate-400 transition-colors hover:text-white"
            aria-expanded={open}
          >
            {open ? 'Show less' : 'What I built'}
            <svg
              viewBox="0 0 24 24"
              className={`size-3.5 transition-transform duration-300 ${open ? 'rotate-180' : ''}`}
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              aria-hidden
            >
              <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>

          <div className="flex items-center gap-2">
            {project.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[11.5px] font-medium text-slate-300 transition-all duration-300 hover:border-mint-400/40 hover:bg-mint-400/8 hover:text-white"
              >
                {link.label}
                <svg viewBox="0 0 24 24" className="size-3" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                  <path d="M7 17L17 7M17 7H9M17 7v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState<Filter>('All')
  const shown = filter === 'All' ? projects : projects.filter((p) => p.category === filter)

  return (
    <Section id="work" className="py-24 sm:py-32">
      <SectionHeader
        index="01"
        eyebrow="Selected work"
        title={
          <>
            Real platforms, <span className="text-gradient">shipped for real businesses.</span>
          </>
        }
        aside={
          <div className="flex flex-wrap gap-1.5">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-full border px-3 py-1.5 text-[12px] font-medium transition-all duration-300 ${
                  filter === f
                    ? 'border-mint-400/40 bg-mint-400/12 text-mint-200'
                    : 'border-white/9 bg-white/3 text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        }
      />

      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>

      <div className="mt-8 flex items-center justify-between gap-4 rounded-2xl border border-dashed border-white/10 px-5 py-4">
        <p className="text-[13px] text-slate-500">
          More repositories, experiments and half-finished ideas live on GitHub.
        </p>
        <a
          href="https://github.com/SUB-Bzero"
          target="_blank"
          rel="noreferrer noopener"
          className="shrink-0 text-[13px] font-medium text-mint-300 transition-colors hover:text-white"
        >
          Browse all →
        </a>
      </div>
    </Section>
  )
}
