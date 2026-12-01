import { Code2 } from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { navigationSections } from './navigation.ts'

type SidebarProps = {
  onNavigate: () => void
}

function getNavLinkClassName({ isActive }: { isActive: boolean }) {
  return [
    'flex items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors duration-150',
    'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary',
    isActive
      ? 'bg-surface-hover font-medium text-primary'
      : 'text-text-secondary hover:bg-surface-hover hover:text-text-primary',
  ].join(' ')
}

export default function Sidebar({ onNavigate }: SidebarProps) {
  return (
    <div className="flex h-full min-h-0 flex-col bg-sidebar">
      <div className="flex items-center gap-3 px-5 py-5">
        <span
          aria-hidden="true"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary"
        >
          <Code2 size={18} />
        </span>
        <div className="min-w-0">
          <p className="text-sm font-semibold text-text-primary">DevHub</p>
          <p className="font-mono text-[10px] uppercase tracking-wider text-text-secondary">
            Tu biblioteca de desarrollo
          </p>
        </div>
      </div>

      <nav
        aria-label="Navegación principal"
        className="min-h-0 flex-1 overflow-y-auto px-3 pb-8"
      >
        {navigationSections.map((section) => (
          <div key={section.id} className="mt-6 first:mt-1">
            <h2 className="px-3 font-mono text-[11px] uppercase tracking-wider text-text-secondary">
              {section.label}
            </h2>
            <ul className="mt-2 space-y-1">
              {section.items.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={onNavigate}
                    className={getNavLinkClassName}
                  >
                    <item.icon
                      size={16}
                      aria-hidden="true"
                      className="shrink-0"
                    />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </div>
  )
}
