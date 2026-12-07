import { stack } from '../data/content'

export default function Marquee() {
  const items = [...stack, ...stack]

  return (
    <div className="relative overflow-hidden border-y border-white/7 bg-ink-900/40 py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-ink-950 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-ink-950 to-transparent" />
      <div className="flex w-max animate-marquee items-center gap-10 hover:[animation-play-state:paused]">
        {items.map((item, i) => (
          <div key={`${item}-${i}`} className="flex items-center gap-10">
            <span className="font-mono text-[12px] tracking-[0.16em] whitespace-nowrap text-slate-500 uppercase transition-colors hover:text-mint-300">
              {item}
            </span>
            <span className="size-1 rounded-full bg-slate-700" aria-hidden />
          </div>
        ))}
      </div>
    </div>
  )
}
