import type { EventStatus, ListEventsResponse } from '@/services/event/event.types'

export type EventsTab = 'ALL' | EventStatus

export interface EventsPageState {
  filters: {
    tab: EventsTab
  }
  list: {
    items: ListEventsResponse[]
    page: number
    hasMore: boolean
    isLoading: boolean
    isLoadingMore: boolean
    hasError: boolean
    announcement: string
  }
}

export interface PageViewProps {
  organizationName: string
  filters: EventsPageState['filters']
  list: EventsPageState['list']
  onTabChange: (tab: EventsTab) => void
  onLoadMore: () => void
  onRetryList: () => void
}
