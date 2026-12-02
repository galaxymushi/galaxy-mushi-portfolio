import type { ReactNode } from 'react'

import { cx } from '../lib/cx'

export function Eyebrow({ children, className, light }: { children: ReactNode; className?: string; light?: boolean }) {
  return <p className={cx('eyebrow', light ? 'text-peach' : 'text-brand', className)}>{children}</p>
}

/** Eyebrow + display headline + optional lead, used to open every section. */
export function SectionHeading({
  eyebrow,
  title,
  lead,
  size = 'lg',
  align = 'left',
  as: Tag = 'h2',
  className,
  action,
  light,
}: {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  size?: 'xl' | 'lg' | 'md'
  align?: 'left' | 'center'
  as?: 'h1' | 'h2' | 'h3'
  className?: string
  action?: ReactNode
  light?: boolean
}) {
  return (
    <div className={cx('flex flex-col gap-6', align === 'center' && 'items-center text-center', !!action && 'md:flex-row md:items-end md:justify-between', className)}>
      <div className={cx('flex flex-col gap-4', align === 'center' && 'items-center')}>
        {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
        <Tag
          className={cx(
            'display',
            light ? 'text-white' : 'text-ink',
            size === 'xl' && 'text-[clamp(2.9rem,1.7rem+4.4vw,5.6rem)]',
            size === 'lg' && 'text-[clamp(2.15rem,1.4rem+2.5vw,3.6rem)]',
            size === 'md' && 'text-[clamp(1.75rem,1.35rem+1.3vw,2.5rem)]',
          )}
        >
          {title}
        </Tag>
        {lead && <p className={cx('max-w-2xl text-[15px] leading-relaxed text-body sm:text-base', align === 'center' && 'mx-auto')}>{lead}</p>}
      </div>
      {action}
    </div>
  )
}
