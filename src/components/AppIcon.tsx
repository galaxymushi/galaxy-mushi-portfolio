import type { LucideIcon } from 'lucide-react'
import { BarChart3, Eye, FileText, Globe, HeartPulse, House, Search, Smartphone, Sparkles, Users, Wallet } from 'lucide-react'

import { cx } from '../lib/cx'

const ICONS: Record<string, LucideIcon> = {
  heart: HeartPulse,
  eye: Eye,
  chart: BarChart3,
  search: Search,
  home: House,
  globe: Globe,
  phone: Smartphone,
  sparkles: Sparkles,
  users: Users,
  wallet: Wallet,
  file: FileText,
}

export function AppIcon({ name, className }: { name: string; className?: string }) {
  const Icon = ICONS[name] ?? Sparkles
  return <Icon className={cx('size-6', className)} aria-hidden />
}

/** GitHub mark — lucide no longer ships brand icons. */
export function GithubMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={className}>
      <path d="M12 .5a11.5 11.5 0 0 0-3.63 22.42c.57.1.78-.25.78-.55v-2.1c-3.18.69-3.85-1.35-3.85-1.35-.52-1.32-1.27-1.67-1.27-1.67-1.04-.71.08-.7.08-.7 1.15.08 1.75 1.18 1.75 1.18 1.02 1.75 2.68 1.25 3.33.95.1-.74.4-1.25.72-1.54-2.54-.29-5.2-1.27-5.2-5.65 0-1.25.45-2.27 1.18-3.07-.12-.29-.51-1.45.11-3.02 0 0 .96-.3 3.14 1.17a10.9 10.9 0 0 1 5.72 0C17.28 5.67 18.24 6 18.24 6c.62 1.57.23 2.73.11 3.02.74.8 1.18 1.82 1.18 3.07 0 4.39-2.67 5.35-5.22 5.64.41.35.77 1.05.77 2.12v3.15c0 .3.21.66.79.55A11.5 11.5 0 0 0 12 .5Z" />
    </svg>
  )
}
