'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Volume2, X } from 'lucide-react'
import useTranslation from '../../i18n/useTranslation'
import { DEFAULT_SETTINGS, TIMING_LIMITS } from '../../lib/timer'

const SOUND_IDS = Array.from({ length: 12 }, (_, index) => `notification${index + 1}`)

export default function ConfigPanel({ isOpen, onClose, settings, onUpdateSettings }) {
  const { t } = useTranslation()
  const audioRef = useRef(null)
  const [localSettings, setLocalSettings] = useState(() => ({ ...DEFAULT_SETTINGS, ...(settings || {}) }))
  const [isResetOpen, setIsResetOpen] = useState(false)

  useEffect(() => {
    if (isOpen) {
      setLocalSettings({ ...DEFAULT_SETTINGS, ...(settings || {}) })
    } else {
      setIsResetOpen(false)
    }
  }, [isOpen, settings])

  useEffect(() => {
    if (!isOpen) return undefined
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current.src = ''
      }
    }
  }, [])

  const handleNumberChange = (field, rawValue) => {
    const { min, max } = TIMING_LIMITS[field]
    const parsed = parseInt(rawValue, 10)
    const value = Number.isNaN(parsed) ? min : Math.min(max, Math.max(min, parsed))
    setLocalSettings((current) => ({ ...current, [field]: value }))
  }

  const handleToggle = (field) => {
    setLocalSettings((current) => ({ ...current, [field]: !current[field] }))
  }

  const handleTestSound = (soundId) => {
    try {
      if (!audioRef.current) audioRef.current = new Audio()
      const audio = audioRef.current
      audio.pause()
      audio.currentTime = 0
      audio.src = `/notifications/${soundId}.mp3`
      audio.play().catch(() => {})
    } catch {
      // Sound preview is optional.
    }
  }

  const handleSave = () => {
    onUpdateSettings(localSettings)
    onClose()
  }

  const confirmReset = () => {
    const defaults = { ...DEFAULT_SETTINGS }
    setLocalSettings(defaults)
    setIsResetOpen(false)
    onUpdateSettings(defaults)
  }

  const sounds = SOUND_IDS.map((id) => ({
    id,
    name: t(`sounds.${id}`),
  }))

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="settings-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-40 bg-black/60"
          onClick={(event) => event.target === event.currentTarget && onClose()}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-title"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 16 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col border-l border-hairline bg-canvas shadow-panel"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex h-16 shrink-0 items-center justify-between border-b border-hairline px-5">
              <h2 id="settings-title" className="text-base font-medium text-ink">
                {t('settings')}
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label={t('close')}
                title={t('close')}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-ink-secondary transition-colors hover:bg-raised hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                <X size={18} strokeWidth={1.5} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-5">
              <Section title={t('timingSection')}>
                <SettingItem
                  field="focusTime"
                  label={t('focusLength')}
                  value={localSettings.focusTime}
                  onChange={handleNumberChange}
                  unit={t('minutes')}
                />
                <SettingItem
                  field="shortBreakTime"
                  label={t('shortBreakLength')}
                  value={localSettings.shortBreakTime}
                  onChange={handleNumberChange}
                  unit={t('minutes')}
                />
                <SettingItem
                  field="longBreakTime"
                  label={t('longBreakLength')}
                  value={localSettings.longBreakTime}
                  onChange={handleNumberChange}
                  unit={t('minutes')}
                />
                <SettingItem
                  field="cyclesPerRound"
                  label={t('cyclesUntilLongBreak')}
                  value={localSettings.cyclesPerRound}
                  onChange={handleNumberChange}
                  unit={t('cycles')}
                />
              </Section>

              <Section title={t('notificationsSection')}>
                <ToggleItem
                  field="soundEnabled"
                  label={t('soundNotification')}
                  isEnabled={localSettings.soundEnabled}
                  onToggle={handleToggle}
                />

                {localSettings.soundEnabled ? (
                  <div className="pt-1">
                    <label htmlFor="notification-sound" className="text-sm text-ink">
                      {t('notificationSound')}
                    </label>
                    <div className="mt-2 flex gap-2">
                      <select
                        id="notification-sound"
                        value={localSettings.notificationSound}
                        onChange={(event) => setLocalSettings((current) => ({
                          ...current,
                          notificationSound: event.target.value,
                        }))}
                        className="h-10 flex-1 rounded-lg border border-hairline bg-surface px-3 text-sm text-ink focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20"
                      >
                        {sounds.map((sound) => (
                          <option key={sound.id} value={sound.id}>
                            {sound.name}
                          </option>
                        ))}
                      </select>
                      <button
                        type="button"
                        onClick={() => handleTestSound(localSettings.notificationSound)}
                        aria-label={t('testSound')}
                        title={t('testSound')}
                        className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-hairline bg-surface text-ink-secondary transition-colors hover:bg-raised hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
                      >
                        <Volume2 size={17} strokeWidth={1.5} />
                      </button>
                    </div>
                  </div>
                ) : null}
              </Section>

              <Section title={t('behaviorSection')}>
                <ToggleItem
                  field="autoStartNextCycle"
                  label={t('autoStartNextCycle')}
                  isEnabled={localSettings.autoStartNextCycle}
                  onToggle={handleToggle}
                />
                <ToggleItem
                  field="showKeyboardShortcuts"
                  label={t('showKeyboardShortcuts')}
                  isEnabled={localSettings.showKeyboardShortcuts}
                  onToggle={handleToggle}
                />
              </Section>
            </div>

            <div className="flex shrink-0 items-center justify-between gap-3 border-t border-hairline px-5 py-4">
              <button
                type="button"
                onClick={() => setIsResetOpen(true)}
                className="text-sm text-ink-muted transition-colors hover:text-danger focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                {t('resetToDefaults')}
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="inline-flex h-10 items-center justify-center rounded-lg bg-ink px-5 text-sm font-medium text-canvas transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                {t('save')}
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}

      <AnimatePresence>
        {isResetOpen && (
          <motion.div
            key="reset-confirm-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
            onClick={(event) => event.target === event.currentTarget && setIsResetOpen(false)}
          >
            <motion.div
              role="alertdialog"
              aria-modal="true"
              aria-labelledby="reset-confirm-title"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="w-full max-w-sm rounded-2xl border border-hairline bg-surface p-5 shadow-panel"
              onClick={(event) => event.stopPropagation()}
            >
              <h3 id="reset-confirm-title" className="text-base font-medium text-ink">
                {t('confirmReset')}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-secondary">
                {t('confirmResetMessage')}
              </p>
              <div className="mt-5 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsResetOpen(false)}
                  className="inline-flex h-10 items-center justify-center rounded-lg border border-hairline bg-canvas px-4 text-sm text-ink transition-colors hover:bg-raised focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  {t('cancel')}
                </button>
                <button
                  type="button"
                  onClick={confirmReset}
                  className="inline-flex h-10 items-center justify-center rounded-lg bg-danger px-4 text-sm font-medium text-canvas transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
                >
                  {t('confirmYes')}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </AnimatePresence>
  )
}

