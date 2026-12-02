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
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-[74px] max-w-[1280px] items-center justify-between gap-4 px-5 sm:px-8">
        <Logo />

        <nav aria-label="Main" className="hidden items-center gap-1 rounded-full bg-sand p-1 lg:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              end={n.to === '/'}
              className={({ isActive }) =>
                cx(
                  'inline-flex h-9 items-center rounded-full px-4 text-[13px] font-medium text-body transition-colors hov:text-ink',
                  isActive && 'bg-surface text-ink shadow-[0_1px_2px_rgb(54_66_94/0.10)]',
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
            className="grid size-10 place-items-center rounded-full border border-line-strong text-ink transition-colors hov:border-ink hov:bg-sand lg:hidden"
          >
            {menu ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {menu && (
        <div id="mobile-menu" className="border-t border-line bg-paper lg:hidden">
          <nav aria-label="Mobile" className="mx-auto flex max-w-[1280px] flex-col px-5 py-3 sm:px-8">
            {NAV.map((n) => (
              <NavLink
                key={n.to}
                to={n.to}
                end={n.to === '/'}
                className={({ isActive }) =>
                  cx('flex min-h-12 items-center border-b border-line text-[16px] font-semibold last:border-0', isActive ? 'text-brand' : 'text-ink')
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
