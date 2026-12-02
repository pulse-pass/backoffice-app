export interface ListStateCitiesParams {
  name?: string
  page: number
  page_size: number
}

export interface ListStateCitiesResponse {
  city_key: string
  name: string
}
