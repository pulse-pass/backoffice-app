'use client'

import { observer } from 'mobx-react-lite'
import { useCallback, useEffect, useRef, useState } from 'react'

import { toast } from '@/lib/toast'
import type { PaginatedResponse } from '@/services/api/api.types'
import { getApiErrorMessage } from '@/services/api/api-error.handlers'
import { eventApi } from '@/services/event/event.api'
import type { ListEventsResponse } from '@/services/event/event.types'
import { organizationStore } from '@/stores/organization.store'

import type { EventsPageState, EventsTab } from './page.types'
import { PageView } from './PageView'

const INITIAL_STATE: EventsPageState = {
  filters: { tab: 'ALL' },
  list: {
    items: [],
    page: 1,
    hasMore: false,
    isLoading: true,
    isLoadingMore: false,
    hasError: false,
    announcement: '',
  },
}
const PAGE_SIZE = 30

const getListAnnouncement = (count: number, isFirstPage: boolean): string => {
  if (isFirstPage) {
    if (count === 0) return 'Nenhum evento encontrado'
    return count === 1 ? '1 evento' : `${count} eventos`
  }
  if (count === 0) return ''
  return count === 1 ? 'Mais 1 evento carregado' : `Mais ${count} eventos carregados`
}

const EventsPage = observer(function EventsPage() {
  const [state, setState] = useState<EventsPageState>(INITIAL_STATE)
  const requestIdRef = useRef(0)
  const organizationKeyRef = useRef('')

  const organizationKey = organizationStore.organization?.organization_key ?? ''
  const organizationName = organizationStore.organization?.name ?? ''

  useEffect(() => {
    organizationKeyRef.current = organizationKey
  })

  const invalidateRequests = useCallback(() => {
    requestIdRef.current += 1
  }, [])

  const loadList = useCallback(async (tab: EventsTab, page: number) => {
    const requestId = ++requestIdRef.current
    const isFirstPage = page === 1
    let response: PaginatedResponse<ListEventsResponse>
    try {
      response = await eventApi.listEvents(organizationKeyRef.current, {
        ...(tab === 'ALL' ? {} : { event_status: tab }),
        page,
        page_size: PAGE_SIZE,
      })
    } catch (error) {
      if (requestId !== requestIdRef.current) return
      toast.error(getApiErrorMessage(error))
      setState((current) => ({
        ...current,
        list: { ...current.list, isLoading: false, isLoadingMore: false, hasError: isFirstPage },
      }))
      return
    }
    if (requestId !== requestIdRef.current) return
    setState((current) => {
      const knownKeys = new Set(current.list.items.map((item) => item.event_key))
      const newItems = isFirstPage
        ? response.data
        : response.data.filter((item) => !knownKeys.has(item.event_key))
      return {
        ...current,
        list: {
          items: isFirstPage ? newItems : [...current.list.items, ...newItems],
          page,
          hasMore: response.data.length === PAGE_SIZE,
          isLoading: false,
          isLoadingMore: false,
          hasError: false,
          announcement: getListAnnouncement(newItems.length, isFirstPage),
        },
      }
    })
  }, [])

  const requestList = (tab: EventsTab, page: number) => {
    setState((current) => ({
      ...current,
      list:
        page === 1
          ? { ...current.list, isLoading: true, hasError: false, announcement: '' }
          : { ...current.list, isLoadingMore: true, announcement: '' },
    }))
    return loadList(tab, page)
  }

  useEffect(() => {
    void loadList(INITIAL_STATE.filters.tab, 1)
    return invalidateRequests
  }, [loadList, invalidateRequests])

  const handleTabChange = (tab: EventsTab) => {
    if (tab === state.filters.tab) return
    setState((current) => ({ ...current, filters: { tab } }))
    void requestList(tab, 1)
  }

  const handleLoadMore = () => requestList(state.filters.tab, state.list.page + 1)

  const handleRetryList = () => requestList(state.filters.tab, 1)

  return (
    <PageView
      organizationName={organizationName}
      filters={state.filters}
      list={state.list}
      onTabChange={handleTabChange}
      onLoadMore={handleLoadMore}
      onRetryList={handleRetryList}
    />
  )
})

export default EventsPage
