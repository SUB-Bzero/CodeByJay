import { nav, site } from '../data/site'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/8">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-sm">
            <div className="flex items-center gap-2.5">
              <span className="grid size-8 place-items-center rounded-lg border border-white/10 bg-ink-850">
                <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
                  <path d="M7 18V8a2 2 0 0 1 2-2h3" stroke="#7ff2dc" strokeWidth="2.1" strokeLinecap="round" />
                  <path d="M15 6v7a3 3 0 0 1-3 3h-.5" stroke="#46c8f5" strokeWidth="2.1" strokeLinecap="round" />
                  <circle cx="16.5" cy="17.5" r="2" fill="#c4b5fd" />
                </svg>
              </span>
              <span className="font-display text-[15px] font-semibold text-white">{site.brand}</span>
            </div>
            <p className="mt-4 text-[13px] leading-relaxed text-slate-500">
              Full-stack development, interface engineering and cloud delivery from{' '}
              {site.location}. Built with React, TypeScript and Tailwind.
            </p>
          </div>

          <div className="flex gap-14">
            <div>
              <h4 className="font-mono text-[9.5px] tracking-[0.18em] text-slate-600 uppercase">
                Navigate
              </h4>
              <ul className="mt-3.5 space-y-2.5">
                {nav.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      className="text-[13px] text-slate-400 transition-colors hover:text-white"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-mono text-[9.5px] tracking-[0.18em] text-slate-600 uppercase">
                Elsewhere
              </h4>
              <ul className="mt-3.5 space-y-2.5">
                <li>
                  <a
                    href={site.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[13px] text-slate-400 transition-colors hover:text-white"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={`https://wa.me/${site.whatsapp}`}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="text-[13px] text-slate-400 transition-colors hover:text-white"
                  >
                    WhatsApp
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${site.email}`}
                    className="text-[13px] text-slate-400 transition-colors hover:text-white"
                  >
                    Email
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-[13px] text-slate-400 transition-colors hover:text-white">
                    Hire me
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="hairline my-9 opacity-60" />

        <div className="flex flex-col-reverse items-center justify-between gap-4 sm:flex-row">
          <p className="font-mono text-[11px] text-slate-600">
            © {year} {site.brand} · {site.handle}
          </p>
          <p className="flex items-center gap-2 font-mono text-[11px] text-slate-600">
            <span className="size-1.5 rounded-full bg-mint-400/70" />
            Designed &amp; built by {site.name}
          </p>
        </div>
      </div>
    </footer>
  )
}
