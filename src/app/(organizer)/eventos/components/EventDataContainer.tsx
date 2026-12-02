'use client'

import { observer } from 'mobx-react-lite'
import { useRouter } from 'next/navigation'
import { type SubmitEvent, useCallback, useEffect, useRef, useState } from 'react'

import type { ComboboxFieldItem } from '@/components/ComboboxField'
import { toast } from '@/lib/toast'
import type { PaginatedResponse } from '@/services/api/api.types'
import { getApiErrorMessage, isExpectedApiError } from '@/services/api/api-error.handlers'
import { eventApi } from '@/services/event/event.api'
import { EVENT_ERRORS } from '@/services/event/event.errors'
import { getCoverPreviewUrl, getSaveEventFormData } from '@/services/event/event.handlers'
import type { CreateEventResponse, GetEventResponse } from '@/services/event/event.types'
import { saveEventForm } from '@/services/event/forms/save-event.form'
import type { SaveEventFieldKey, SaveEventFormData } from '@/services/event/forms/save-event.form.types'
import { stateApi } from '@/services/state/state.api'
import type { ListStatesResponse } from '@/services/state/state.types'
import { stateCityApi } from '@/services/state-city/state-city.api'
import type { ListStateCitiesResponse } from '@/services/state-city/state-city.types'
import { organizationStore } from '@/stores/organization.store'
import { formatTime } from '@/utils/date.handlers'

import type { EventDataState, FieldElement } from './event-data.types'
import { EventDataView } from './EventDataView'

interface EventDataContainerProps {
  eventKey?: string
}

const CITIES_PAGE_SIZE = 20
const CITY_SEARCH_DELAY_MS = 300
const EVENTS_PATH = '/eventos'
const STATES_PAGE_SIZE = 30

const getInitialState = (isEditing: boolean): EventDataState => ({
  form: { data: saveEventForm.initialData, errors: {}, touched: {} },
  submission: { isSubmitting: false },
  event: { isLoading: isEditing, hasError: false, title: null, savedAt: null },
  states: { items: [], isLoading: true, hasError: false },
  cities: { items: [], selected: null, input: '', isLoading: false },
})

