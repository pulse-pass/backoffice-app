import { Field } from '@/components/Field'
import type { ScheduleFormData } from '@/services/event/forms/save-event.form.types'

import type { EventSectionProps } from './event-data.types'

export function EventScheduleSection({
  values,
  errors,
  onChange,
  onBlur,
  registerField,
}: EventSectionProps<ScheduleFormData>) {
  return (
    <div className="grid gap-lg md:grid-cols-3">
      <Field
        ref={registerField('schedule.date')}
        id="event-date"
        name="event_date"
        label="Data"
        required
        numeric
        inputMode="numeric"
        autoComplete="off"
        placeholder="DD/MM/AAAA"
        value={values.date}
        error={errors['schedule.date']}
        onChange={(event) => onChange('schedule.date', event.target.value)}
        onBlur={() => onBlur('schedule.date')}
      />
      <Field
        ref={registerField('schedule.time')}
        id="event-time"
        name="event_time"
        label="Horário"
        required
        numeric
        inputMode="numeric"
        autoComplete="off"
        placeholder="HH:MM"
        value={values.time}
        error={errors['schedule.time']}
        onChange={(event) => onChange('schedule.time', event.target.value)}
        onBlur={() => onBlur('schedule.time')}
      />
      <Field
        ref={registerField('schedule.gates_time')}
        id="event-gates-time"
        name="event_gates_time"
        label="Abertura dos portões"
        numeric
        inputMode="numeric"
        autoComplete="off"
        placeholder="HH:MM"
        hint="Opcional"
        value={values.gates_time}
        error={errors['schedule.gates_time']}
        onChange={(event) => onChange('schedule.gates_time', event.target.value)}
        onBlur={() => onBlur('schedule.gates_time')}
      />
    </div>
  )
}
