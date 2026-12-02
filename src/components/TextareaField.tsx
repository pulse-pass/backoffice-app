import { type Ref, type TextareaHTMLAttributes, useId } from 'react'

import { classNames } from '@/utils/class-name.handlers'

interface TextareaFieldProps extends Omit<
  TextareaHTMLAttributes<HTMLTextAreaElement>,
  'value' | 'maxLength'
> {
  label: string
  value: string
  maxLength: number
  hint?: string
  error?: string
  ref?: Ref<HTMLTextAreaElement>
}

export function TextareaField({
  label,
  value,
  maxLength,
  hint,
  error,
  id,
  className,
  required,
  rows = 4,
  ref,
  ...props
}: TextareaFieldProps) {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const hintId = `${textareaId}-hint`
  const errorId = `${textareaId}-error`
  const limitId = `${textareaId}-limit`
  const describedBy = [error ? errorId : null, hint && !error ? hintId : null, limitId]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classNames('flex w-full flex-col gap-xs', className)}>
      <label htmlFor={textareaId} className="label-m text-text-primary">
        {label}
      </label>
      <div
        className={classNames(
          'motion-color flex flex-col rounded-sm border bg-bg-surface',
          'focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink',
          error
            ? 'border-action-primary shadow-[inset_0_0_0_1px_var(--color-action-primary)]'
            : 'border-border-strong focus-within:border-ink',
        )}
      >
        <textarea
          ref={ref}
          id={textareaId}
          value={value}
          rows={rows}
          maxLength={maxLength}
          aria-required={required || undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy}
          className="body-m min-w-0 resize-y bg-transparent px-md pt-md pb-xs text-text-primary outline-none placeholder:text-text-secondary"
          {...props}
        />
        <p className="mono-s px-md pb-sm text-right text-text-secondary" aria-hidden="true">
          {value.length} / {maxLength}
        </p>
      </div>
      <p id={limitId} className="sr-only">
        Limite de {maxLength} caracteres.
      </p>
      {error && (
        <p
          id={errorId}
          role="alert"
          className="body-s flex animate-fade-in items-start gap-xs text-text-primary"
        >
          <span className="mt-2xs block size-2 shrink-0 rounded-full bg-feedback-danger" aria-hidden="true" />
          {error}
        </p>
      )}
      {hint && !error && (
        <p id={hintId} className="body-s text-text-secondary">
          {hint}
        </p>
      )}
    </div>
  )
}
