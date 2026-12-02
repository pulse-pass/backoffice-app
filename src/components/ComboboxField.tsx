'use client'

import { Combobox } from '@base-ui/react/combobox'
import { type Ref, useId, useState } from 'react'

import { classNames } from '@/utils/class-name.handlers'

export interface ComboboxFieldItem {
  value: string
  label: string
}

interface ComboboxFieldProps {
  label: string
  selected: ComboboxFieldItem | null
  inputValue: string
  items: ComboboxFieldItem[]
  placeholder: string
  emptyMessage: string
  onInputChange: (value: string) => void
  onSelect: (item: ComboboxFieldItem | null) => void
  disabled?: boolean
  loading?: boolean
  required?: boolean
  hint?: string
  error?: string
  id?: string
  className?: string
  ref?: Ref<HTMLInputElement>
}

const getItemLabel = (item: ComboboxFieldItem): string => item.label

const isSameItem = (item: ComboboxFieldItem, selected: ComboboxFieldItem): boolean =>
  item.value === selected.value

export function ComboboxField({
  label,
  selected,
  inputValue,
  items,
  placeholder,
  emptyMessage,
  onInputChange,
  onSelect,
  disabled = false,
  loading = false,
  required,
  hint,
  error,
  id,
  className,
  ref,
}: ComboboxFieldProps) {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const hintId = `${inputId}-hint`
  const errorId = `${inputId}-error`
  const describedBy = [error ? errorId : null, hint && !error ? hintId : null].filter(Boolean).join(' ')
  const [isOpen, setIsOpen] = useState(false)
  const isEmpty = items.length === 0
  const announcement = loading ? 'Carregando' : isOpen && isEmpty ? emptyMessage : ''

  return (
    <div className={classNames('flex w-full flex-col gap-xs', className)}>
      <label htmlFor={inputId} className="label-m text-text-primary">
        {label}
      </label>
      <Combobox.Root<ComboboxFieldItem>
        id={inputId}
        items={items}
        filter={null}
        value={selected}
        inputValue={inputValue}
        disabled={disabled}
        required={required}
        itemToStringLabel={getItemLabel}
        isItemEqualToValue={isSameItem}
        inputRef={ref}
        openOnInputClick
        onOpenChange={setIsOpen}
        onInputValueChange={onInputChange}
        onValueChange={onSelect}
      >
        <div
          className={classNames(
            'motion-color relative flex min-h-11 items-center rounded-sm border bg-bg-surface has-[:disabled]:opacity-50',
            'focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-ink',
            error
              ? 'border-action-primary shadow-[inset_0_0_0_1px_var(--color-action-primary)]'
              : 'border-border-strong focus-within:border-ink',
          )}
        >
          <Combobox.Input
            placeholder={placeholder}
            autoComplete="off"
            aria-required={required || undefined}
            aria-invalid={error ? true : undefined}
            aria-describedby={describedBy || undefined}
            className="body-m min-h-11 min-w-0 flex-1 bg-transparent py-md pr-2xl pl-md text-text-primary outline-none placeholder:text-text-secondary disabled:cursor-not-allowed"
          />
          <svg
            viewBox="0 0 12 12"
            className="pointer-events-none absolute right-md size-3 text-text-primary"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m2.5 4.5 3.5 3.5 3.5-3.5" />
          </svg>
        </div>
        <Combobox.Portal keepMounted>
          <Combobox.Positioner sideOffset={4} className="z-10">
            <Combobox.Popup className="motion-menu-panel max-h-(--available-height) w-(--anchor-width) overflow-y-auto rounded-sm border border-border-strong bg-bg-surface data-[open]:motion-menu-panel-open">
              {isEmpty && (
                <p className="body-m px-md py-sm text-text-secondary" aria-hidden="true">
                  {loading ? 'Carregando' : emptyMessage}
                </p>
              )}
              <Combobox.List className={classNames(loading && 'opacity-60')}>
                {(item: ComboboxFieldItem) => (
                  <Combobox.Item
                    key={item.value}
                    value={item}
                    className="body-m motion-color flex min-h-11 cursor-pointer items-center justify-between gap-xs px-md py-sm text-text-primary select-none data-[highlighted]:bg-fill-subtle"
                  >
                    <span className="min-w-0 break-words">{item.label}</span>
                    <Combobox.ItemIndicator className="shrink-0">
                      <svg
                        viewBox="0 0 12 12"
                        className="size-3"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="m2.5 6.5 2.5 2.5 4.5-5.5" />
                      </svg>
                    </Combobox.ItemIndicator>
                  </Combobox.Item>
                )}
              </Combobox.List>
            </Combobox.Popup>
          </Combobox.Positioner>
        </Combobox.Portal>
      </Combobox.Root>
      <p role="status" className="sr-only">
        {announcement}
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
