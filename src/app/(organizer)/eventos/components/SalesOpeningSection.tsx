import { Field } from '@/components/Field'
import type { SalesFormData } from '@/services/event/forms/save-event.form.types'

import type { EventSectionProps } from './event-data.types'

export function SalesOpeningSection({
  values,
  errors,
  onChange,
  onBlur,
  registerField,
}: EventSectionProps<SalesFormData>) {
  return (
    <section
      aria-labelledby="sales-opening-title"
      className="flex flex-col gap-md border-t border-border-subtle pt-lg"
    >
      <div className="flex flex-col gap-xs">
        <h2 id="sales-opening-title" className="title-s text-text-primary">
          Abertura das vendas
        </h2>
        <p className="body-s text-text-secondary">
          O evento pode ser publicado antes. Até a abertura, o catálogo mostra “vendas em breve” com esta data
          e horário.
        </p>
      </div>
      <div className="grid gap-lg md:grid-cols-2">
        <Field
          ref={registerField('sales.date')}
          id="sales-date"
          name="sales_date"
          label="Data de abertura"
          required
          numeric
          inputMode="numeric"
          autoComplete="off"
          placeholder="DD/MM/AAAA"
          value={values.date}
          error={errors['sales.date']}
          onChange={(event) => onChange('sales.date', event.target.value)}
          onBlur={() => onBlur('sales.date')}
        />
        <Field
          ref={registerField('sales.time')}
          id="sales-time"
          name="sales_time"
          label="Horário de abertura"
          required
          numeric
          inputMode="numeric"
          autoComplete="off"
          placeholder="HH:MM"
          value={values.time}
          error={errors['sales.time']}
          onChange={(event) => onChange('sales.time', event.target.value)}
          onBlur={() => onBlur('sales.time')}
        />
      </div>
    </section>
  )
}
