import { useMemo, useState } from 'react'

import { Chip } from '../components/Badge'
import { ProjectCard } from '../components/ProjectCard'
import { Reveal } from '../components/Reveal'
import { PROJECTS, type ProjectKind } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

// Only offer a filter that has something behind it: the list is built from the
// projects that exist, so removing a project cannot leave an empty chip.
const KINDS: ('All' | ProjectKind)[] = ['All', ...new Set(PROJECTS.map((p) => p.kind))]

export function Work() {
  useDocumentTitle('Work')
  const [kind, setKind] = useState<'All' | ProjectKind>('All')
  const projects = useMemo(() => (kind === 'All' ? PROJECTS : PROJECTS.filter((p) => p.kind === kind)), [kind])

  return (
    <>
      <section className="mx-auto max-w-[1180px] px-5 pt-12 pb-10 sm:px-8 sm:pt-16">
        <p className="eyebrow text-brand-2">Work</p>
        <h1 className="display mt-4 max-w-3xl text-[clamp(2.5rem,1.6rem+3.4vw,4.4rem)] text-ink">
          Four projects,{' '}
          <span className="bg-[linear-gradient(transparent_62%,rgb(201_242_77/0.28)_62%)]">two live sites.</span>
        </h1>
        <p className="mt-6 max-w-2xl text-[15.5px] leading-relaxed text-body">
          An Android rent manager, a Flutter eye-health app, a Python research agent and a clinic website. Every
          card opens the project; every project page links to the code and, where it is deployed, to the live thing.
        </p>
      </section>

      <section className="mx-auto max-w-[1180px] px-5 pb-16 sm:px-8 sm:pb-24">
        <div className="flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-4">
          <div role="group" aria-label="Filter projects by type" className="flex flex-wrap gap-2">
            {KINDS.map((k) => (
              <Chip key={k} active={kind === k} onClick={() => setKind(k)}>
                {k}
              </Chip>
            ))}
          </div>
          <p className="text-[12.5px] font-medium text-faint" aria-live="polite">
            {projects.length} {projects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {projects.map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.05}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  )
}
