'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

const links = [
  { href: '/', label: 'Dashboard', icon: '📊' },
  { href: '/inscripciones', label: 'Inscripciones', icon: '📋' },
  { href: '/controles-prenatales', label: 'Controles Prenatales', icon: '🤰' },
  { href: '/partos', label: 'Partos', icon: '👶' },
  { href: '/controles-pediatricos', label: 'Controles Pediátricos', icon: '🩺' },
  { href: '/pagos', label: 'Pagos', icon: '💰' },
  { href: '/establecimientos', label: 'Establecimientos', icon: '🏥' },
  { href: '/docs', label: 'API Docs', icon: '📖' },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-56 border-r bg-muted/30 flex-shrink-0 overflow-y-auto hidden md:block">
      <nav className="p-3 space-y-1">
        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2 py-2">
          Datos
        </p>
        {links.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              'flex items-center gap-2.5 px-3 py-2 rounded-md text-sm transition-colors',
              pathname === link.href
                ? 'bg-[#0F6E56] text-white font-medium'
                : 'text-muted-foreground hover:bg-muted hover:text-foreground',
            )}
          >
            <span className="text-base leading-none">{link.icon}</span>
            <span className="truncate">{link.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  )
}
