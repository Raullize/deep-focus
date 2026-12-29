export const TIMER_MODES = {
  FOCUS: 'focus',
  SHORT_BREAK: 'shortBreak',
  LONG_BREAK: 'longBreak',
}

export const DEFAULT_SETTINGS = {
  focusTime: 25,
  shortBreakTime: 5,
  longBreakTime: 15,
  cyclesPerRound: 4,
  soundEnabled: true,
  autoStartNextCycle: false,
  notificationSound: 'notification1',
  showKeyboardShortcuts: true,
}

export const TIMING_LIMITS = {
  focusTime: { min: 1, max: 90 },
  shortBreakTime: { min: 1, max: 30 },
  longBreakTime: { min: 1, max: 60 },
  cyclesPerRound: { min: 1, max: 10 },
}

export const MODE_ACCENTS = {
  [TIMER_MODES.FOCUS]: '#7da7d1',
  [TIMER_MODES.SHORT_BREAK]: '#9db8d0',
  [TIMER_MODES.LONG_BREAK]: '#c4cfda',
}

const SOUND_IDS = Array.from({ length: 12 }, (_, index) => `notification${index + 1}`)

const NOTIFICATION_COPY = {
  pt: {
    focusEnd: {
      title: 'DeepFocus',
      body: 'Foco concluído. Hora da pausa.',
    },
    breakEnd: {
      title: 'DeepFocus',
      body: 'Pausa concluída. Hora de voltar ao foco.',
    },
  },
  en: {
    focusEnd: {
      title: 'DeepFocus',
      body: 'Focus finished. Time for a break.',
    },
    breakEnd: {
      title: 'DeepFocus',
      body: 'Break finished. Time to get back to focus.',
    },
  },
}

export function getModeDuration(settings, mode) {
  if (mode === TIMER_MODES.SHORT_BREAK) return settings.shortBreakTime
  if (mode === TIMER_MODES.LONG_BREAK) return settings.longBreakTime
  return settings.focusTime
}

export function normalizeSettings(raw) {
  const settings = { ...DEFAULT_SETTINGS }
  if (!raw || typeof raw !== 'object') return settings

  Object.entries(TIMING_LIMITS).forEach(([key, { min, max }]) => {
    const value = Number(raw[key])
    if (Number.isFinite(value) && value > 0) {
      settings[key] = Math.min(max, Math.max(min, Math.round(value)))
    }
  })

  if (typeof raw.soundEnabled === 'boolean') settings.soundEnabled = raw.soundEnabled
  if (typeof raw.autoStartNextCycle === 'boolean') settings.autoStartNextCycle = raw.autoStartNextCycle
  if (typeof raw.showKeyboardShortcuts === 'boolean') settings.showKeyboardShortcuts = raw.showKeyboardShortcuts
  if (SOUND_IDS.includes(raw.notificationSound)) settings.notificationSound = raw.notificationSound

  return settings
}

export function formatTime(seconds) {
  const safeSeconds = Number.isFinite(seconds) ? Math.max(0, Math.ceil(seconds)) : 0
  const hours = Math.floor(safeSeconds / 3600)
  const minutes = Math.floor((safeSeconds % 3600) / 60)
  const rest = safeSeconds % 60
  const pad = (value) => String(value).padStart(2, '0')

  return hours > 0
    ? `${pad(hours)}:${pad(minutes)}:${pad(rest)}`
    : `${pad(minutes)}:${pad(rest)}`
}

export function getNotificationCopy(language, completedMode) {
  const dictionary = NOTIFICATION_COPY[language] || NOTIFICATION_COPY.pt
  return completedMode === TIMER_MODES.FOCUS ? dictionary.focusEnd : dictionary.breakEnd
}
