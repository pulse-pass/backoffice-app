import type { ExpectedApiError } from '@/services/api/api-error.types'
import { EVENT_SERVICE_ERRORS } from '@/services/api/event.errors'

export const EVENT_ERRORS = {
  getEvent: {
    notFound: [EVENT_SERVICE_ERRORS.eventNotFound],
  },
  updateEvent: {
    notFound: [EVENT_SERVICE_ERRORS.eventNotFound],
  },
} satisfies Record<string, Record<string, ExpectedApiError[]>>