function Section({ title, children }) {
  return (
    <section className="border-b border-hairline py-5 first:pt-0 last:border-b-0 last:pb-0">
      <h3 className="text-xs text-ink-muted">{title}</h3>
      <div className="mt-3 flex flex-col gap-4">
        {children}
      </div>
    </section>
  )
}

function SettingItem({ field, label, value, onChange, unit }) {
  const { min, max } = TIMING_LIMITS[field]
  const inputId = `setting-${field}`
  const rangeId = `setting-${field}-range`

  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <label htmlFor={inputId} className="text-sm text-ink">
          {label}
        </label>
        <div className="flex items-center gap-1.5">
          <input
            id={inputId}
            type="number"
            value={value}
            min={min}
            max={max}
            onChange={(event) => onChange(field, event.target.value)}
            className="h-8 w-14 rounded-md border border-hairline bg-surface px-2 text-center font-mono text-xs tabular-nums text-ink focus:border-accent/60 focus:outline-none focus:ring-2 focus:ring-accent/20"
            aria-label={label}
          />
          <span className="text-xs text-ink-muted">{unit}</span>
        </div>
      </div>
      <div className="mt-3">
        <label htmlFor={rangeId} className="sr-only">{label}</label>
        <input
          id={rangeId}
          type="range"
          value={value}
          min={min}
          max={max}
          onChange={(event) => onChange(field, event.target.value)}
          className="range"
        />
      </div>
    </div>
  )
}

function ToggleItem({ field, label, isEnabled, onToggle }) {
  const labelId = `toggle-label-${field}`

  return (
    <div className="flex items-center justify-between gap-4">
      <span id={labelId} className="text-sm text-ink">{label}</span>
      <button
        type="button"
        role="switch"
        aria-checked={isEnabled}
        aria-labelledby={labelId}
        onClick={() => onToggle(field)}
        className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
          isEnabled ? 'border-accent/40 bg-accent' : 'border-hairline bg-raised'
        }`}
      >
        <span
          aria-hidden="true"
          className={`block h-4 w-4 rounded-full bg-canvas transition-transform ${
            isEnabled ? 'translate-x-[22px]' : 'translate-x-[3px]'
          }`}
        />
      </button>
    </div>
  )
}
