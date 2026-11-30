import type { ReactNode } from 'react'

type PlaceholderPageProps = {
  title: string
  description: string
  children?: ReactNode
}

export default function PlaceholderPage({
  title,
  description,
  children,
}: PlaceholderPageProps) {
  return (
    <div className="mx-auto max-w-3xl px-6 py-16">
      <p className="font-mono text-xs uppercase tracking-widest text-primary">
        Pantalla provisional
      </p>
      <h1 className="mt-3 text-3xl font-semibold text-text-primary">{title}</h1>
      <p className="mt-4 text-text-secondary">{description}</p>
      {children}
    </div>
  )
}
