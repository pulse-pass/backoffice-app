import { classNames } from '@/utils/class-name.handlers'

export type EventStatusBadgeStatus = 'DRAFT' | 'PUBLISHED'

interface EventStatusBadgeProps {
  status: EventStatusBadgeStatus
  className?: string
}

interface BadgeDefinition {
  label: string
  classes: string
  hasDot: boolean
}

const STATUSES: Record<EventStatusBadgeStatus, BadgeDefinition> = {
  DRAFT: {
    label: 'Rascunho',
    classes: 'border border-dashed border-border-strong bg-fill-subtle text-text-primary',
    hasDot: false,
  },
  PUBLISHED: {
    label: 'Publicado',
    classes: 'bg-bg-inverse text-text-inverse',
    hasDot: true,
  },
}

export function EventStatusBadge({ status, className }: EventStatusBadgeProps) {
  const badge = STATUSES[status]

  return (
    <span
      className={classNames(
        'mono-eyebrow flex w-fit items-center gap-xs rounded-sm px-xs py-2xs',
        badge.classes,
        className,
      )}
    >
      {badge.hasDot && (
        <span className="block size-2 shrink-0 rounded-full bg-text-inverse" aria-hidden="true" />
      )}
      {badge.label}
    </span>
  )
}
