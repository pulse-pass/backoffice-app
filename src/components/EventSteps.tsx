import { classNames } from '@/utils/class-name.handlers'

interface EventStepsProps {
  steps: string[]
  currentStep: number
  label: string
  className?: string
}

export function EventSteps({ steps, currentStep, label, className }: EventStepsProps) {
  return (
    <div className={className}>
      <ol aria-label={label} className="hidden items-center gap-md lg:flex">
        {steps.map((step, index) => {
          const number = index + 1
          const isCurrent = number === currentStep
          return (
            <li key={step} aria-current={isCurrent ? 'step' : undefined} className="flex items-center gap-md">
              <span className="flex items-center gap-sm">
                <span
                  className={classNames(
                    'mono-s flex size-7 shrink-0 items-center justify-center rounded-full border',
                    isCurrent
                      ? 'border-transparent bg-action-primary text-text-primary'
                      : 'border-border-strong text-text-secondary',
                  )}
                >
                  {number}
                </span>
                <span className={isCurrent ? 'title-s text-text-primary' : 'body-m text-text-secondary'}>
                  {step}
                </span>
                {isCurrent && <span className="sr-only"> (atual)</span>}
              </span>
              {number < steps.length && (
                <span className="block h-px w-10 bg-border-strong" aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ol>
      <div className="flex flex-col gap-sm lg:hidden">
        <p className="flex flex-wrap items-baseline gap-x-sm">
          <span className="mono-eyebrow text-text-secondary">
            Passo {currentStep} de {steps.length}
          </span>
          <span className="title-s text-text-primary">{steps[currentStep - 1]}</span>
        </p>
        <ol aria-label={label} className="flex gap-xs">
          {steps.map((step, index) => (
            <li
              key={step}
              aria-current={index + 1 === currentStep ? 'step' : undefined}
              className={classNames(
                'h-1 flex-1 rounded-full',
                index + 1 === currentStep ? 'bg-action-primary' : 'bg-fill-subtle',
              )}
            >
              <span className="sr-only">
                {step}
                {index + 1 === currentStep && ' (atual)'}
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
