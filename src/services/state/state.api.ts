import type { PaginatedResponse } from '../api/api.types'
import { BaseApi } from '../api/base.api'
import type { ListStatesParams, ListStatesResponse } from './state.types'

export class StateApi extends BaseApi {
  async listStates(params: ListStatesParams): Promise<PaginatedResponse<ListStatesResponse>> {
    return await this.get<PaginatedResponse<ListStatesResponse>>('/states', params)
  }
}

export const stateApi = new StateApi()
