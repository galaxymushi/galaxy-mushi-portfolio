import { ArrowRight, ArrowUpRight, Mail } from 'lucide-react'
import { Link } from 'react-router'

import { AppIcon, GithubMark } from '../components/AppIcon'
import { ButtonAnchor, ButtonLink } from '../components/Button'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { Eyebrow, SectionHeading } from '../components/SectionHeading'
import { TechChip } from '../components/TechIcon'
import { BRAND, HOME, PROJECTS, SERVICES, TECH } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const featured = PROJECTS.filter((p) => p.featured)

const live = [
  { name: 'KodiSalama web app', href: 'https://kodisalama.vercel.app', note: 'Next.js · PostgreSQL · Vercel' },
  { name: 'Optsam Eye Care', href: 'https://galaxymushi.github.io/optsam-eye-care-website/', note: 'Astro 5 · GitHub Pages' },
  { name: 'AskOptSam & Eye', href: 'https://github.com/galaxymushi/askoptsam-eye/releases/latest', note: 'Flutter APK v2.4.7' },
]

const marker = 'bg-[linear-gradient(transparent_62%,rgb(201_242_77/0.28)_62%)]'

export function Home() {
  useDocumentTitle()
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div aria-hidden className="grid-bg pointer-events-none absolute inset-0 -z-10" />
        <div aria-hidden className="pointer-events-none absolute -top-52 left-1/2 -z-10 h-[600px] w-[980px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(139_123_255/0.38),transparent)] blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute top-56 -left-32 -z-10 size-[420px] rounded-full bg-[radial-gradient(closest-side,rgb(201_242_77/0.16),transparent)] blur-2xl" />
        <div aria-hidden className="pointer-events-none absolute top-72 -right-32 -z-10 size-[460px] rounded-full bg-[radial-gradient(closest-side,rgb(92_225_230/0.16),transparent)] blur-2xl" />

        <div className="mx-auto max-w-[1180px] px-5 pt-16 pb-12 sm:px-8 sm:pt-24">
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <p className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-[12px] font-medium text-ink/85 backdrop-blur">
              <span className="relative flex size-2" aria-hidden>
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-peach opacity-70" />
                <span className="relative inline-flex size-2 rounded-full bg-peach" />
              </span>
              {HOME.eyebrow}
            </p>
            <h1 className="display mt-6 text-[clamp(2.75rem,1.5rem+5.2vw,5.6rem)] text-ink">
              Android apps, web apps and <span className="text-gradient">AI tools</span> that ship.
            </h1>
            <p className="mt-6 max-w-xl text-[16px] leading-relaxed text-body">{HOME.heroLead}</p>
            <div className="mt-8 flex w-full flex-col items-center justify-center gap-3 sm:flex-row">
              <ButtonLink to="/work" size="lg" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
                See the work
              </ButtonLink>
              <ButtonLink to="/contact" variant="outline" size="lg">
                Start a project
              </ButtonLink>
              <a
                href={BRAND.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Galaxy Mushi on GitHub"
                className="grid size-13 place-items-center rounded-full border border-white/15 text-ink transition-colors hov:border-white/40 hov:bg-white/10"
              >
                <GithubMark className="size-5" />
              </a>
            </div>
            <p className="mt-6 text-[12.5px] text-faint">{HOME.heroNote}</p>
          </div>

          {/* Browser window with a real screenshot */}
          <Reveal className="relative mx-auto mt-14 max-w-5xl" y={40}>
            <figure className="relative overflow-hidden rounded-[24px] border border-white/10 bg-surface/80 p-2 shadow-lift backdrop-blur">
              <div className="flex items-center gap-3 px-3 py-2.5">
                <span className="flex gap-1.5" aria-hidden>
                  <span className="size-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="size-2.5 rounded-full bg-[#febc2e]" />
                  <span className="size-2.5 rounded-full bg-[#28c840]" />
                </span>
                <span className="mx-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-body">
                  <span className="size-1.5 rounded-full bg-success" aria-hidden />
                  galaxy-mushi.pages.dev
                </span>
                <span className="w-12" aria-hidden />
              </div>
              <img
                src="/images/work/optsam-eye-care.webp"
                alt="The Optsam Eye Care home page: Clear vision. Better living. over a dark green header and a cream page"
                width={1280}
                height={800}
                className="aspect-[16/9] w-full rounded-[16px] object-cover object-top"
              />
              <figcaption className="sr-only">Optsam Eye Care — live on GitHub Pages</figcaption>
            </figure>

            <div className="animate-float absolute -bottom-7 -left-4 hidden items-center gap-3 rounded-2xl border border-white/10 bg-surface/90 px-4 py-3 shadow-card backdrop-blur md:flex">
              <img
                src="/images/galaxy-mushi-avatar.webp"
                alt=""
                width={80}
                height={80}
                className="size-10 rounded-full object-cover object-[center_20%] ring-1 ring-white/20"
              />
              <span>
                <span className="block text-[13px] font-semibold text-ink">Galaxy Mushi</span>
                <span className="block text-[11.5px] text-body">Developer · Dar es Salaam</span>
              </span>
            </div>

            <div className="animate-float absolute -top-6 -right-4 hidden items-center gap-2.5 rounded-2xl border border-white/10 bg-surface/90 px-4 py-3 shadow-card backdrop-blur md:flex">
              <span className="grid size-8 place-items-center rounded-full bg-peach/15" aria-hidden>
                <span className="size-2 rounded-full bg-peach" />
              </span>
              <span>
                <span className="block text-[13px] font-semibold text-ink">2 sites live</span>
                <span className="block text-[11.5px] text-body">KodiSalama · Optsam Eye Care</span>
              </span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Real stack logos */}
      <section aria-label="Tools used across the projects" className="mt-14 border-y border-white/10 bg-surface/50 py-4">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {TECH.map((tech) => (
                <span
                  key={`${copy}-${tech.name}`}
                  className="mx-1.5 inline-flex h-11 items-center gap-2.5 rounded-full border border-white/10 bg-white/5 px-4"
                >
                  <img src={`/icons/${tech.file}.svg`} alt="" loading="lazy" decoding="async" className="size-5 object-contain" />
                  <span className="text-[13px] font-semibold whitespace-nowrap text-ink/90">{tech.name}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-[1180px] px-5 pt-16 sm:px-8 sm:pt-20">
        <dl className="grid gap-4 sm:grid-cols-3">
          {HOME.stats.map((stat) => (
            <div key={stat.label} className="rounded-3xl border border-white/10 bg-surface/70 px-6 py-7">
              <dd className="display text-[2.6rem] text-ink">{stat.value}</dd>
              <dt className="mt-1.5 text-[11.5px] font-medium tracking-[0.13em] text-faint uppercase">{stat.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* What I build */}
      <section className="mx-auto max-w-[1180px] px-5 py-20 sm:px-8 sm:py-28">
        <SectionHeading
          eyebrow={HOME.approach.eyebrow}
          title={HOME.approach.title}
          lead={HOME.approach.lead}
          action={
            <ButtonLink to="/work" variant="outline" size="md" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              Browse the work
            </ButtonLink>
          }
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.05}>
              <article className="group relative flex h-full flex-col gap-4 overflow-hidden rounded-3xl border border-white/10 bg-surface/70 p-7 transition-colors duration-300 hov:border-brand/50">
                <div aria-hidden className="pointer-events-none absolute -top-24 -right-20 size-60 rounded-full bg-brand/15 blur-3xl transition-colors duration-500 group-hov:bg-brand/30" />
                <div className="relative flex items-center justify-between">
                  <span className="grid size-12 place-items-center rounded-2xl border border-white/10 bg-white/5 text-brand-2">
                    <AppIcon name={service.icon} className="size-5" />
                  </span>
                  <span className="font-mono text-[12px] text-faint">0{i + 1}</span>
                </div>
                <h3 className="display relative text-[1.5rem] text-ink">{service.title}</h3>
                <p className="relative text-[14px] leading-relaxed text-body">{service.body}</p>
                <ul className="relative mt-auto flex flex-wrap gap-1.5 pt-2">
                  {service.tags.map((tag) => (
                    <li key={tag}>
                      <TechChip name={tag} className="border-white/10 bg-white/5 text-ink/80" />
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Selected work */}
      <section className="mx-auto max-w-[1180px] px-5 pb-20 sm:px-8 sm:pb-28">
        <SectionHeading
          eyebrow="Signature builds"
          title="Work you can open right now."
          lead="Every card opens the project; every project page links to the code and, where it is deployed, to the live thing."
          action={
            <ButtonLink to="/work" variant="outline" size="md" iconRight={<ArrowRight className="size-4" aria-hidden />}>
              {HOME.work.cta}
            </ButtonLink>
          }
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {featured.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.06}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* Live now */}
      <section className="mx-auto max-w-[1180px] px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="ink-panel relative overflow-hidden rounded-[32px] border border-white/10 p-7 sm:p-12">
          <div aria-hidden className="pointer-events-none absolute -top-32 right-0 size-[360px] rounded-full bg-brand/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
            <div className="flex flex-col gap-4">
              <p className="eyebrow text-peach">{HOME.live.eyebrow}</p>
              <h2 className="display text-[clamp(1.9rem,1.4rem+1.9vw,2.9rem)] text-white">{HOME.live.title}</h2>
              <p className="max-w-sm text-[14px] leading-relaxed text-white/65">{HOME.live.note}</p>
              <div className="mt-1 flex flex-col gap-2.5 sm:flex-row">
                <ButtonLink to="/work" variant="light" size="md" iconRight={<ArrowRight className="size-4" aria-hidden />}>
                  All projects
                </ButtonLink>
                <ButtonAnchor
                  href={BRAND.github}
                  target="_blank"
                  rel="noreferrer"
                  variant="outline"
                  size="md"
                  icon={<GithubMark className="size-4" />}
                  className="border-white/25 text-white hov:border-white hov:bg-white/10"
                >
                  GitHub
                </ButtonAnchor>
              </div>
            </div>

            <ul className="flex flex-col">
              {live.map((item) => (
                <li key={item.href} className="border-t border-white/10 first:border-t-0">
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex min-h-16 items-center justify-between gap-4 py-3.5 transition-colors hov:text-peach"
                  >
                    <span>
                      <span className="block text-[15px] font-semibold text-white">{item.name}</span>
                      <span className="mt-0.5 block text-[12.5px] text-white/55">{item.note}</span>
                    </span>
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/20 transition-colors group-hov:border-white group-hov:bg-white group-hov:text-[#07090f]">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* How I work */}
      <section className="mx-auto max-w-[1180px] px-5 pb-20 sm:px-8 sm:pb-28">
        <SectionHeading eyebrow={HOME.how.eyebrow} title={HOME.how.title} size="lg" />
        <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {HOME.how.steps.map((step, i) => (
            <li key={step.title} className="flex flex-col gap-3 border-t border-white/10 pt-5">
              <span className="text-gradient font-mono text-[13px] font-semibold">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="display text-[1.25rem] text-ink">{step.title}</h3>
              <p className="text-[13.5px] leading-relaxed text-body">{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* About me */}
      <section className="mx-auto max-w-[1180px] px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="grid gap-8 rounded-[32px] border border-white/10 bg-surface/60 p-5 sm:p-8 lg:grid-cols-[0.36fr_0.64fr] lg:items-center lg:gap-12">
          <figure className="overflow-hidden rounded-3xl border border-white/10">
            <img
              src="/images/galaxy-mushi.webp"
              alt="Galaxy Mushi in round glasses and a black turtleneck, against a shaft of sunlight on an orange wall"
              width={1200}
              height={1600}
              className="aspect-[4/5] w-full object-cover object-[center_18%]"
            />
          </figure>
          <div>
            <Eyebrow>About me</Eyebrow>
            <p className="display mt-4 text-[clamp(1.55rem,1.15rem+1.9vw,2.5rem)] leading-[1.12] text-ink">
              I&rsquo;m Galaxy Mushi, a developer in <span className={marker}>Dar es Salaam</span>. I build Android apps,
              websites and AI tools for businesses here — from the first sketch to something people actually use.
            </p>
            <p className="mt-5 max-w-xl text-[14.5px] leading-relaxed text-body">
              Most of my work is for people around me: the Optsam Eye Care clinic in Mbagala, landlords tracking rent with
              KodiSalama, and a few projects of my own. I work in Kotlin and Flutter for Android, Next.js and Astro for the web,
              and Gemini only where an AI feature earns its place.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {['Kotlin', 'Flutter', 'Next.js', 'Astro', 'PostgreSQL', 'Gemini', 'Python'].map((name) => (
                <TechChip key={name} name={name} className="border-white/10 bg-white/5 text-ink/80" />
              ))}
            </div>
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 text-[13px] font-semibold text-brand-2 transition-colors hov:text-ink"
            >
              The longer version
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="mx-auto max-w-[1180px] px-5 pb-6 sm:px-8">
        <div className="relative overflow-hidden rounded-[32px] border border-brand/30 bg-[linear-gradient(135deg,rgb(139_123_255/0.22),rgb(12_15_25/0.9)_45%,rgb(201_242_77/0.14))] p-7 sm:p-12">
          <div aria-hidden className="pointer-events-none absolute -top-24 left-1/3 size-[300px] rounded-full bg-brand/25 blur-3xl" />
          <div className="relative flex flex-col items-start gap-7 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="eyebrow text-peach">{HOME.cta.eyebrow}</p>
              <h2 className="display mt-3 max-w-xl text-[clamp(1.7rem,1.25rem+1.8vw,2.6rem)] text-ink">{HOME.cta.title}</h2>
              <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-body">{HOME.cta.body}</p>
            </div>
            <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
              <ButtonLink to="/contact" variant="light" size="md" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
                Contact
              </ButtonLink>
              <ButtonAnchor href={`mailto:${BRAND.email}`} variant="outline" size="md" icon={<Mail className="size-4" aria-hidden />}>
                Email
              </ButtonAnchor>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
