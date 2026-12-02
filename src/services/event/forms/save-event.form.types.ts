import type { FieldErrors } from '@/utils/form.handlers'

export type EventFormData = {
  name: string
  description: string
  venue_name: string
  state_key: string
  city_key: string
  address: string
  cover_image_url: string
}

export type ScheduleFormData = {
  date: string
  time: string
  gates_time: string
}

export type SalesFormData = {
  date: string
  time: string
}

export type SaveEventFormData = {
  event: EventFormData
  schedule: ScheduleFormData
  sales: SalesFormData
}

export type SaveEventFormSection = keyof SaveEventFormData

export type SaveEventFieldKey =
  `event.${keyof EventFormData}` | `schedule.${keyof ScheduleFormData}` | `sales.${keyof SalesFormData}`

export type SaveEventFieldErrors = FieldErrors<SaveEventFieldKey>
