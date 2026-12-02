'use client'

import { useState } from 'react'

import { classNames } from '@/utils/class-name.handlers'

import { Button } from './Button'
import { EventStatusBadge, type EventStatusBadgeStatus } from './EventStatusBadge'

interface EventRowProps {
  coverImageUrl: string
  dateLabel: string
  name: string
  location: string
  status: EventStatusBadgeStatus
  salesLabel?: string
  href?: string
  className?: string
}

interface EventCoverProps {
  url: string
}

function EventCover({ url }: EventCoverProps) {
  const [hasFailed, setHasFailed] = useState(false)

  return (
    <div className="col-start-1 row-start-1 h-20 w-30 shrink-0 overflow-hidden rounded-sm bg-fill-subtle xl:row-span-2">
      {!hasFailed && (
        <img
          src={url}
          alt=""
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          className="size-full object-cover"
          onError={() => setHasFailed(true)}
        />
      )}
    </div>
  )
}

export function EventRow({
  coverImageUrl,
  dateLabel,
  name,
  location,
  status,
  salesLabel,
  href,
  className,
}: EventRowProps) {
  return (
    <article
      className={classNames(
        'grid grid-cols-[120px_minmax(0,1fr)] gap-x-md gap-y-md rounded-sm border border-border-subtle bg-bg-surface p-md',
        'xl:grid-cols-[120px_minmax(0,1fr)_auto_auto] xl:gap-x-lg xl:gap-y-xs',
        className,
      )}
    >
      <EventCover key={coverImageUrl} url={coverImageUrl} />
      <div className="col-start-2 row-start-1 flex min-w-0 flex-col gap-2xs xl:row-span-2 xl:self-center">
        <p className="mono-eyebrow text-text-secondary">{dateLabel}</p>
        <h2 className="title-m line-clamp-2 break-words text-text-primary">{name}</h2>
        <p className="body-s line-clamp-2 break-words text-text-secondary">{location}</p>
      </div>
      {salesLabel && (
        <p className="mono-s col-span-2 row-start-2 break-words text-text-secondary xl:col-span-1 xl:col-start-3 xl:self-start">
          {salesLabel}
        </p>
      )}
      <EventStatusBadge
        status={status}
        className="col-start-1 row-start-3 self-center xl:col-start-3 xl:row-start-1 xl:self-end"
      />
      {href && (
        <Button
          href={href}
          variant="dark"
          size="s"
          className="col-start-2 row-start-3 justify-self-end xl:col-start-4 xl:row-span-2 xl:row-start-1 xl:self-center"
        >
          Continuar edição
          <span className="sr-only"> de {name}</span>
          <svg
            viewBox="0 0 16 16"
            className="size-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M3 8h10M9 4l4 4-4 4" />
          </svg>
        </Button>
      )}
    </article>
  )
}
