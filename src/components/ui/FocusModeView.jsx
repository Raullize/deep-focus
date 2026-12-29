'use client'

import { Minimize2, Pause, Play } from 'lucide-react'
import useTranslation from '../../i18n/useTranslation'
import { MODE_ACCENTS, TIMER_MODES } from '../../lib/timer'
import TimerDisplay from './TimerDisplay'

const MODE_KEYS = {
  [TIMER_MODES.FOCUS]: 'focus',
  [TIMER_MODES.SHORT_BREAK]: 'shortBreak',
  [TIMER_MODES.LONG_BREAK]: 'longBreak',
}

export default function FocusModeView({
  time,
  totalTime,
  mode,
  isActive,
  intention,
  onStart,
  onPause,
  onExit,
}) {
  const { t } = useTranslation()

  return (
    <main
      className="relative flex min-h-[100dvh] flex-col items-center justify-center px-4 py-12"
      style={{ '--mode-accent': MODE_ACCENTS[mode] || MODE_ACCENTS.focus }}
    >
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <button
          type="button"
          onClick={onExit}
          aria-label={t('exitFocusMode')}
          title={t('exitFocusMode')}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
        >
          <Minimize2 size={18} strokeWidth={1.5} />
        </button>
      </div>

      <p className="text-sm text-ink-secondary">{t(MODE_KEYS[mode] || 'focus')}</p>
      {intention ? (
        <p className="mt-2 max-w-md text-center text-sm leading-5 text-ink-muted">{intention}</p>
      ) : null}

      <div className="mt-6">
        <TimerDisplay time={time} totalTime={totalTime} mode={mode} large />
      </div>

      <button
        type="button"
        onClick={isActive ? onPause : onStart}
        className="mt-8 inline-flex h-12 min-w-[148px] items-center justify-center gap-2 rounded-xl bg-ink px-6 text-sm font-medium text-canvas transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
      >
        {isActive
          ? <Pause size={18} strokeWidth={1.5} fill="currentColor" />
          : <Play size={18} strokeWidth={1.5} fill="currentColor" />}
        {isActive ? t('pause') : t('start')}
      </button>

      <p className="mt-6 font-mono text-xs text-ink-muted">Esc · {t('exitFocusMode')}</p>
    </main>
  )
}
