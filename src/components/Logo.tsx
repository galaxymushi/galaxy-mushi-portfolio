import { Link } from 'react-router'

import { BRAND } from '../data'
import { cx } from '../lib/cx'

/**
 * The mark is Galaxy's own portrait: a round photo tile next to the wordmark.
 * The browser tab uses the same photo, cropped in public/favicon-32.png.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <span
      className={cx(
        'relative grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-sand ring-1 ring-ink/15',
        className,
      )}
    >
      <img
        src="/images/galaxy-mushi-avatar.webp"
        alt=""
        width={240}
        height={240}
        className="size-full object-cover object-[center_20%]"
      />
    </span>
  )
}

/** Mark plus wordmark. `light` for use on the navy footer. */
export function Logo({ light = false, className }: { light?: boolean; className?: string }) {
  return (
    <Link
      to="/"
      aria-label={`${BRAND.name}, home`}
      className={cx('inline-flex min-h-10 items-center gap-2.5 rounded-full', light ? 'text-white on-dark' : 'text-ink', className)}
    >
      <LogoMark className={light ? 'ring-white/30' : undefined} />
      <span className={cx('display text-[20px] whitespace-nowrap', light ? 'text-white' : 'text-ink')}>
        Galaxy <span className={light ? 'text-peach' : 'text-brand'}>Mushi</span>
      </span>
    </Link>
  )
}
