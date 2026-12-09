import { site } from '../data/site'
import { useReveal } from '../hooks'

export default function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>(0.1)

  const mailto = `mailto:${site.email}?subject=${encodeURIComponent(
    'Project enquiry — from your portfolio',
  )}&body=${encodeURIComponent(
    "Hi Jay,\n\nI'd like to talk about a project.\n\nWhat I need:\n\nTimeline:\nBudget range:\n",
  )}`

  const whatsapp =
    `https://wa.me/${site.whatsapp}?text=` +
    encodeURIComponent(
      "Hi Jay, I found your portfolio and I'd like to talk about a project.\n\nWhat I need:\n\nTimeline:\nBudget range:",
    )

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <div className="grid-lines absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_60%_70%_at_50%_50%,#000,transparent_75%)]" />
        <div
          className="absolute bottom-0 left-1/2 size-[46rem] -translate-x-1/2 translate-y-1/3 rounded-full blur-[120px]"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(78,227,200,0.16), rgba(167,139,250,0.10) 50%, transparent 70%)',
          }}
        />
      </div>

      <div ref={ref} className="mx-auto max-w-3xl px-5 text-center sm:px-8">
        <div
          className={`transition-all duration-700 ${visible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
        >
          <div className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/4 px-3.5 py-1.5">
            <span className="size-1.5 animate-pulse-soft rounded-full bg-mint-400 shadow-[0_0_10px_2px_rgba(78,227,200,0.6)]" />
            <span className="font-mono text-[10px] tracking-[0.18em] text-slate-300 uppercase">
              Available for new work
            </span>
          </div>

          <h2 className="mt-7 font-display text-[clamp(2.1rem,5.4vw,3.6rem)] leading-[1.02] font-semibold tracking-[-0.035em]">
            Got something that
            <br />
            needs to <span className="text-gradient">ship?</span>
          </h2>

          <p className="mx-auto mt-6 max-w-xl text-[15.5px] leading-relaxed text-slate-400">
            Tell me what the business does and where the friction is. I'll come back with a scoped
            approach, a timeline and a straight answer on whether I'm the right fit.
          </p>

          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer noopener"
              className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-white px-7 py-3.5 text-[14px] font-semibold text-ink-950 transition-transform duration-300 hover:-translate-y-0.5 sm:w-auto"
            >
              <svg viewBox="0 0 24 24" className="relative z-10 size-4" fill="currentColor" aria-hidden>
                <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.25-.64.81-.79.98-.14.16-.29.18-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.39.11-.51.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.43h-.48c-.16 0-.43.06-.65.31-.23.25-.86.84-.86 2.05s.88 2.38 1 2.54c.12.17 1.73 2.64 4.19 3.7.59.25 1.04.4 1.4.51.59.19 1.12.16 1.55.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29Z" />
              </svg>
              <span className="relative z-10">WhatsApp me</span>
              <svg viewBox="0 0 24 24" className="relative z-10 size-4 transition-transform duration-300 group-hover:translate-x-0.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                <path d="M5 12h13M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              <span className="absolute inset-0 bg-gradient-to-r from-mint-300 via-aqua-400 to-iris-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
            </a>

            <a
              href={mailto}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/3 px-5 py-3.5 font-mono text-[12.5px] text-slate-300 transition-colors duration-300 hover:border-white/25 hover:text-white sm:w-auto"
            >
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
                <path d="m3 7 9 6 9-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Email
            </a>

            <a
              href={site.cv}
              download
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/3 px-5 py-3.5 font-mono text-[12.5px] text-slate-300 transition-colors duration-300 hover:border-mint-400/40 hover:text-white sm:w-auto"
            >
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
                <path d="M12 4v10M8 11l4 4 4-4M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              CV (PDF)
            </a>

            <a
              href={site.cvPt}
              download
              lang="pt"
              hrefLang="pt"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/12 bg-white/3 px-5 py-3.5 font-mono text-[12.5px] text-slate-300 transition-colors duration-300 hover:border-aqua-400/40 hover:text-white sm:w-auto"
            >
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden>
                <path d="M12 4v10M8 11l4 4 4-4M5 19h14" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              CV (PT)
            </a>
          </div>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-[12.5px] text-slate-500">
            <span className="inline-flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11Z" />
                <circle cx="12" cy="10" r="2.5" />
              </svg>
              {site.location}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <circle cx="12" cy="12" r="9" />
                <path d="M12 7v5l3 2" strokeLinecap="round" />
              </svg>
              {site.timezone}
            </span>
            <a href={site.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-200">
              <svg viewBox="0 0 24 24" className="size-3.5" fill="currentColor" aria-hidden>
                <path d="M12 2C6.48 2 2 6.58 2 12.25c0 4.53 2.87 8.37 6.84 9.73.5.1.68-.22.68-.48v-1.7c-2.78.62-3.37-1.37-3.37-1.37-.45-1.18-1.11-1.5-1.11-1.5-.9-.63.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.56 2.34 1.11 2.91.85.09-.66.35-1.11.63-1.37-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.7 0 0 .84-.28 2.75 1.05a9.36 9.36 0 0 1 5 0c1.91-1.33 2.75-1.05 2.75-1.05.55 1.4.2 2.44.1 2.7.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.8-4.57 5.06.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.48A9.76 9.76 0 0 0 22 12.25C22 6.58 17.52 2 12 2Z" />
              </svg>
              @{site.githubHandle}
            </a>
            <a
              href={whatsapp}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-slate-200"
            >
              <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              {site.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
