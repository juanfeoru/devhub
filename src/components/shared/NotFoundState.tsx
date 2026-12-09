import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

type NotFoundStateProps = {
  title: string
  description: string
  to: string
  linkLabel: string
}

export default function NotFoundState({
  title,
  description,
  to,
  linkLabel,
}: NotFoundStateProps) {
  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-8 lg:px-10 lg:py-10">
      <h1 className="text-2xl font-semibold text-text-primary md:text-3xl">
        {title}
      </h1>
      <p className="mt-3 text-text-secondary">{description}</p>
      <Link
        to={to}
        className="mt-6 inline-flex items-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-medium text-text-primary transition-colors duration-150 hover:border-primary/40 hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      >
        <ArrowLeft size={16} aria-hidden="true" />
        {linkLabel}
      </Link>
    </div>
  )
}
