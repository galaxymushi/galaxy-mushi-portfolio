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

const marker = 'bg-[linear-gradient(transparent_62%,var(--color-peach)_62%)]'

export function Home() {
  useDocumentTitle()
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-[1400px] px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="ink-panel relative isolate overflow-hidden rounded-[26px] px-5 pt-9 pb-7 sm:px-8 sm:pt-11 sm:pb-9 lg:rounded-[32px] lg:px-12 lg:pt-14 lg:pb-10">
          <div aria-hidden className="pointer-events-none absolute -top-40 -right-24 size-[440px] rounded-full bg-brand/40 blur-3xl" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 -left-20 size-[380px] rounded-full bg-sun/25 blur-3xl" />

          <div className="relative grid gap-9 lg:grid-cols-[1.08fr_0.92fr] lg:items-end lg:gap-12">
            <div className="animate-[var(--animate-rise)]">
              <p className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[12px] font-medium text-white ring-1 ring-white/15 ring-inset">
                <span className="size-1.5 rounded-full bg-peach-2" aria-hidden />
                {HOME.eyebrow}
              </p>
              <h1 className="display mt-5 text-[clamp(3.1rem,1.7rem+6vw,6.8rem)] text-white">
                <span className="block">Galaxy</span>
                <span className="block text-peach">Mushi</span>
              </h1>
              <p className="mt-5 max-w-md text-[15px] leading-relaxed text-white/70">{BRAND.tagline}</p>

              <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-5">
                {HOME.stats.map((stat) => (
                  <div key={stat.label}>
                    <dd className="display text-[2.05rem] text-white">{stat.value}</dd>
                    <dt className="mt-1.5 text-[11px] font-medium tracking-[0.13em] text-white/55 uppercase">{stat.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <figure className="relative mx-auto w-full max-w-[340px] lg:mr-0 lg:ml-auto lg:max-w-[380px]">
              <div className="overflow-hidden rounded-[20px] ring-1 ring-white/15">
                <img
                  src="/images/galaxy-mushi.webp"
                  alt="Galaxy Mushi in round glasses and a black turtleneck, against a shaft of sunlight on an orange wall"
                  width={1200}
                  height={1600}
                  className="aspect-[4/5] w-full object-cover object-[center_18%]"
                />
              </div>
              <figcaption className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-3 rounded-[12px] bg-ink-2/70 px-3.5 py-2.5 text-[12px] backdrop-blur">
                <span className="font-semibold text-white">Galaxy Mushi</span>
                <span className="text-white/60">Dar es Salaam</span>
              </figcaption>
            </figure>
          </div>

          <div className="relative mt-9 flex flex-col gap-5 border-t border-white/15 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <ButtonLink to="/work" variant="light" size="lg" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
                See the work
              </ButtonLink>
              <a
                href={BRAND.github}
                target="_blank"
                rel="noreferrer"
                aria-label="Galaxy Mushi on GitHub"
                className="grid size-13 place-items-center rounded-full border border-white/25 text-white transition-colors hov:border-white/60 hov:bg-white/10"
              >
                <GithubMark className="size-5" />
              </a>
            </div>
            <p className="max-w-md text-[13.5px] leading-relaxed text-white/65">{HOME.heroLead}</p>
          </div>
        </div>
      </section>

      {/* Real stack logos */}
      <section aria-label="Tools used across the projects" className="mt-4 border-y border-line bg-sand py-3.5">
        <div className="marquee-track">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex items-center" aria-hidden={copy === 1}>
              {TECH.map((tech) => (
                <span
                  key={`${copy}-${tech.name}`}
                  className="mx-1.5 inline-flex h-11 items-center gap-2.5 rounded-full border border-line bg-surface px-4"
                >
                  <img src={`/icons/${tech.file}.svg`} alt="" loading="lazy" decoding="async" className="size-5 object-contain" />
                  <span className="text-[13px] font-semibold whitespace-nowrap text-ink">{tech.name}</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* The work, in one picture */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center lg:gap-14">
          <div>
            <Eyebrow>{HOME.work.eyebrow}</Eyebrow>
            <h2 className="display mt-4 text-[clamp(2.2rem,1.5rem+2.7vw,3.8rem)] text-ink">Four projects, two live sites.</h2>
            <p className="mt-5 max-w-md text-[15px] leading-relaxed text-body">{HOME.work.lead}</p>
            <Link
              to="/work"
              className="mt-7 inline-flex items-center gap-2 border-b border-ink/25 pb-1 text-[14px] font-semibold text-ink transition-colors hov:border-ink hov:text-brand"
            >
              See every project
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>

          <figure className="relative overflow-hidden rounded-[26px] border border-line bg-sand p-2">
            <img
              src="/images/work/optsam-eye-care.webp"
              alt="The Optsam Eye Care home page: Clear vision. Better living. over a dark green header and a cream page"
              width={1280}
              height={800}
              className="aspect-[16/10] w-full rounded-[20px] object-cover object-top"
            />
            <figcaption className="absolute bottom-5 left-5 inline-flex items-center gap-2 rounded-full bg-white/92 px-3 py-1.5 text-[11.5px] font-semibold text-ink backdrop-blur">
              <span className="size-1.5 rounded-full bg-success" aria-hidden />
              Optsam Eye Care · live on GitHub Pages
            </figcaption>
          </figure>
        </div>
      </section>

      {/* About me */}
      <section className="border-y border-line bg-sand">
        <div className="mx-auto grid max-w-[1280px] gap-7 px-5 py-14 sm:px-8 sm:py-20 lg:grid-cols-[0.28fr_0.72fr] lg:gap-10">
          <div className="flex flex-col gap-3">
            <p className="eyebrow text-ink/45">About me</p>
            <Link
              to="/about"
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-ink underline decoration-ink/25 underline-offset-4 transition-colors hov:decoration-ink"
            >
              The longer version
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
          </div>
          <div>
            <p className="display text-[clamp(1.6rem,1.15rem+2vw,2.85rem)] leading-[1.12] text-ink">
              I&rsquo;m Galaxy Mushi, a developer in <span className={marker}>Dar es Salaam</span>. I build Android apps,
              websites and AI tools for businesses here — from the first sketch to something people actually use.
            </p>
            <p className="mt-6 max-w-2xl text-[14.5px] leading-relaxed text-body">
              Most of my work is for people around me: the Optsam Eye Care clinic in Mbagala, landlords tracking rent with
              KodiSalama, and a few projects of my own. I work in Kotlin and Flutter for Android, Next.js and Astro for the web,
              and Gemini only where an AI feature earns its place.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2">
              {['Kotlin', 'Flutter', 'Next.js', 'Astro', 'PostgreSQL', 'Gemini', 'Python'].map((name) => (
                <TechChip key={name} name={name} className="bg-surface" />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* What I build */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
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
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {SERVICES.map((service, i) => (
            <Reveal key={service.title} delay={i * 0.05}>
              <article className="flex h-full flex-col gap-4 rounded-[var(--radius-xl)] border border-line bg-surface p-6 sm:p-7">
                <span className="grid size-12 place-items-center rounded-[14px] bg-brand-soft text-brand">
                  <AppIcon name={service.icon} className="size-5" />
                </span>
                <h3 className="display text-[1.45rem] text-ink">{service.title}</h3>
                <p className="text-[14px] leading-relaxed text-body">{service.body}</p>
                <ul className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {service.tags.map((tag) => (
                    <li key={tag}>
                      <TechChip name={tag} />
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How I work */}
      <section className="border-y border-line bg-surface">
        <div className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
          <SectionHeading eyebrow={HOME.how.eyebrow} title={HOME.how.title} size="lg" />
          <ol className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {HOME.how.steps.map((step, i) => (
              <li key={step.title} className="flex flex-col gap-3 border-t border-line pt-5">
                <span className="display text-[1.35rem] text-sun">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="display text-[1.22rem] text-ink">{step.title}</h3>
                <p className="text-[13.5px] leading-relaxed text-body">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Selected work */}
      <section className="mx-auto max-w-[1280px] px-5 py-16 sm:px-8 sm:py-24">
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
      <section className="mx-auto max-w-[1280px] px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="ink-panel relative overflow-hidden rounded-[26px] p-6 sm:p-10 lg:rounded-[32px] lg:p-12">
          <div aria-hidden className="pointer-events-none absolute -top-32 right-0 size-[360px] rounded-full bg-brand/40 blur-3xl" />
          <div className="relative grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
            <div className="flex flex-col gap-4">
              <p className="eyebrow text-peach">{HOME.live.eyebrow}</p>
              <h2 className="display text-[clamp(1.8rem,1.35rem+1.8vw,2.7rem)] text-white">{HOME.live.title}</h2>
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
                <li key={item.href} className="border-t border-white/12 first:border-t-0">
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
                    <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/20 transition-colors group-hov:border-white group-hov:bg-white group-hov:text-ink">
                      <ArrowUpRight className="size-4" aria-hidden />
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="mx-auto max-w-[1280px] px-5 pb-4 sm:px-8">
        <div className="flex flex-col items-start gap-6 rounded-[26px] bg-peach p-6 sm:flex-row sm:items-center sm:justify-between sm:p-10 lg:rounded-[32px] lg:px-12">
          <div>
            <p className="eyebrow text-ink/50">{HOME.cta.eyebrow}</p>
            <h2 className="display mt-3 max-w-xl text-[clamp(1.65rem,1.25rem+1.6vw,2.45rem)] text-ink-2">{HOME.cta.title}</h2>
            <p className="mt-2 max-w-lg text-[14px] leading-relaxed text-ink/70">{HOME.cta.body}</p>
          </div>
          <div className="flex shrink-0 flex-col gap-2.5 sm:flex-row">
            <ButtonLink to="/contact" variant="ink" size="md" iconRight={<ArrowUpRight className="size-4" aria-hidden />}>
              Contact
            </ButtonLink>
            <ButtonAnchor href={`mailto:${BRAND.email}`} variant="light" size="md" icon={<Mail className="size-4" aria-hidden />}>
              Email
            </ButtonAnchor>
          </div>
        </div>
      </section>
    </>
  )
}
