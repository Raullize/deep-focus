'use client'

import { Focus, Pause, Play, RotateCcw, SkipForward } from 'lucide-react'
import useTranslation from '../../i18n/useTranslation'
import IconButton from './IconButton'

export default function Controls({
  isActive,
  onStart,
  onPause,
  onReset,
  onSkip,
  onFocusMode,
}) {
  const { t } = useTranslation()

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-2.5">
        <button
          type="button"
          onClick={isActive ? onPause : onStart}
          className="inline-flex h-12 min-w-[148px] items-center justify-center gap-2 rounded-xl bg-ink px-6 text-sm font-medium text-canvas transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          {isActive
            ? <Pause size={18} strokeWidth={1.5} fill="currentColor" />
            : <Play size={18} strokeWidth={1.5} fill="currentColor" />}
          {isActive ? t('pause') : t('start')}
        </button>

        <IconButton label={t('reset')} onClick={onReset} variant="outline" size="lg">
          <RotateCcw size={18} strokeWidth={1.5} />
        </IconButton>

        <IconButton label={t('skip')} onClick={onSkip} variant="outline" size="lg">
          <SkipForward size={18} strokeWidth={1.5} />
        </IconButton>
      </div>

      <button
        type="button"
        onClick={onFocusMode}
        className="inline-flex h-9 items-center gap-2 rounded-lg px-3 text-sm text-ink-secondary transition-colors hover:bg-raised hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
      >
        <Focus size={16} strokeWidth={1.5} />
        {t('focusMode')}
      </button>
    </div>
  )
}
