import { formatDate, formatDateInputValue, formatTime, getDateParts } from '@/utils/date.handlers'

import type { GetEventResponse } from './event.types'
import type { SaveEventFormData } from './forms/save-event.form.types'

export const getSaveEventFormData = (event: GetEventResponse): SaveEventFormData => ({
  event: {
    name: event.name,
    description: event.description,
    venue_name: event.venue_name,
    state_key: event.city.state.state_key,
    city_key: event.city.city_key,
    address: event.address,
    cover_image_url: event.cover_image_url,
  },
  schedule: {
    date: formatDateInputValue(event.starts_at),
    time: formatTime(event.starts_at),
    gates_time: event.gates_open_at ? formatTime(event.gates_open_at) : '',
  },
  sales: {
    date: formatDateInputValue(event.sales_open_at),
    time: formatTime(event.sales_open_at),
  },
})

export const formatEventDate = (value: string): string => {
  const { weekday, day, month, year, hour, minute } = getDateParts(value)
  const hours = minute === '00' ? `${hour}H` : `${hour}H${minute}`
  return `${weekday?.replace('.', '').toUpperCase()} ${day}.${month}.${year} · ${hours}`
}

export const formatEventDateTime = (value: string): string => `${formatDate(value)} · ${formatTime(value)}`

export const getCoverPreviewUrl = (value: string): string => {
  const trimmed = value.trim()
  let url: URL
  try {
    url = new URL(trimmed)
  } catch {
    return ''
  }
  const isWeb = url.protocol === 'http:' || url.protocol === 'https:'
  return isWeb && url.hostname.includes('.') ? trimmed : ''
}
