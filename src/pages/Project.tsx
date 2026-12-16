import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react'
import { Link, useParams } from 'react-router'

import { Badge } from '../components/Badge'
import { ButtonAnchor } from '../components/Button'
import { ProjectCard } from '../components/ProjectCard'
import { ProjectCover } from '../components/ProjectCover'
import { Reveal } from '../components/Reveal'
import { TechChip } from '../components/TechIcon'
import { PROJECTS } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { NotFound } from './NotFound'

export function ProjectPage() {
  const { slug } = useParams()
  const index = PROJECTS.findIndex((p) => p.slug === slug)
  const project = PROJECTS[index]
  useDocumentTitle(project ? project.name : 'Project not found')

  if (!project) return <NotFound />

  const next = PROJECTS[(index + 1) % PROJECTS.length]

  return (
    <>
      <section className="mx-auto max-w-[1280px] px-5 pt-8 pb-10 sm:px-8 sm:pt-12">
        <Link
          to="/work"
          className="inline-flex min-h-10 items-center gap-2 text-[13px] font-semibold text-body transition-colors hov:text-ink"
        >
          <ArrowLeft className="size-4" aria-hidden />
          All work
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="brand">{project.kind}</Badge>
              <span className="text-[12.5px] font-medium text-faint">{project.year}</span>
            </div>
            <h1 className="display mt-4 text-[clamp(2.4rem,1.55rem+3.1vw,4.2rem)] text-ink">{project.name}</h1>
            <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-body">{project.tagline}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              {project.links.map((l) => (
                <ButtonAnchor
                  key={l.href}
                  href={l.href}
                  target="_blank"
                  rel="noreferrer"
                  variant={l.label.startsWith('Source') ? 'outline' : 'brand'}
                  iconRight={<ArrowUpRight className="size-4" aria-hidden />}
                >
                  {l.label}
                </ButtonAnchor>
              ))}
            </div>
          </div>

          <dl className="grid grid-cols-2 gap-5 rounded-[22px] border border-white/10 bg-surface/70 p-6">
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.13em] text-faint uppercase">Role</dt>
              <dd className="mt-1.5 text-[13.5px] font-semibold text-ink">{project.role}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-semibold tracking-[0.13em] text-faint uppercase">Year</dt>
              <dd className="mt-1.5 text-[13.5px] font-semibold text-ink">{project.year}</dd>
            </div>
            <div className="col-span-2 border-t border-white/10 pt-4">
              <dt className="text-[11px] font-semibold tracking-[0.13em] text-faint uppercase">Stack</dt>
              <dd className="mt-2.5 flex flex-wrap gap-1.5">
                {project.stack.map((t) => (
                  <TechChip key={t} name={t} className="border-white/10 bg-white/5 text-ink/80" />
                ))}
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {project.shots ? (
          <Reveal>
            <figure className="ink-panel overflow-hidden rounded-[26px] border border-white/10 px-5 pt-8 sm:px-10 sm:pt-10">
              <div className="flex items-end justify-center gap-3 sm:gap-6">
                {project.shots.map((shot) => (
                  <img
                    key={shot.src}
                    src={shot.src}
                    alt={shot.alt}
                    width={230}
                    height={512}
                    className="h-[400px] w-auto rounded-t-[14px] object-cover object-top ring-1 ring-white/15 sm:h-[540px]"
                  />
                ))}
              </div>
              <figcaption className="border-t border-white/15 py-4 text-[12.5px] text-white/55">
                Screens from the Android build of AskOptSam &amp; Eye — the AskOptSam assistant and the aEye voice menu.
              </figcaption>
            </figure>
          </Reveal>
        ) : project.cover ? (
          <Reveal>
            <figure className="overflow-hidden rounded-[26px] border border-white/10 bg-surface/70 p-2">
              <ProjectCover project={project} className="aspect-[16/9] rounded-[20px]" />
              <figcaption className="px-3 pt-3 pb-2 text-[12px] text-body">
                {project.name} — the live build sits behind a landlord login, so this is its cover rather than an empty dashboard.
              </figcaption>
            </figure>
          </Reveal>
        ) : project.shot ? (
          <Reveal>
            <figure className="overflow-hidden rounded-[26px] border border-white/10 bg-surface/70 p-2">
              <img
                src={project.shot}
                alt={project.shotAlt ?? `${project.name} screenshot`}
                width={1280}
                height={720}
                className="aspect-[16/9] w-full rounded-[20px] object-cover object-top"
              />
              <figcaption className="px-3 pt-3 pb-2 text-[12px] text-body">
                Captured from the running build: {project.name}.
              </figcaption>
            </figure>
          </Reveal>
        ) : (
          <p className="rounded-[20px] border border-white/10 bg-surface/70 px-5 py-4 text-[13.5px] text-body">{project.visualNote}</p>
        )}
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pt-14 pb-16 sm:px-8 sm:pt-20 sm:pb-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <div className="flex flex-col gap-5">
            <h2 className="display text-[clamp(1.7rem,1.35rem+1.2vw,2.3rem)] text-ink">What it is</h2>
            {project.detail.map((p) => (
              <p key={p.slice(0, 24)} className="text-[15px] leading-relaxed text-body">
                {p}
              </p>
            ))}
          </div>

          <div className="h-fit rounded-[22px] border border-white/10 bg-surface/70 p-6 sm:p-7">
            <p className="eyebrow text-brand-2">What it does</p>
            <ul className="mt-4 flex flex-col gap-3.5">
              {project.highlights.map((h) => (
                <li key={h} className="flex items-start gap-3">
                  <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-2">
                    <Check className="size-3.5" aria-hidden />
                  </span>
                  <span className="text-[13.5px] leading-relaxed text-ink">{h}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1280px] px-5 pb-4 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-white/10 pt-10">
          <div>
            <p className="eyebrow text-brand-2">Next project</p>
            <p className="display mt-2 text-[clamp(1.5rem,1.25rem+1.2vw,2.1rem)] text-ink">{next.name}</p>
          </div>
          <Link
            to={`/work/${next.slug}`}
            className="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-[13.5px] font-semibold text-[#07090f] transition-colors hov:bg-white/90"
          >
            Take a look
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-6 max-w-md">
          <ProjectCard project={next} />
        </div>
      </section>
    </>
  )
}
