import { ArrowUpRight, Mail, MapPin, MessageCircle } from 'lucide-react'
import { Link } from 'react-router'

import { BRAND, FOOTER } from '../data'
import { GithubMark } from './AppIcon'
import { ButtonAnchor, ButtonLink } from './Button'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10 bg-[#04050a] text-white on-dark sm:mt-20">
      <div className="mx-auto max-w-[1180px] px-5 sm:px-8">
        <div className="grid gap-8 border-b border-white/10 py-14 sm:py-16 lg:grid-cols-[1.35fr_auto] lg:items-end">
          <div className="flex flex-col gap-4">
            <p className="eyebrow text-peach">{BRAND.role}</p>
            <h2 className="display max-w-2xl text-[clamp(1.9rem,1.3rem+2.1vw,3rem)] text-white">{FOOTER.ctaTitle}</h2>
            <p className="max-w-md text-[14.5px] leading-relaxed text-white/60">{FOOTER.ctaBody}</p>
          </div>
          <ButtonLink to="/contact" variant="light" size="lg" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
            Start a project
          </ButtonLink>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-[1.6fr_1fr_1fr]">
          <div className="flex flex-col gap-5">
            <Logo light />
            <p className="max-w-xs text-[14px] leading-relaxed text-white/60">{BRAND.intro}</p>
            <ul className="flex flex-col gap-1 text-[14px] text-white">
              <li className="flex items-center gap-2.5">
                <MapPin className="size-4 shrink-0 text-peach" aria-hidden />
                {BRAND.location}
              </li>
              <li>
                <a href={`mailto:${BRAND.email}`} className="inline-flex min-h-9 items-center gap-2.5 hov:text-peach">
                  <Mail className="size-4 shrink-0 text-peach" aria-hidden />
                  {BRAND.email}
                </a>
              </li>
              <li>
                <a href="https://wa.me/255699279126" target="_blank" rel="noreferrer" className="inline-flex min-h-9 items-center gap-2.5 hov:text-peach">
                  <MessageCircle className="size-4 shrink-0 text-peach" aria-hidden />
                  WhatsApp {BRAND.whatsapp}
                </a>
              </li>
            </ul>
            <ButtonAnchor
              href={BRAND.github}
              target="_blank"
              rel="noreferrer"
              variant="outline"
              size="sm"
              icon={<GithubMark className="size-4" />}
              className="self-start border-white/25 text-white hov:border-white hov:bg-white/10"
            >
              GitHub profile
            </ButtonAnchor>
          </div>

          {FOOTER.columns.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow text-peach">{col.title}</h3>
              <ul className="mt-4 flex flex-col gap-1">
                {col.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex min-h-9 items-center text-[14px] text-white/85 hov:text-white">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-2 border-t border-white/10 py-6 text-[12.5px] text-white/50 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {FOOTER.legal}
          </p>
          <p>Portfolio in English, projects in English and Kiswahili.</p>
        </div>
      </div>
    </footer>
  )
}
