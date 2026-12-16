import { cx } from '../lib/cx'
import type { Project } from '../data'
import { AppIcon } from './AppIcon'
import { TechIcon } from './TechIcon'

/**
 * A designed cover, used where a live app sits behind a login and there is no
 * screen worth photographing. It carries the product's own Kiswahili
 * vocabulary instead of inventing a dashboard full of numbers.
 */
export function ProjectCover({ project, className }: { project: Project; className?: string }) {
  const cover = project.cover
  if (!cover) return null

  return (
    <div className={cx('relative isolate flex size-full flex-col justify-between overflow-hidden bg-[#0a0d18] p-5 text-white sm:p-6', className)}>
      <div aria-hidden className="pointer-events-none absolute -top-24 -right-16 size-56 rounded-full bg-brand/40 blur-3xl" />
      <div aria-hidden className="pointer-events-none absolute -bottom-24 -left-12 size-48 rounded-full bg-peach/15 blur-3xl" />
      <svg
        viewBox="0 0 200 200"
        aria-hidden
        className="pointer-events-none absolute -top-10 -right-10 size-[220px] text-white/12"
        fill="none"
      >
        <circle cx="100" cy="100" r="96" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="70" stroke="currentColor" strokeWidth="1" />
        <circle cx="100" cy="100" r="44" stroke="currentColor" strokeWidth="1" />
      </svg>

      <div className="relative flex flex-col gap-3">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-white/10 px-2.5 py-1 text-[10.5px] font-medium tracking-wide text-white/75 ring-1 ring-white/15 ring-inset">
          <span className="size-1.5 rounded-full bg-peach" aria-hidden />
          {cover.kicker}
        </span>
        <p className="display whitespace-nowrap text-[clamp(1.55rem,1.15rem+1.6vw,2.15rem)] leading-[0.95] text-white">
          {cover.words[0]}
          <span className="text-peach">{cover.words[1]}</span>
        </p>
        <p className="max-w-[34ch] text-[11.5px] leading-snug text-white/60">{cover.sub}</p>
        <div className="grid grid-cols-4 gap-1.5">
          {cover.items.map((item) => (
            <span
              key={item.label}
              className="flex items-center gap-1.5 rounded-[9px] border border-white/12 bg-white/8 px-2 py-1.5 text-[9.5px] font-medium text-white/85"
            >
              <AppIcon name={item.icon} className="size-3 text-peach" />
              {item.label}
            </span>
          ))}
        </div>
      </div>

      <div className="relative flex items-center justify-between gap-3 border-t border-white/12 pt-2.5">
        <div className="flex items-center gap-2.5">
          {project.stack.map((t) => (
            <TechIcon key={t} name={t} className="size-3.5 opacity-70" />
          ))}
        </div>
        <span className="inline-flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.12em] text-white/50 uppercase">
          <span className="size-1.5 rounded-full bg-success" aria-hidden />
          Live on Vercel
        </span>
      </div>
    </div>
  )
}
