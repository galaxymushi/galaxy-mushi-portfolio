import { Menu, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { NAV } from '../data'
import { cx } from '../lib/cx'
import { ButtonLink } from './Button'
import { Logo } from './Logo'

export function Nav() {
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => setMenu(false), [pathname])

  return (
    <header className="sticky top-0 z-50 px-3 pt-3 sm:px-5 sm:pt-4">
      <div className="mx-auto flex h-16 max-w-[1180px] items-center justify-between gap-4 rounded-2xl border border-white/10 bg-paper/80 px-4 pr-3 shadow-[0_10px_40px_-24px_#000] backdrop-blur-xl sm:px-5">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full border border-white/10 bg-white/5 p-1 lg:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                cx(
                  'inline-flex h-9 items-center rounded-full px-4 text-[13px] font-medium text-body transition-colors hov:text-ink',
                  isActive && 'bg-white/10 text-ink',
                )
              }
            >
              {n.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink to="/contact" size="sm" className="hidden sm:inline-flex">
            Let&rsquo;s talk
          </ButtonLink>
          <button
            type="button"
            aria-label={menu ? 'Close menu' : 'Open menu'}
            aria-expanded={menu}
            aria-controls="mobile-menu"
            onClick={() => setMenu((m) => !m)}
            className="grid size-10 place-items-center rounded-full border border-white/10 text-ink transition-colors hov:border-white/30 hov:bg-white/10 lg:hidden"
          >
            {menu ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {menu && (
        <div id="mobile-menu" className="mx-auto mt-2 max-w-[1180px] overflow-hidden rounded-2xl border border-white/10 bg-surface/95 shadow-card backdrop-blur-xl lg:hidden">
          <nav aria-label="Mobile" className="flex flex-col px-5 py-3">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  cx('flex min-h-12 items-center border-b border-white/10 text-[16px] font-semibold last:border-0', isActive ? 'text-brand-2' : 'text-ink')
                }
              >
                {n.label}
              </NavLink>
            ))}
            <ButtonLink to="/contact" className="mt-4 mb-2">
              Start a project
            </ButtonLink>
          </nav>
        </div>
      )}
    </header>
  )
}