export const EventDataContainer = observer(function EventDataContainer({
  eventKey,
}: EventDataContainerProps) {
  const router = useRouter()
  const organizationKey = organizationStore.organization?.organization_key ?? ''
  const isEditing = eventKey !== undefined
  const [state, setState] = useState<EventDataState>(() => getInitialState(isEditing))
  const fieldRefs = useRef<Partial<Record<SaveEventFieldKey, FieldElement | null>>>({})
  const isSubmittingRef = useRef(false)
  const eventKeyRef = useRef(eventKey)
  const organizationKeyRef = useRef(organizationKey)
  const formDataRef = useRef<SaveEventFormData>(saveEventForm.initialData)
  const selectedCityRef = useRef<ComboboxFieldItem | null>(null)
  const citySearchTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const citySearchIdRef = useRef(0)
  const eventRequestIdRef = useRef(0)
  const statesRequestIdRef = useRef(0)
  const submitRequestIdRef = useRef(0)

  useEffect(() => {
    eventKeyRef.current = eventKey
    organizationKeyRef.current = organizationKey
  })

  const registerField = (key: SaveEventFieldKey) => (element: FieldElement | null) => {
    fieldRefs.current[key] = element
  }

  const focusField = (key: SaveEventFieldKey) => {
    fieldRefs.current[key]?.focus()
  }

  const invalidateRequests = useCallback(() => {
    eventRequestIdRef.current += 1
    statesRequestIdRef.current += 1
    submitRequestIdRef.current += 1
    citySearchIdRef.current += 1
    clearTimeout(citySearchTimerRef.current)
  }, [])

  const searchCities = useCallback((stateKey: string, name: string, delay: number) => {
    clearTimeout(citySearchTimerRef.current)
    const searchId = ++citySearchIdRef.current
    if (!stateKey) {
      setState((current) => ({ ...current, cities: { ...current.cities, items: [], isLoading: false } }))
      return
    }
    setState((current) => ({ ...current, cities: { ...current.cities, isLoading: true } }))
    const run = async () => {
      let response: PaginatedResponse<ListStateCitiesResponse>
      try {
        response = await stateCityApi.listStateCities(stateKey, {
          name: name.trim() || undefined,
          page: 1,
          page_size: CITIES_PAGE_SIZE,
        })
      } catch (error) {
        if (searchId !== citySearchIdRef.current) return
        setState((current) => ({ ...current, cities: { ...current.cities, items: [], isLoading: false } }))
        toast.error(getApiErrorMessage(error))
        return
      }
      if (searchId !== citySearchIdRef.current) return
      const items = response.data.map((city) => ({ value: city.city_key, label: city.name }))
      setState((current) => ({ ...current, cities: { ...current.cities, items, isLoading: false } }))
    }
    citySearchTimerRef.current = setTimeout(run, delay)
  }, [])

  const loadStates = useCallback(async () => {
    const requestId = ++statesRequestIdRef.current
    let response: PaginatedResponse<ListStatesResponse>
    try {
      response = await stateApi.listStates({ page: 1, page_size: STATES_PAGE_SIZE })
    } catch (error) {
      if (requestId !== statesRequestIdRef.current) return
      toast.error(getApiErrorMessage(error))
      setState((current) => ({ ...current, states: { items: [], isLoading: false, hasError: true } }))
      return
    }
    if (requestId !== statesRequestIdRef.current) return
    setState((current) => ({
      ...current,
      states: { items: response.data, isLoading: false, hasError: false },
    }))
  }, [])

  const loadEvent = useCallback(async () => {
    if (!eventKeyRef.current || !organizationKeyRef.current) return
    const requestId = ++eventRequestIdRef.current
    let event: GetEventResponse
    try {
      event = await eventApi.getEvent(organizationKeyRef.current, eventKeyRef.current)
    } catch (error) {
      if (requestId !== eventRequestIdRef.current) return
      toast.error(getApiErrorMessage(error))
      if (isExpectedApiError(error, EVENT_ERRORS.getEvent.notFound)) {
        router.replace(EVENTS_PATH)
        return
      }
      setState((current) => ({ ...current, event: { ...current.event, isLoading: false, hasError: true } }))
      return
    }
    if (requestId !== eventRequestIdRef.current) return
    const data = getSaveEventFormData(event)
    const selected = { value: event.city.city_key, label: event.city.name }
    formDataRef.current = data
    selectedCityRef.current = selected
    setState((current) => ({
      ...current,
      form: { data, errors: {}, touched: {} },
      event: { isLoading: false, hasError: false, title: event.name, savedAt: formatTime(event.updated_at) },
      cities: { ...current.cities, selected, input: selected.label },
    }))
    searchCities(data.event.state_key, selected.label, 0)
  }, [router, searchCities])

  useEffect(() => {
    void loadStates()
    return invalidateRequests
  }, [loadStates, invalidateRequests])

  useEffect(() => {
    void loadEvent()
    return invalidateRequests
  }, [loadEvent, invalidateRequests])

  const handleRetryStates = () => {
    setState((current) => ({ ...current, states: { ...current.states, isLoading: true } }))
    void loadStates()
  }

  const handleRetryLoad = () => {
    if (state.states.hasError) handleRetryStates()
    setState((current) => ({ ...current, event: { ...current.event, isLoading: true } }))
    void loadEvent()
  }

  const setSubmitting = (isSubmitting: boolean) => {
    isSubmittingRef.current = isSubmitting
    setState((current) => ({ ...current, submission: { isSubmitting } }))
  }

  const updateField = (key: SaveEventFieldKey, value: string) => {
    const data = saveEventForm.update(formDataRef.current, key, value)
    formDataRef.current = data
    setState((current) => ({
      ...current,
      form: {
        data,
        errors: { ...current.form.errors, [key]: undefined },
        touched: { ...current.form.touched, [key]: true },
      },
    }))
  }

  const handleChange = (key: SaveEventFieldKey, value: string) => {
    updateField(key, value)
    if (key !== 'event.state_key') return
    selectedCityRef.current = null
    setState((current) => ({
      ...current,
      form: { ...current.form, errors: { ...current.form.errors, 'event.city_key': undefined } },
      cities: { ...current.cities, selected: null, input: '', items: [] },
    }))
    searchCities(value, '', 0)
  }

  const handleCityInputChange = (value: string) => {
    setState((current) => ({ ...current, cities: { ...current.cities, input: value } }))
    const selected = selectedCityRef.current
    if (selected && value === selected.label) return
    if (selected) {
      selectedCityRef.current = null
      updateField('event.city_key', '')
      setState((current) => ({ ...current, cities: { ...current.cities, selected: null } }))
    }
    searchCities(formDataRef.current.event.state_key, value, CITY_SEARCH_DELAY_MS)
  }

  const handleCitySelect = (item: ComboboxFieldItem | null) => {
    selectedCityRef.current = item
    updateField('event.city_key', item?.value ?? '')
    setState((current) => ({
      ...current,
      cities: { ...current.cities, selected: item, input: item?.label ?? current.cities.input },
    }))
  }

  const handleBlur = (key: SaveEventFieldKey) => {
    if (!state.form.touched[key]) return
    const message = saveEventForm.validateField(formDataRef.current, key)
    setState((current) => ({
      ...current,
      form: { ...current.form, errors: { ...current.form.errors, [key]: message } },
    }))
  }

  const validateForm = (data: SaveEventFormData): boolean => {
    const nextErrors = saveEventForm.validate(data)
    setState((current) => ({
      ...current,
      form: {
        ...current.form,
        errors: nextErrors,
        touched: Object.fromEntries(saveEventForm.fields.map((key) => [key, true])),
      },
    }))
    const firstInvalid = saveEventForm.fields.find((key) => nextErrors[key])
    if (firstInvalid) focusField(firstInvalid)
    return !firstInvalid
  }

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (isSubmittingRef.current || !organizationKey) return
    if (!validateForm(formDataRef.current)) return

    setSubmitting(true)
    const requestId = ++submitRequestIdRef.current
    const request = saveEventForm.toRequest(formDataRef.current)
    let saved: CreateEventResponse
    try {
      saved = eventKey
        ? await eventApi.updateEvent(organizationKey, eventKey, request)
        : await eventApi.createEvent(organizationKey, request)
    } catch (error) {
      if (requestId !== submitRequestIdRef.current) return
      toast.error(getApiErrorMessage(error))
      setSubmitting(false)
      if (isExpectedApiError(error, EVENT_ERRORS.updateEvent.notFound)) router.replace(EVENTS_PATH)
      return
    }
    if (requestId !== submitRequestIdRef.current) return
    if (!eventKey) {
      toast.success('Rascunho criado.')
      router.replace(`${EVENTS_PATH}/${saved.event_key}`)
      return
    }
    toast.success('Rascunho salvo.')
    setState((current) => ({
      ...current,
      submission: { isSubmitting: false },
      event: { ...current.event, title: saved.name, savedAt: formatTime(new Date().toISOString()) },
    }))
    isSubmittingRef.current = false
  }

  const coverImageUrl = state.form.data.event.cover_image_url
  const coverPreviewUrl = getCoverPreviewUrl(coverImageUrl)

  return (
    <EventDataView
      isEditing={isEditing}
      isLoading={state.event.isLoading}
      hasLoadError={state.event.hasError}
      title={state.event.title}
      savedAt={state.event.savedAt}
      formData={state.form.data}
      errors={state.form.errors}
      isSubmitting={state.submission.isSubmitting}
      states={state.states}
      cities={state.cities}
      coverPreviewUrl={coverPreviewUrl}
      onRetryLoad={handleRetryLoad}
      onRetryStates={handleRetryStates}
      onChange={handleChange}
      onBlur={handleBlur}
      onCityInputChange={handleCityInputChange}
      onCitySelect={handleCitySelect}
      registerField={registerField}
      onSubmit={handleSubmit}
    />
  )
})
