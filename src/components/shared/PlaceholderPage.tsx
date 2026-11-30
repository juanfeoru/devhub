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
    <main className="mx-auto max-w-3xl px-6 py-16">
      <p className="text-sm uppercase tracking-wide text-violet-400">
        Pantalla provisional
      </p>
      <h1 className="mt-2 text-3xl font-semibold text-zinc-100">{title}</h1>
      <p className="mt-4 text-zinc-400">{description}</p>
      {children}
    </main>
  )
}
