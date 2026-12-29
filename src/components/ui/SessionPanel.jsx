'use client'

export function IntentionCard({ value, onChange, t }) {
  return (
    <section className="rounded-2xl border border-hairline bg-surface p-5">
      <label htmlFor="focus-intention" className="text-sm font-medium text-ink">
        {t('intention')}
      </label>
      <p className="mt-1 text-xs text-ink-muted">{t('intentionHint')}</p>
      <input
        id="focus-intention"
        type="text"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        maxLength={80}
        placeholder={t('intentionPlaceholder')}
        className="mt-3 h-10 w-full rounded-lg border border-hairline bg-canvas px-3 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20"
      />
    </section>
  )
}

export function TodayCard({ today, week, language, t }) {
  const locale = language === 'en' ? 'en-US' : 'pt-BR'
  const dateLabel = new Intl.DateTimeFormat(locale, {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
  }).format(new Date())
  const weekdayFormatter = new Intl.DateTimeFormat(locale, { weekday: 'narrow' })
  const maxMinutes = Math.max(1, ...week.map((day) => day.minutes))
  const hasAnySessions = week.some((day) => day.sessions > 0)

  return (
    <section className="rounded-2xl border border-hairline bg-surface p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 className="text-sm font-medium text-ink">{t('today')}</h2>
        <span className="font-mono text-xs text-ink-muted">{dateLabel}</span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4">
        <div>
          <p className="font-mono text-[32px] font-medium leading-none tabular-nums text-ink">
            {today.sessions}
          </p>
          <p className="mt-2 text-xs text-ink-muted">{t('sessions')}</p>
        </div>
        <div>
          <p className="font-mono text-[32px] font-medium leading-none tabular-nums text-ink">
            {today.minutes}
            <span className="ml-1 font-sans text-sm text-ink-muted">min</span>
          </p>
          <p className="mt-2 text-xs text-ink-muted">{t('focusMinutes')}</p>
        </div>
      </div>

      <div className="mt-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xs text-ink-muted">{t('lastSevenDays')}</h3>
        </div>
        <div className="mt-3 flex h-20 items-end gap-2" role="img" aria-label={t('lastSevenDays')}>
          {week.map((day) => {
            const height = day.minutes > 0
              ? Math.max(8, Math.round((day.minutes / maxMinutes) * 100))
              : 0

            return (
              <div
                key={day.key}
                className="flex h-full flex-1 flex-col items-center justify-end gap-2"
                title={`${day.minutes} min`}
              >
                <div className="flex h-full w-full items-end justify-center">
                  {day.minutes > 0 ? (
                    <div
                      className={`w-full max-w-[18px] rounded-sm ${day.isToday ? 'bg-accent' : 'bg-ink-muted/30'}`}
                      style={{ height: `${height}%` }}
                    />
                  ) : (
                    <div className="h-0.5 w-full max-w-[18px] rounded-sm bg-hairline" />
                  )}
                </div>
                <span className={`font-mono text-[11px] ${day.isToday ? 'text-ink' : 'text-ink-muted'}`}>
                  {weekdayFormatter.format(day.date).charAt(0)}
                </span>
              </div>
            )
          })}
        </div>
        {!hasAnySessions ? (
          <p className="mt-3 text-xs leading-5 text-ink-muted">{t('noSessions')}</p>
        ) : null}
      </div>
    </section>
  )
}

const SHORTCUTS = [
  { keys: ['Space'], labelKey: 'startPause', wideKey: true },
  { keys: ['R'], labelKey: 'reset' },
  { keys: ['N'], labelKey: 'skip' },
  { keys: ['S'], labelKey: 'settings' },
  { keys: ['F'], labelKey: 'fullscreen' },
  { keys: ['M'], labelKey: 'focusMode' },
  { keys: ['H'], labelKey: 'help' },
  { keys: ['ESC'], labelKey: 'close' },
]

export function ShortcutsCard({ t }) {
  return (
    <section className="hidden rounded-2xl border border-hairline bg-surface p-5 lg:block">
      <h2 className="text-sm font-medium text-ink">{t('shortcuts')}</h2>
      <ul className="mt-3 flex flex-col gap-1.5">
        {SHORTCUTS.map((shortcut) => (
          <li key={shortcut.labelKey} className="flex items-center justify-between gap-3 text-xs">
            <span className="text-ink-secondary">{t(shortcut.labelKey)}</span>
            <span className="flex shrink-0 items-center gap-1">
              {shortcut.keys.map((key) => (
                <kbd
                  key={key}
                  className="inline-flex h-5 min-w-[24px] items-center justify-center rounded border border-hairline bg-canvas px-1.5 font-mono text-[11px] text-ink-muted"
                >
                  {key === 'Space' ? t('spaceKey') : key}
                </kbd>
              ))}
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}
