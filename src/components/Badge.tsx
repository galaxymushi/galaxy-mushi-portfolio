import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export type BadgeTone = 'brand' | 'ink' | 'peach' | 'sun' | 'glass' | 'neutral'

const tones: Record<BadgeTone, string> = {
  brand: 'bg-brand/15 text-brand-2 ring-1 ring-brand/25 ring-inset',
  ink: 'bg-white text-[#07090f]',
  peach: 'bg-peach text-[#07090f]',
  sun: 'bg-sun text-[#07090f]',
  neutral: 'bg-white/5 text-ink ring-1 ring-white/10 ring-inset',
  glass: 'bg-surface/90 text-ink ring-1 ring-white/15 backdrop-blur',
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
        active ? 'border-transparent bg-white text-[#07090f]' : 'border-line-strong bg-white/5 text-body hov:border-brand/60 hov:text-ink',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}
