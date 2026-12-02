import type { PaginatedResponse } from '../api/api.types'
import { BaseApi } from '../api/base.api'
import type {
  CreateEventRequest,
  CreateEventResponse,
  GetEventResponse,
  ListEventsParams,
  ListEventsResponse,
  UpdateEventRequest,
  UpdateEventResponse,
} from './event.types'

export class EventApi extends BaseApi {
  async createEvent(organizationKey: string, data: CreateEventRequest): Promise<CreateEventResponse> {
    return await this.post<CreateEventResponse>(`/organizations/${organizationKey}/events`, data)
  }

  async updateEvent(
    organizationKey: string,
    eventKey: string,
    data: UpdateEventRequest,
  ): Promise<UpdateEventResponse> {
    return await this.put<UpdateEventResponse>(`/organizations/${organizationKey}/events/${eventKey}`, data)
  }

  async getEvent(organizationKey: string, eventKey: string): Promise<GetEventResponse> {
    return await this.get<GetEventResponse>(`/organizations/${organizationKey}/events/${eventKey}`)
  }

  async listEvents(
    organizationKey: string,
    params: ListEventsParams,
  ): Promise<PaginatedResponse<ListEventsResponse>> {
    return await this.get<PaginatedResponse<ListEventsResponse>>(
      `/organizations/${organizationKey}/events`,
      params,
    )
  }
}

export const eventApi = new EventApi()
