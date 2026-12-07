import type { ReactNode } from 'react'
import { useReveal } from '../hooks'

type HeaderProps = {
  index: string
  eyebrow: string
  title: ReactNode
  aside?: ReactNode
}

type Props = {
  id: string
  children: ReactNode
  className?: string
}

export function SectionHeader({ index, eyebrow, title, aside }: HeaderProps) {
  const { ref, visible } = useReveal<HTMLDivElement>()

  return (
    <div
      ref={ref}
      className={`flex flex-col gap-6 transition-all duration-700 sm:flex-row sm:items-end sm:justify-between ${
        visible ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <div className="max-w-2xl">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-mint-300/80">{index}</span>
          <span className="h-px w-8 bg-gradient-to-r from-mint-400/60 to-transparent" />
          <span className="font-mono text-[10.5px] tracking-[0.2em] text-slate-500 uppercase">
            {eyebrow}
          </span>
        </div>
        <h2 className="mt-4 font-display text-[clamp(1.9rem,4vw,2.9rem)] leading-[1.05] font-semibold tracking-[-0.03em]">
          {title}
        </h2>
      </div>
      {aside && <div className="shrink-0 text-[13.5px] text-slate-400">{aside}</div>}
    </div>
  )
}

export default function Section({ id, className = '', children }: Props) {
  return (
    <section id={id} className={`relative scroll-mt-24 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">{children}</div>
    </section>
  )
}
