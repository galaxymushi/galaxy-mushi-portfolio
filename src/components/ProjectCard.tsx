import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router'

import type { Project } from '../data'
import { cx } from '../lib/cx'
import { AppIcon } from './AppIcon'
import { Badge } from './Badge'
import { ProjectCover } from './ProjectCover'
import { TechChip, TechIcon } from './TechIcon'

/**
 * A project's real screenshot. Where a project only exists as an app, its
 * phone screenshots are shown side by side; where there is no interface at
 * all, the card says so instead of inventing a mockup.
 */
export function ProjectVisual({ project, className, hero = false }: { project: Project; className?: string; hero?: boolean }) {
  return (
    <div className={cx('relative overflow-hidden rounded-[var(--radius-lg)] bg-sand', className)}>
      {project.shots ? (
        <div className="flex size-full items-end justify-center gap-3 bg-[radial-gradient(120%_120%_at_50%_0%,#46536d_0%,#2a344b_60%,#1d2436_100%)] px-4 pt-5">
          {project.shots.map((shot) => (
            <img
              key={shot.src}
              src={shot.src}
              alt={shot.alt}
              width={230}
              height={512}
              loading="lazy"
              decoding="async"
              className={cx(
                'h-[94%] w-auto rounded-t-[12px] object-cover object-top ring-1 ring-white/15',
                hero ? 'h-[92%]' : '',
              )}
            />
          ))}
        </div>
      ) : project.cover ? (
        <ProjectCover project={project} />
      ) : project.shot ? (
        <img
          src={project.shot}
          alt={project.shotAlt ?? `${project.name} screenshot`}
          width={1280}
          height={800}
          loading="lazy"
          decoding="async"
          className="size-full object-cover object-top"
        />
      ) : (
        <div className="flex size-full flex-col items-center justify-center gap-4 px-6 text-center">
          <span className="grid size-12 place-items-center rounded-full bg-white text-brand">
            <AppIcon name={project.icon} className="size-5" />
          </span>
          <p className="max-w-[26ch] text-[12.5px] leading-relaxed text-body">{project.visualNote}</p>
          <div className="flex items-center gap-2.5 opacity-75">
            {project.stack.map((t) => (
              <TechIcon key={t} name={t} className="size-4" />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      to={`/work/${project.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-line bg-surface transition-[border-color,box-shadow,transform] duration-[var(--duration-base)] hov:-translate-y-1 hov:border-line-strong hov:shadow-lift"
    >
      <div className="relative p-2.5 pb-0">
        <ProjectVisual project={project} className="aspect-[16/10]" />
        <span className="absolute top-5 right-5 grid size-9 place-items-center rounded-full bg-white/92 text-ink shadow-[var(--shadow-glass)] transition-colors duration-[var(--duration-base)] group-hov:bg-ink group-hov:text-white">
          <ArrowUpRight className="size-4" aria-hidden />
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 px-5 pt-5 pb-5">
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="brand">{project.kind}</Badge>
          <span className="text-[11.5px] font-medium text-faint">{project.year}</span>
        </div>
        <h3 className="display text-[clamp(1.35rem,1.15rem+0.55vw,1.7rem)] text-ink">{project.name}</h3>
        <p className="text-[14px] leading-relaxed text-body">{project.tagline}</p>
        <div className="mt-auto flex flex-wrap items-center gap-1.5 pt-3">
          {project.stack.slice(0, 3).map((t) => (
            <TechChip key={t} name={t} />
          ))}
          {project.stack.length > 3 && (
            <span className="rounded-full border border-line bg-paper px-2.5 py-1 text-[11.5px] font-medium text-faint">
              +{project.stack.length - 3}
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}
