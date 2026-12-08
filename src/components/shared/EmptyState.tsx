import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

type EmptyStateAction =
  { label: string; to: string } | { label: string; onClick: () => void }

type EmptyStateProps = {
  icon: LucideIcon
  title: string
  description: string
  action: EmptyStateAction
  iconClassName?: string
}

const actionClassName =
  'mt-6 inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-background transition-colors duration-150 hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary'

export default function EmptyState({
  icon: Icon,
  title,
  description,
  action,
  iconClassName,
}: EmptyStateProps) {
  const isLink = 'to' in action

  return (
    <div className="mt-8 rounded-lg border border-dashed border-border bg-surface px-6 py-16 text-center">
      <span
        aria-hidden="true"
        className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary"
      >
        <Icon size={24} className={iconClassName} />
      </span>
      <h2 className="mt-5 text-lg font-semibold text-text-primary">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-text-secondary">
        {description}
      </p>
      {isLink ? (
        <Link to={action.to} className={actionClassName}>
          {action.label}
        </Link>
      ) : (
        <button
          type="button"
          onClick={action.onClick}
          className={actionClassName}
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
