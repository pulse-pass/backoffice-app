import { Button } from '@/components/Button'
import { EmptyState } from '@/components/EmptyState'
import { EventRow } from '@/components/EventRow'
import { formatEventDate, formatEventDateTime } from '@/services/event/event.handlers'
import type { ListEventsResponse } from '@/services/event/event.types'
import { classNames } from '@/utils/class-name.handlers'

import type { EventsTab } from '../page.types'

interface EventListProps {
  tab: EventsTab
  items: ListEventsResponse[]
  isLoading: boolean
  isLoadingMore: boolean
  hasError: boolean
  hasMore: boolean
  onLoadMore: () => void
  onRetry: () => void
}

export function EventList({
  tab,
  items,
  isLoading,
  isLoadingMore,
  hasError,
  hasMore,
  onLoadMore,
  onRetry,
}: EventListProps) {
  if (isLoading && items.length === 0) {
    return (
      <div role="status" className="sr-only">
        Carregando
      </div>
    )
  }

  if (hasError) {
    return (
      <EmptyState
        title="Não foi possível carregar os eventos."
        message="Confira a conexão e tente de novo."
        action={
          <Button variant="dark" size="s" onClick={onRetry}>
            Tentar de novo
          </Button>
        }
      />
    )
  }

  if (items.length === 0) {
    if (tab === 'PUBLISHED') return <EmptyState message="Nenhum evento publicado." />
    if (tab === 'DRAFT') return <EmptyState message="Nenhum rascunho." />
    return (
      <EmptyState
        title="Nenhum evento por aqui ainda."
        message="Crie o primeiro evento e salve como rascunho."
        action={
          <Button variant="dark" size="s" href="/eventos/novo">
            Novo evento
          </Button>
        }
      />
    )
  }

  return (
    <div className="flex flex-col gap-md">
      <ul
        role="list"
        aria-busy={isLoading || undefined}
        inert={isLoading}
        className={classNames('flex flex-col gap-md', isLoading && 'opacity-60')}
      >
        {items.map((event) => (
          <li key={event.event_key}>
            <EventRow
              coverImageUrl={event.cover_image_url}
              dateLabel={formatEventDate(event.starts_at)}
              name={event.name}
              location={`${event.venue_name} · ${event.city.name}`}
              status={event.event_status}
              salesLabel={
                event.event_status === 'DRAFT'
                  ? `Vendas abrem em ${formatEventDateTime(event.sales_open_at)}`
                  : undefined
              }
              href={event.event_status === 'DRAFT' ? `/eventos/${event.event_key}` : undefined}
            />
          </li>
        ))}
      </ul>
      {hasMore && (
        <Button
          variant="outline"
          loading={isLoadingMore}
          loadingLabel="Carregando"
          disabled={isLoading}
          onClick={onLoadMore}
          className="w-full"
        >
          Carregar mais
        </Button>
      )}
    </div>
  )
}
