import { Button } from '@/components/Button'
import { PageHeader } from '@/components/PageHeader'
import { Tabs } from '@/components/Tabs'

import { EventList } from './components/EventList'
import type { EventsTab, PageViewProps } from './page.types'

const TABS_ID = 'events'

export function PageView({
  organizationName,
  filters,
  list,
  onTabChange,
  onLoadMore,
  onRetryList,
}: PageViewProps) {
  const tabOptions: Array<{ value: EventsTab; label: string }> = [
    { value: 'ALL', label: 'Todos' },
    { value: 'PUBLISHED', label: 'Publicados' },
    { value: 'DRAFT', label: 'Rascunhos' },
  ]

  return (
    <div className="flex flex-col gap-xl">
      <div role="status" className="sr-only">
        {list.announcement}
      </div>
      <div className="flex flex-col gap-lg md:flex-row md:items-end md:justify-between">
        <PageHeader eyebrow={organizationName} title="Eventos" />
        <Button href="/eventos/novo" className="w-full md:w-auto">
          Novo evento +
        </Button>
      </div>
      <Tabs
        id={TABS_ID}
        label="Situação do evento"
        options={tabOptions}
        value={filters.tab}
        className="border-b border-border-subtle"
        onChange={onTabChange}
      />
      <div id={`${TABS_ID}-panel`} role="tabpanel" aria-labelledby={`${TABS_ID}-tab-${filters.tab}`}>
        <EventList
          tab={filters.tab}
          items={list.items}
          isLoading={list.isLoading}
          isLoadingMore={list.isLoadingMore}
          hasError={list.hasError}
          hasMore={list.hasMore}
          onLoadMore={onLoadMore}
          onRetry={onRetryList}
        />
      </div>
      <p className="body-s border-l-2 border-ink pl-md text-text-secondary">
        Só eventos publicados aparecem no catálogo do PulsePass. Para publicar, o evento precisa de pelo menos
        um setor com um lote.
      </p>
    </div>
  )
}
