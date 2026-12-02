import { cx } from '../lib/cx'

/**
 * Real brand marks. Each name maps to the official Simple Icons SVG in
 * /public/icons, so the marquee and the stack chips show the actual logos
 * rather than a stand-in glyph.
 */
const FILES: Record<string, string> = {
  kotlin: 'kotlin',
  flutter: 'flutter',
  dart: 'dart',
  android: 'android',
  'android sdk': 'android',
  'android apk': 'android',
  'next.js': 'nextdotjs',
  nextjs: 'nextdotjs',
  astro: 'astro',
  'astro 5': 'astro',
  react: 'react',
  typescript: 'typescript',
  javascript: 'javascript',
  'tailwind css': 'tailwindcss',
  'tailwind 4': 'tailwindcss',
  tailwind: 'tailwindcss',
  postgresql: 'postgresql',
  postgres: 'postgresql',
  sqlite: 'sqlite',
  drizzle: 'drizzle',
  'drizzle orm': 'drizzle',
  python: 'python',
  docker: 'docker',
  gemini: 'googlegemini',
  'gemini api': 'googlegemini',
  'gemini 2.5 flash': 'googlegemini',
  firebase: 'firebase',
  vercel: 'vercel',
  vite: 'vite',
  github: 'github',
  node: 'nodedotjs',
  'node.js': 'nodedotjs',
}

export function techFile(name: string) {
  return FILES[name.trim().toLowerCase()] ?? null
}

export function TechIcon({ name, className }: { name: string; className?: string }) {
  const file = techFile(name)
  if (!file) return null
  return (
    <img
      src={`/icons/${file}.svg`}
      alt=""
      aria-hidden
      loading="lazy"
      decoding="async"
      className={cx('size-4 shrink-0 object-contain', className)}
    />
  )
}

/** A stack chip: real logo when we have one, plain label when we do not. */
export function TechChip({ name, className }: { name: string; className?: string }) {
  return (
    <span
      className={cx(
        'inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-2.5 py-1 text-[11.5px] font-medium text-body',
        className,
      )}
    >
      <TechIcon name={name} className="size-3.5" />
      {name}
    </span>
  )
}

/** Larger logo tile used on the About page. */
export function TechTile({ name }: { name: string }) {
  const hasIcon = techFile(name) !== null
  return (
    <li className="flex items-center gap-2.5 rounded-[var(--radius-md)] border border-line bg-surface px-3 py-2.5">
      {hasIcon && (
        <span className="grid size-8 shrink-0 place-items-center rounded-[8px] bg-paper">
          <TechIcon name={name} className="size-4" />
        </span>
      )}
      <span className="truncate text-[13px] font-medium text-ink">{name}</span>
    </li>
  )
}
