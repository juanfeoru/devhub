import { useEffect, useRef, useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Code2, Menu, X } from 'lucide-react'
import Sidebar from './Sidebar.tsx'
import StorageErrorBanner from '../shared/StorageErrorBanner.tsx'
import ErrorBoundary from '../shared/ErrorBoundary.tsx'
import { useResources } from '../../context/ResourcesContext.tsx'

export default function AppLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const { storageError } = useResources()
  const location = useLocation()
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const wasOpenRef = useRef(false)

  const closeMenu = () => setIsMenuOpen(false)

  useEffect(() => {
    if (!isMenuOpen) return

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setIsMenuOpen(false)
    }
    const handlePopState = () => setIsMenuOpen(false)

    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('popstate', handlePopState)
    }
  }, [isMenuOpen])

  useEffect(() => {
    if (isMenuOpen) {
      wasOpenRef.current = true
      closeButtonRef.current?.focus()
      return
    }

    if (wasOpenRef.current) {
      wasOpenRef.current = false
      menuButtonRef.current?.focus()
    }
  }, [isMenuOpen])

  return (
    <div className="flex min-h-screen flex-col bg-background text-text-primary lg:flex-row">
      <a
        href="#contenido"
        className="fixed left-4 top-4 z-50 -translate-x-[150%] rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium text-text-primary shadow-lg transition-transform focus:translate-x-0 focus:outline-2 focus:outline-offset-2 focus:outline-primary"
      >
        Saltar al contenido
      </a>

      <header className="sticky top-0 z-40 flex items-center justify-between border-b border-border bg-sidebar px-4 py-3 lg:hidden">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-primary/40 bg-primary/10 text-primary"
          >
            <Code2 size={16} />
          </span>
          <span className="text-sm font-semibold text-text-primary">
            DevHub
          </span>
        </div>
        <button
          ref={menuButtonRef}
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls={isMenuOpen ? 'menu-lateral' : undefined}
          onClick={() => setIsMenuOpen(true)}
          className="rounded-md p-2 text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          <Menu size={20} aria-hidden="true" />
          <span className="sr-only">Abrir menú de navegación</span>
        </button>
      </header>

      <aside className="hidden border-r border-border bg-sidebar lg:sticky lg:top-0 lg:block lg:h-screen lg:w-64 lg:shrink-0 lg:self-start">
        <Sidebar onNavigate={closeMenu} />
      </aside>

      <main
        id="contenido"
        tabIndex={-1}
        className="min-w-0 flex-1 outline-none"
      >
        {storageError && <StorageErrorBanner />}
        <ErrorBoundary resetKey={location.pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>

      {isMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-black/60"
            onClick={closeMenu}
          />
          <div
            id="menu-lateral"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            className="absolute inset-y-0 left-0 flex w-64 max-w-[85vw] flex-col overflow-hidden bg-sidebar shadow-2xl"
          >
            <div className="flex justify-end px-3 pt-3 pb-1">
              <button
                ref={closeButtonRef}
                type="button"
                onClick={closeMenu}
                className="rounded-md p-2 text-text-secondary transition-colors hover:bg-surface-hover hover:text-text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              >
                <X size={18} aria-hidden="true" />
                <span className="sr-only">Cerrar menú</span>
              </button>
            </div>
            <div className="min-h-0 flex-1">
              <Sidebar onNavigate={closeMenu} />
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
