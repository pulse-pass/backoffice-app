const DATE_INPUT_PATTERN = /^(\d{2})\/(\d{2})\/(\d{4})$/
const MINUTES_PER_HOUR = 60
const MS_PER_MINUTE = 60000
const OFFSET_PATTERN = /^GMT(?:([+-])(\d{2}):(\d{2}))?$/
const TIME_INPUT_PATTERN = /^(\d{2}):(\d{2})$/
const TIME_ZONE = 'America/Sao_Paulo'

export const getDateParts = (value: string): Partial<Record<Intl.DateTimeFormatPartTypes, string>> =>
  Object.fromEntries(
    new Intl.DateTimeFormat('pt-BR', {
      timeZone: TIME_ZONE,
      weekday: 'short',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hourCycle: 'h23',
    })
      .formatToParts(new Date(value))
      .map((part) => [part.type, part.value]),
  )

const getOffsetMinutes = (instant: Date): number => {
  const name =
    new Intl.DateTimeFormat('en-US', { timeZone: TIME_ZONE, timeZoneName: 'longOffset' })
      .formatToParts(instant)
      .find((part) => part.type === 'timeZoneName')?.value ?? 'GMT'
  const [, sign, hours, minutes] = OFFSET_PATTERN.exec(name) ?? []
  if (!sign) return 0
  const total = Number(hours) * MINUTES_PER_HOUR + Number(minutes)
  return sign === '-' ? -total : total
}

const formatOffset = (offsetMinutes: number): string => {
  const sign = offsetMinutes < 0 ? '-' : '+'
  const absolute = Math.abs(offsetMinutes)
  const hours = String(Math.floor(absolute / MINUTES_PER_HOUR)).padStart(2, '0')
  const minutes = String(absolute % MINUTES_PER_HOUR).padStart(2, '0')
  return `${sign}${hours}:${minutes}`
}

const getLocalOffsetMinutes = (localAsUtcMs: number): number => {
  const firstGuess = getOffsetMinutes(new Date(localAsUtcMs))
  return getOffsetMinutes(new Date(localAsUtcMs - firstGuess * MS_PER_MINUTE))
}

export const formatDate = (value: string): string => {
  const { day, month, year } = getDateParts(value)
  return `${day}.${month}.${year}`
}

export const formatTime = (value: string): string => {
  const { hour, minute } = getDateParts(value)
  return `${hour}:${minute}`
}

export const formatDateTime = (value: string): string => {
  const { day, month, hour, minute } = getDateParts(value)
  return `${day}.${month} ${hour}:${minute}`
}

export const formatDateInput = (value: string): string => {
  const digits = value.replace(/\D/g, '').slice(0, 8)
  return [digits.slice(0, 2), digits.slice(2, 4), digits.slice(4)].filter(Boolean).join('/')
}

export const formatTimeInput = (value: string): string => {
  const digits = value.replace(/\D/g, '').slice(0, 4)
  return [digits.slice(0, 2), digits.slice(2)].filter(Boolean).join(':')
}

export const isValidDateInput = (value: string): boolean => {
  const match = DATE_INPUT_PATTERN.exec(value)
  if (!match) return false
  const [day, month, year] = [Number(match[1]), Number(match[2]), Number(match[3])]
  const date = new Date(Date.UTC(year, month - 1, day))
  return date.getUTCFullYear() === year && date.getUTCMonth() === month - 1 && date.getUTCDate() === day
}

export const isValidTimeInput = (value: string): boolean => {
  const match = TIME_INPUT_PATTERN.exec(value)
  if (!match) return false
  return Number(match[1]) <= 23 && Number(match[2]) <= 59
}

export const formatSaoPauloIso = (date: string, time: string): string => {
  const [day, month, year] = date.split('/')
  const [hour, minute] = time.split(':')
  const localAsUtcMs = Date.UTC(Number(year), Number(month) - 1, Number(day), Number(hour), Number(minute))
  return `${year}-${month}-${day}T${hour}:${minute}:00${formatOffset(getLocalOffsetMinutes(localAsUtcMs))}`
}

export const formatDateInputValue = (value: string): string => {
  const { day, month, year } = getDateParts(value)
  return `${day}/${month}/${year}`
}
