import type { SubmitEvent } from 'react'

import type { ComboboxFieldItem } from '@/components/ComboboxField'
import type {
  SaveEventFieldErrors,
  SaveEventFieldKey,
  SaveEventFormData,
} from '@/services/event/forms/save-event.form.types'
import type { ListStatesResponse } from '@/services/state/state.types'

export type FieldElement = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement

export interface EventDataCities {
  items: ComboboxFieldItem[]
  selected: ComboboxFieldItem | null
  input: string
  isLoading: boolean
}

export interface EventDataStates {
  items: ListStatesResponse[]
  isLoading: boolean
  hasError: boolean
}

export interface EventDataState {
  form: {
    data: SaveEventFormData
    errors: SaveEventFieldErrors
    touched: Partial<Record<SaveEventFieldKey, boolean>>
  }
  submission: {
    isSubmitting: boolean
  }
  event: {
    isLoading: boolean
    hasError: boolean
    title: string | null
    savedAt: string | null
  }
  states: EventDataStates
  cities: EventDataCities
}

export interface EventDataViewProps {
  isEditing: boolean
  isLoading: boolean
  hasLoadError: boolean
  title: string | null
  savedAt: string | null
  formData: SaveEventFormData
  errors: SaveEventFieldErrors
  isSubmitting: boolean
  states: EventDataStates
  cities: EventDataCities
  coverPreviewUrl: string
  onRetryLoad: () => void
  onRetryStates: () => void
  onChange: (key: SaveEventFieldKey, value: string) => void
  onBlur: (key: SaveEventFieldKey) => void
  onCityInputChange: (value: string) => void
  onCitySelect: (item: ComboboxFieldItem | null) => void
  registerField: (key: SaveEventFieldKey) => (element: FieldElement | null) => void
  onSubmit: (event: SubmitEvent<HTMLFormElement>) => void
}

export interface EventSectionProps<T> {
  values: T
  errors: SaveEventFieldErrors
  onChange: (key: SaveEventFieldKey, value: string) => void
  onBlur: (key: SaveEventFieldKey) => void
  registerField: (key: SaveEventFieldKey) => (element: FieldElement | null) => void
}
