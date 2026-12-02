import {
  formatDateInput,
  formatSaoPauloIso,
  formatTimeInput,
  isValidDateInput,
  isValidTimeInput,
} from '@/utils/date.handlers'
import { type FieldRule, type Form, maxLength, required, valid, validateValue } from '@/utils/form.handlers'

import type { CreateEventRequest } from '../event.types'
import type { SaveEventFieldKey, SaveEventFormData, SaveEventFormSection } from './save-event.form.types'

type DataRule = (data: SaveEventFormData) => string | undefined

const COVER_IMAGE_URL_PATTERN = /^https?:\/\/\S+$/
const MAX_ADDRESS_LENGTH = 255
const MAX_COVER_IMAGE_URL_LENGTH = 2048
export const MAX_DESCRIPTION_LENGTH = 600
const MAX_NAME_LENGTH = 120
const MAX_VENUE_NAME_LENGTH = 255

const isOptionalTime = (value: string): boolean => !value || isValidTimeInput(value)

const isCoverImageUrl = (value: string): boolean => COVER_IMAGE_URL_PATTERN.test(value.trim())

const RULES: Record<SaveEventFieldKey, FieldRule[]> = {
  'event.name': [
    required('Informe o nome do evento.'),
    maxLength(MAX_NAME_LENGTH, 'O nome deve ter até 120 caracteres.'),
  ],
  'event.description': [
    required('Informe a descrição.'),
    maxLength(MAX_DESCRIPTION_LENGTH, 'A descrição deve ter até 600 caracteres.'),
  ],
  'schedule.date': [
    required('Informe a data do evento.'),
    valid(isValidDateInput, 'Informe uma data válida.'),
  ],
  'schedule.time': [
    required('Informe o horário do evento.'),
    valid(isValidTimeInput, 'Informe um horário válido.'),
  ],
  'schedule.gates_time': [valid(isOptionalTime, 'Informe um horário válido.')],
  'event.venue_name': [
    required('Informe o local.'),
    maxLength(MAX_VENUE_NAME_LENGTH, 'O local deve ter até 255 caracteres.'),
  ],
  'event.state_key': [required('Selecione o estado.')],
  'event.city_key': [required('Selecione a cidade.')],
  'event.address': [
    required('Informe o endereço.'),
    maxLength(MAX_ADDRESS_LENGTH, 'O endereço deve ter até 255 caracteres.'),
  ],
  'sales.date': [
    required('Informe a data de abertura.'),
    valid(isValidDateInput, 'Informe uma data válida.'),
  ],
  'sales.time': [
    required('Informe o horário de abertura.'),
    valid(isValidTimeInput, 'Informe um horário válido.'),
  ],
  'event.cover_image_url': [
    required('Informe o endereço da imagem.'),
    maxLength(MAX_COVER_IMAGE_URL_LENGTH, 'O endereço da imagem deve ter até 2048 caracteres.'),
    valid(isCoverImageUrl, 'Informe um endereço que comece com http:// ou https://.'),
  ],
}

const MASKS: Partial<Record<SaveEventFieldKey, (value: string) => string>> = {
  'schedule.date': formatDateInput,
  'schedule.time': formatTimeInput,
  'schedule.gates_time': formatTimeInput,
  'sales.date': formatDateInput,
  'sales.time': formatTimeInput,
}

const getInstant = (date: string, time: string): number | undefined =>
  isValidDateInput(date) && isValidTimeInput(time) ? Date.parse(formatSaoPauloIso(date, time)) : undefined

const getStartsAt = (data: SaveEventFormData): number | undefined =>
  getInstant(data.schedule.date, data.schedule.time)

const getGatesOpenAt = (data: SaveEventFormData): number | undefined =>
  getInstant(data.schedule.date, data.schedule.gates_time)

const getSalesOpenAt = (data: SaveEventFormData): number | undefined =>
  getInstant(data.sales.date, data.sales.time)

const validateGatesBeforeStart: DataRule = (data) => {
  const gatesOpenAt = getGatesOpenAt(data)
  const startsAt = getStartsAt(data)
  if (gatesOpenAt === undefined || startsAt === undefined) return undefined
  return gatesOpenAt < startsAt ? undefined : 'A abertura dos portões deve ser antes do início.'
}

const validateSalesBeforeStart: DataRule = (data) => {
  const salesOpenAt = getSalesOpenAt(data)
  const startsAt = getStartsAt(data)
  if (salesOpenAt === undefined || startsAt === undefined) return undefined
  return salesOpenAt < startsAt ? undefined : 'A abertura das vendas deve ser antes do início.'
}

const validateSalesInFuture: DataRule = (data) => {
  const salesOpenAt = getSalesOpenAt(data)
  if (salesOpenAt === undefined) return undefined
  return salesOpenAt > Date.now() ? undefined : 'A abertura das vendas deve estar no futuro.'
}

const DATA_RULES: Partial<Record<SaveEventFieldKey, DataRule[]>> = {
  'schedule.gates_time': [validateGatesBeforeStart],
  'sales.time': [validateSalesBeforeStart, validateSalesInFuture],
}

const FIELDS = Object.keys(RULES) as SaveEventFieldKey[]

const splitField = (key: SaveEventFieldKey): [SaveEventFormSection, string] =>
  key.split('.') as [SaveEventFormSection, string]

const getValue = (data: SaveEventFormData, key: SaveEventFieldKey): string => {
  const [section, field] = splitField(key)
  const values: Record<string, string> = data[section]
  return values[field]
}

const validateField = (data: SaveEventFormData, key: SaveEventFieldKey): string | undefined => {
  const message = validateValue(getValue(data, key), RULES[key])
  if (message) return message
  for (const rule of DATA_RULES[key] ?? []) {
    const dataMessage = rule(data)
    if (dataMessage) return dataMessage
  }
  return undefined
}

export const saveEventForm: Form<
  SaveEventFormData,
  SaveEventFieldKey,
  SaveEventFormSection,
  CreateEventRequest
> = {
  fields: FIELDS,
  initialData: {
    event: {
      name: '',
      description: '',
      venue_name: '',
      state_key: '',
      city_key: '',
      address: '',
      cover_image_url: '',
    },
    schedule: { date: '', time: '', gates_time: '' },
    sales: { date: '', time: '' },
  },
  update: (data, key, value) => {
    const [section, field] = splitField(key)
    const updated = { ...data, [section]: { ...data[section], [field]: MASKS[key]?.(value) ?? value } }
    return key === 'event.state_key' ? { ...updated, event: { ...updated.event, city_key: '' } } : updated
  },
  validateField,
  validate: (data) => Object.fromEntries(FIELDS.map((key) => [key, validateField(data, key)])),
  isSectionValid: (data, section) =>
    FIELDS.filter((key) => key.startsWith(`${section}.`)).every((key) => !validateField(data, key)),
  toRequest: ({ event, schedule, sales }) => ({
    name: event.name.trim(),
    description: event.description.trim(),
    venue_name: event.venue_name.trim(),
    address: event.address.trim(),
    city_key: event.city_key,
    cover_image_url: event.cover_image_url.trim(),
    starts_at: formatSaoPauloIso(schedule.date, schedule.time),
    gates_open_at: schedule.gates_time ? formatSaoPauloIso(schedule.date, schedule.gates_time) : undefined,
    sales_open_at: formatSaoPauloIso(sales.date, sales.time),
  }),
}
