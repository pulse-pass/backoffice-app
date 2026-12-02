import type { ExpectedApiError } from './api-error.types'

export const EVENT_SERVICE_ERRORS = {
  eventNotFound: { status: 404, code: 'EVT00003' },
} satisfies Record<string, ExpectedApiError>
