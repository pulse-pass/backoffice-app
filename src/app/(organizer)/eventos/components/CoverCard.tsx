import { useEffect, useState } from 'react'

import { Field } from '@/components/Field'

import type { EventSectionProps } from './event-data.types'

interface CoverCardProps extends Pick<
  EventSectionProps<string>,
  'errors' | 'onChange' | 'onBlur' | 'registerField'
> {
  value: string
  previewUrl: string
}

const DEFAULT_HINT =
  'Link http ou https de uma imagem na proporção 4:5. A capa aparece no catálogo, no detalhe do evento e no ingresso.'
const PREVIEW_DELAY_MS = 400

export function CoverCard({ value, previewUrl, errors, onChange, onBlur, registerField }: CoverCardProps) {
  const [debouncedUrl, setDebouncedUrl] = useState(previewUrl)
  const [failedUrl, setFailedUrl] = useState('')
  const hasFailed = debouncedUrl !== '' && failedUrl === debouncedUrl
  const showImage = debouncedUrl !== '' && !hasFailed

  useEffect(() => {
    const timer = setTimeout(() => setDebouncedUrl(previewUrl), PREVIEW_DELAY_MS)
    return () => clearTimeout(timer)
  }, [previewUrl])

  return (
    <aside
      aria-labelledby="cover-title"
      className="flex flex-col gap-md rounded-sm border border-border-subtle bg-bg-surface p-md md:p-lg"
    >
      <h2 id="cover-title" className="mono-eyebrow text-text-secondary">
        Capa do evento
      </h2>
      <div className="aspect-[4/5] w-full overflow-hidden rounded-sm bg-fill-subtle">
        {showImage ? (
          <img
            src={debouncedUrl}
            alt="Prévia da capa do evento"
            referrerPolicy="no-referrer"
            className="size-full object-cover"
            onError={() => setFailedUrl(debouncedUrl)}
          />
        ) : (
          <div className="body-s flex size-full items-center justify-center rounded-sm border border-dashed border-border-strong p-md text-center text-text-secondary">
            A prévia aparece aqui
          </div>
        )}
      </div>
      <Field
        ref={registerField('event.cover_image_url')}
        id="event-cover-image-url"
        name="event_cover_image_url"
        label="URL da capa"
        required
        type="url"
        inputMode="url"
        autoComplete="url"
        placeholder="https://"
        hint={hasFailed ? 'Não foi possível carregar a imagem.' : DEFAULT_HINT}
        value={value}
        error={errors['event.cover_image_url']}
        onChange={(event) => onChange('event.cover_image_url', event.target.value)}
        onBlur={() => onBlur('event.cover_image_url')}
      />
    </aside>
  )
}
