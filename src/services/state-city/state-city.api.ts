import type { PaginatedResponse } from '../api/api.types'
import { BaseApi } from '../api/base.api'
import type { ListStateCitiesParams, ListStateCitiesResponse } from './state-city.types'

export class StateCityApi extends BaseApi {
  async listStateCities(
    stateKey: string,
    params: ListStateCitiesParams,
  ): Promise<PaginatedResponse<ListStateCitiesResponse>> {
    return await this.get<PaginatedResponse<ListStateCitiesResponse>>(`/states/${stateKey}/cities`, params)
  }
}

export const stateCityApi = new StateCityApi()
