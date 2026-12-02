export type EventStatus = 'DRAFT' | 'PUBLISHED'

export interface EventStateResponse {
  state_key: string
  acronym: string
  name: string
}

export interface EventCityResponse {
  city_key: string
  name: string
  state: EventStateResponse
}

export interface CreateEventRequest {
  name: string
  description: string
  venue_name: string
  address: string
  city_key: string
  cover_image_url: string
  starts_at: string
  gates_open_at?: string
  sales_open_at: string
}

export type UpdateEventRequest = CreateEventRequest

export interface GetEventResponse {
  event_key: string
  organization_key: string
  name: string
  description: string
  venue_name: string
  address: string
  cover_image_url: string
  starts_at: string
  gates_open_at: string | null
  sales_open_at: string
  event_status: EventStatus
  city: EventCityResponse
  created_at: string
  updated_at: string
}

export type CreateEventResponse = Omit<GetEventResponse, 'created_at' | 'updated_at'>

export type UpdateEventResponse = Omit<GetEventResponse, 'created_at' | 'updated_at'>

export interface ListEventsParams {
  event_status?: EventStatus
  name?: string
  page: number
  page_size: number
}

export interface ListEventsResponse {
  event_key: string
  name: string
  venue_name: string
  cover_image_url: string
  starts_at: string
  sales_open_at: string
  event_status: EventStatus
  city: EventCityResponse
  created_at: string
  updated_at: string
}
