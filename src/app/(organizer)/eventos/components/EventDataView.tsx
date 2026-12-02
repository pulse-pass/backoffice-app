import { Button } from '@/components/Button'
import { EmptyState } from '@/components/EmptyState'
import { EventStatusBadge } from '@/components/EventStatusBadge'
import { EventSteps } from '@/components/EventSteps'
import { Field } from '@/components/Field'
import { TextareaField } from '@/components/TextareaField'
import { MAX_DESCRIPTION_LENGTH } from '@/services/event/forms/save-event.form'

import { CoverCard } from './CoverCard'
import type { EventDataViewProps } from './event-data.types'
import { EventLocationSection } from './EventLocationSection'
import { EventScheduleSection } from './EventScheduleSection'
import { SalesOpeningSection } from './SalesOpeningSection'

const getEyebrow = (isEditing: boolean, savedAt: string | null): string => {
  if (!isEditing) return 'Eventos / Novo evento'
  return savedAt ? `Eventos / Editar evento · Rascunho salvo às ${savedAt}` : 'Eventos / Editar evento'
}

export function EventDataView({
  isEditing,
  isLoading,
  hasLoadError,
  title,
  savedAt,
  formData,
  errors,
  isSubmitting,
  states,
  cities,
  coverPreviewUrl,
  onRetryLoad,
  onRetryStates,
  onChange,
  onBlur,
  onCityInputChange,
  onCitySelect,
  registerField,
  onSubmit,
}: EventDataViewProps) {
  const heading = title ?? (isEditing ? 'Editar evento' : 'Novo evento')

  return (
    <div className="flex flex-col gap-lg">
      <header className="flex flex-col gap-md md:flex-row md:items-start md:justify-between md:gap-lg">
        <div className="min-w-0">
          <p className="mono-eyebrow text-text-secondary">{getEyebrow(isEditing, savedAt)}</p>
          <h1 className="display-m md:display-l mt-xs line-clamp-3 break-words">{heading}</h1>
        </div>
        {isEditing && !isLoading && !hasLoadError && <EventStatusBadge status="DRAFT" className="shrink-0" />}
      </header>
      <EventSteps
        steps={['Dados do evento', 'Setores', 'Lotes', 'Publicação']}
        currentStep={1}
        label="Passos do evento"
      />
      {hasLoadError ? (
        <EmptyState
          title="Não foi possível carregar o evento."
          message="Confira a conexão e tente de novo."
          action={
            <Button
              variant="dark"
              size="s"
              loading={isLoading}
              loadingLabel="Carregando"
              onClick={onRetryLoad}
            >
              Tentar de novo
            </Button>
          }
        />
      ) : isLoading ? (
        <p role="status" className="sr-only">
          Carregando
        </p>
      ) : (
        <form noValidate onSubmit={onSubmit} className="flex min-w-0 flex-col gap-lg">
          <div className="grid gap-lg xl:grid-cols-[minmax(0,1fr)_var(--column-cover)] xl:items-start">
            <div className="flex min-w-0 flex-col gap-lg rounded-sm border border-border-subtle bg-bg-surface p-md md:p-xl">
              <Field
                ref={registerField('event.name')}
                id="event-name"
                name="event_name"
                label="Nome do evento"
                required
                autoComplete="off"
                value={formData.event.name}
                error={errors['event.name']}
                onChange={(event) => onChange('event.name', event.target.value)}
                onBlur={() => onBlur('event.name')}
              />
              <TextareaField
                ref={registerField('event.description')}
                id="event-description"
                name="event_description"
                label="Descrição"
                required
                autoComplete="off"
                maxLength={MAX_DESCRIPTION_LENGTH}
                value={formData.event.description}
                error={errors['event.description']}
                onChange={(event) => onChange('event.description', event.target.value)}
                onBlur={() => onBlur('event.description')}
              />
              <EventScheduleSection
                values={formData.schedule}
                errors={errors}
                onChange={onChange}
                onBlur={onBlur}
                registerField={registerField}
              />
              <EventLocationSection
                values={formData.event}
                states={states}
                cities={cities}
                onRetryStates={onRetryStates}
                errors={errors}
                onChange={onChange}
                onBlur={onBlur}
                onCityInputChange={onCityInputChange}
                onCitySelect={onCitySelect}
                registerField={registerField}
              />
              <SalesOpeningSection
                values={formData.sales}
                errors={errors}
                onChange={onChange}
                onBlur={onBlur}
                registerField={registerField}
              />
            </div>
            <CoverCard
              value={formData.event.cover_image_url}
              previewUrl={coverPreviewUrl}
              errors={errors}
              onChange={onChange}
              onBlur={onBlur}
              registerField={registerField}
            />
          </div>
          <div className="flex flex-col gap-md md:flex-row md:items-center md:justify-between md:gap-lg">
            <p className="body-s text-text-secondary">
              Os campos ficam salvos no rascunho. Nada aparece no catálogo antes da publicação.
            </p>
            <Button type="submit" loading={isSubmitting} className="w-full shrink-0 md:w-auto">
              Salvar rascunho
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}
