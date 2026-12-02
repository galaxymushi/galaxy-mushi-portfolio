import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export type BadgeTone = 'brand' | 'ink' | 'peach' | 'sun' | 'glass' | 'neutral'

const tones: Record<BadgeTone, string> = {
  brand: 'bg-brand-soft text-brand-2',
  ink: 'bg-ink text-white',
  peach: 'bg-peach text-ink-2',
  sun: 'bg-sun text-ink-2',
  neutral: 'bg-sand text-ink',
  glass: 'bg-white/92 text-ink backdrop-blur',
}

export function Badge({ tone = 'neutral', children, className, icon }: { tone?: BadgeTone; children: ReactNode; className?: string; icon?: ReactNode }) {
  return (
    <span className={cx('inline-flex h-7 items-center gap-1.5 rounded-full px-3 text-[11.5px] font-semibold whitespace-nowrap', tones[tone], className)}>
      {icon}
      {children}
    </span>
  )
}

/** Toggle chip used by the work filters. */
export function Chip({ active, children, className, ...rest }: { active?: boolean; children: ReactNode } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-pressed={active}
      className={cx(
        'inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[13px] font-semibold whitespace-nowrap transition-colors duration-[var(--duration-fast)] disabled:pointer-events-none disabled:opacity-45',
        active ? 'border-ink bg-ink text-white' : 'border-line-strong bg-transparent text-ink hov:border-ink hov:bg-sand',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
