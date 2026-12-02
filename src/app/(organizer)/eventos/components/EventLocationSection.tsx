import { Button } from '@/components/Button'
import { ComboboxField, type ComboboxFieldItem } from '@/components/ComboboxField'
import { Field } from '@/components/Field'
import { Select } from '@/components/Select'
import type { EventFormData } from '@/services/event/forms/save-event.form.types'

import type { EventDataCities, EventDataStates, EventSectionProps } from './event-data.types'

interface EventLocationSectionProps extends EventSectionProps<EventFormData> {
  states: EventDataStates
  cities: EventDataCities
  onRetryStates: () => void
  onCityInputChange: (value: string) => void
  onCitySelect: (item: ComboboxFieldItem | null) => void
}

export function EventLocationSection({
  values,
  states,
  cities,
  onRetryStates,
  errors,
  onChange,
  onBlur,
  onCityInputChange,
  onCitySelect,
  registerField,
}: EventLocationSectionProps) {
  const hasState = values.state_key !== ''

  return (
    <>
      <Field
        ref={registerField('event.venue_name')}
        id="event-venue-name"
        name="event_venue_name"
        label="Local"
        required
        autoComplete="off"
        value={values.venue_name}
        error={errors['event.venue_name']}
        onChange={(event) => onChange('event.venue_name', event.target.value)}
        onBlur={() => onBlur('event.venue_name')}
      />
      <div className="grid gap-lg md:grid-cols-2">
        <div className="flex flex-col items-start gap-xs">
          <Select
            ref={registerField('event.state_key')}
            id="event-state"
            name="event_state"
            label="Estado"
            placeholder="Selecione o estado"
            required
            autoComplete="off"
            value={values.state_key}
            hint={states.hasError ? 'Não foi possível carregar os estados.' : undefined}
            error={errors['event.state_key']}
            onChange={(event) => onChange('event.state_key', event.target.value)}
            onBlur={() => onBlur('event.state_key')}
          >
            {states.items.map((state) => (
              <option key={state.state_key} value={state.state_key}>
                {state.name}
              </option>
            ))}
          </Select>
          {states.hasError && (
            <Button
              variant="outline"
              size="s"
              loading={states.isLoading}
              loadingLabel="Carregando"
              onClick={onRetryStates}
            >
              Tentar de novo
            </Button>
          )}
        </div>
        <div onBlur={() => onBlur('event.city_key')}>
          <ComboboxField
            ref={registerField('event.city_key')}
            id="event-city"
            label="Cidade"
            required
            placeholder="Digite para buscar"
            emptyMessage="Nenhuma cidade encontrada."
            hint={hasState ? undefined : 'Selecione o estado primeiro.'}
            disabled={!hasState}
            loading={cities.isLoading}
            selected={cities.selected}
            inputValue={cities.input}
            items={cities.items}
            error={errors['event.city_key']}
            onInputChange={onCityInputChange}
            onSelect={onCitySelect}
          />
        </div>
      </div>
      <Field
        ref={registerField('event.address')}
        id="event-address"
        name="event_address"
        label="Endereço"
        required
        autoComplete="off"
        value={values.address}
        error={errors['event.address']}
        onChange={(event) => onChange('event.address', event.target.value)}
        onBlur={() => onBlur('event.address')}
      />
    </>
  )
}
