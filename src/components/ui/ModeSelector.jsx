'use client'

import { MODE_ACCENTS, TIMER_MODES } from '../../lib/timer'

const MODES = [
  { id: TIMER_MODES.FOCUS, labelKey: 'focusTab' },
  { id: TIMER_MODES.SHORT_BREAK, labelKey: 'shortBreakTab' },
  { id: TIMER_MODES.LONG_BREAK, labelKey: 'longBreakTab' },
]

export default function ModeSelector({ mode, onChange, t }) {
  return (
    <div
      className="inline-flex rounded-xl border border-hairline bg-canvas p-1"
      role="group"
      aria-label={t('timerMode')}
    >
      {MODES.map((item) => {
        const isActive = mode === item.id
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            aria-pressed={isActive}
            className={`inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface ${
              isActive ? 'bg-raised text-ink' : 'text-ink-secondary hover:text-ink'
            }`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{
                backgroundColor: isActive ? MODE_ACCENTS[item.id] : 'transparent',
                border: isActive ? 'none' : '1px solid rgba(239, 233, 222, 0.18)',
              }}
              aria-hidden="true"
            />
            {t(item.labelKey)}
          </button>
        )
      })}
    </div>
  )
}
