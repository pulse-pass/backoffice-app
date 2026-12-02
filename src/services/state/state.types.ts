export interface ListStatesParams {
  page: number
  page_size: number
}

export interface ListStatesResponse {
  state_key: string
  acronym: string
  name: string
}
