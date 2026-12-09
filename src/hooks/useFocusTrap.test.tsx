import { act, useRef, type ReactNode } from 'react'
import { createRoot, type Root } from 'react-dom/client'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { useFocusTrap } from './useFocusTrap'

function Harness({
  activo,
  onEscape,
}: {
  activo: boolean
  onEscape: () => void
}) {
  const dialogRef = useRef<HTMLDivElement>(null)
  const initialFocusRef = useRef<HTMLButtonElement>(null)

  useFocusTrap({ dialogRef, initialFocusRef, onEscape, active: activo })

  return (
    <div ref={dialogRef}>
      <button ref={initialFocusRef} type="button">
        Primero
      </button>
      <button type="button">Segundo</button>
    </div>
  )
}

function Escenario({
  activo,
  onEscape,
}: {
  activo: boolean
  onEscape: () => void
}) {
  return (
    <>
      <Harness activo={activo} onEscape={onEscape} />
      <button type="button" id="fuera">
        Fuera
      </button>
    </>
  )
}

let container: HTMLDivElement
let root: Root

function render(element: ReactNode) {
  act(() => {
    root.render(element)
  })
}

function pressKey(key: string, shiftKey = false) {
  act(() => {
    document.dispatchEvent(
      new KeyboardEvent('keydown', { key, shiftKey, bubbles: true }),
    )
  })
}

function focusedId() {
  return (document.activeElement as HTMLElement | null)?.id ?? ''
}

function focusedText() {
  return (document.activeElement as HTMLElement | null)?.textContent ?? ''
}

beforeEach(() => {
  container = document.createElement('div')
  document.body.appendChild(container)
  root = createRoot(container)

  const reactGlobal = globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }
  reactGlobal.IS_REACT_ACT_ENVIRONMENT = true
})

afterEach(() => {
  act(() => {
    root.unmount()
  })
  container.remove()
  document.body.style.overflow = ''
  vi.restoreAllMocks()
})

describe('useFocusTrap', () => {
  it('coloca el foco en el elemento inicial al activarse', () => {
    render(<Escenario activo={false} onEscape={vi.fn()} />)
    render(<Escenario activo={true} onEscape={vi.fn()} />)

    expect(focusedText()).toBe('Primero')
    expect(document.body.style.overflow).toBe('hidden')
  })

  it('no toca el foco ni el scroll cuando está inactivo', () => {
    render(<Escenario activo={false} onEscape={vi.fn()} />)

    expect(focusedText()).not.toBe('Primero')
    expect(document.body.style.overflow).not.toBe('hidden')
  })

  it('llama a onEscape al pulsar Escape', () => {
    const onEscape = vi.fn()
    render(<Escenario activo={true} onEscape={onEscape} />)

    pressKey('Escape')

    expect(onEscape).toHaveBeenCalledTimes(1)
  })

  it('devuelve el foco al primer elemento con Tab desde el último', () => {
    render(<Escenario activo={true} onEscape={vi.fn()} />)

    act(() => {
      container.querySelectorAll<HTMLElement>('button')[1]?.focus()
    })
    pressKey('Tab')

    expect(focusedText()).toBe('Primero')
  })

  it('devuelve el foco al último elemento con Shift+Tab desde el primero', () => {
    render(<Escenario activo={true} onEscape={vi.fn()} />)

    pressKey('Tab', true)

    expect(focusedText()).toBe('Segundo')
  })

  it('restaura el foco previo y desbloquea el scroll al desactivarse', () => {
    render(<Escenario activo={false} onEscape={vi.fn()} />)

    act(() => {
      document.getElementById('fuera')?.focus()
    })

    render(<Escenario activo={true} onEscape={vi.fn()} />)
    expect(document.body.style.overflow).toBe('hidden')

    render(<Escenario activo={false} onEscape={vi.fn()} />)

    expect(document.body.style.overflow).not.toBe('hidden')
    expect(focusedId()).toBe('fuera')
  })
})
