'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import {
  DEFAULT_SETTINGS,
  TIMER_MODES,
  getModeDuration,
  getNotificationCopy,
  normalizeSettings,
} from '../lib/timer'

const SETTINGS_KEY = 'pomodoroSettings'
const END_TIME_KEY = 'timerEndTime'

function readStoredSettings() {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY)
    return raw ? normalizeSettings(JSON.parse(raw)) : DEFAULT_SETTINGS
  } catch {
    return DEFAULT_SETTINGS
  }
}

function clearStoredEndTime() {
  try {
    window.localStorage.removeItem(END_TIME_KEY)
  } catch {
    // Storage may be unavailable in private browsing.
  }
}

function getDocumentLanguage() {
  if (typeof document !== 'undefined' && document.documentElement.lang.startsWith('en')) {
    return 'en'
  }
  return 'pt'
}

export default function useTimer({ onFocusComplete } = {}) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS)
  const [mode, setMode] = useState(TIMER_MODES.FOCUS)
  const [time, setTime] = useState(DEFAULT_SETTINGS.focusTime * 60)
  const [totalTime, setTotalTime] = useState(DEFAULT_SETTINGS.focusTime * 60)
  const [isActive, setIsActive] = useState(false)
  const [cycle, setCycle] = useState(1)

  const settingsRef = useRef(settings)
  const modeRef = useRef(mode)
  const cycleRef = useRef(cycle)
  const timeRef = useRef(time)
  const targetEndTimeRef = useRef(null)
  const intervalRef = useRef(null)
  const autoStartRef = useRef(null)
  const initializedRef = useRef(false)
  const onFocusCompleteRef = useRef(onFocusComplete)

  const audioContextRef = useRef(null)
  const audioBufferRef = useRef(null)
  const audioLoadedSoundRef = useRef(null)
  const audioLoadingSoundRef = useRef(null)
  const audioElementRef = useRef(null)
  const audioUnlockedRef = useRef(false)
  const audioAttemptedRef = useRef(false)

  useEffect(() => {
    onFocusCompleteRef.current = onFocusComplete
  }, [onFocusComplete])

  useEffect(() => {
    settingsRef.current = settings
  }, [settings])

  useEffect(() => {
    modeRef.current = mode
  }, [mode])

  useEffect(() => {
    cycleRef.current = cycle
  }, [cycle])

  useEffect(() => {
    timeRef.current = time
  }, [time])

  const clearAutoStart = useCallback(() => {
    if (autoStartRef.current) {
      window.clearTimeout(autoStartRef.current)
      autoStartRef.current = null
    }
  }, [])

  const stopInterval = useCallback(() => {
    if (intervalRef.current) {
      window.clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const loadAudioBuffer = useCallback(async (soundId) => {
    if (!audioContextRef.current || !soundId) return null
    try {
      const response = await fetch(`/notifications/${soundId}.mp3`)
      const arrayBuffer = await response.arrayBuffer()
      return await audioContextRef.current.decodeAudioData(arrayBuffer)
    } catch {
      return null
    }
  }, [])

  const initAudioContext = useCallback(() => {
    if (typeof window === 'undefined') return
    const AudioCtx = window.AudioContext || window.webkitAudioContext
    if (!AudioCtx) return

    if (!audioContextRef.current) {
      if (audioAttemptedRef.current) return
      audioAttemptedRef.current = true
      try {
        audioContextRef.current = new AudioCtx()
      } catch {
        return
      }
    }

    const context = audioContextRef.current
    if (context.state === 'suspended') {
      context.resume().catch(() => {})
    }

    const { soundEnabled, notificationSound } = settingsRef.current
    if (
      soundEnabled &&
      notificationSound &&
      audioLoadedSoundRef.current !== notificationSound &&
      audioLoadingSoundRef.current !== notificationSound
    ) {
      audioLoadingSoundRef.current = notificationSound
      loadAudioBuffer(notificationSound).then((buffer) => {
        audioLoadingSoundRef.current = null
        if (buffer) {
          audioBufferRef.current = buffer
          audioLoadedSoundRef.current = notificationSound
        }
      })
    }
  }, [loadAudioBuffer])

  const unlockAudio = useCallback(() => {
    initAudioContext()
    const context = audioContextRef.current
    if (!context || audioUnlockedRef.current) return

    try {
      const buffer = context.createBuffer(1, 1, 22050)
      const source = context.createBufferSource()
      source.buffer = buffer
      source.connect(context.destination)
      source.start(0)
      audioUnlockedRef.current = true
    } catch {
      // Audio unlocking is best effort.
    }
  }, [initAudioContext])

  const requestNotificationPermission = useCallback(async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) return 'default'
    if (Notification.permission === 'granted' || Notification.permission === 'denied') {
      return Notification.permission
    }
    try {
      return await Notification.requestPermission()
    } catch {
      return 'default'
    }
  }, [])

  const playNotificationSound = useCallback((completedMode, currentSettings) => {
    if (!currentSettings.soundEnabled) return

    const copy = getNotificationCopy(getDocumentLanguage(), completedMode)

    if ('Notification' in window && Notification.permission === 'granted') {
      try {
        const notification = new Notification(copy.title, {
          body: copy.body,
          icon: '/logos/logo.svg',
          silent: true,
        })
        window.setTimeout(() => notification.close(), 5000)
      } catch {
        // Notifications are optional.
      }
    }

    initAudioContext()
    const context = audioContextRef.current
    const bufferReady =
      context &&
      audioBufferRef.current &&
      audioLoadedSoundRef.current === currentSettings.notificationSound

    if (bufferReady) {
      try {
        if (context.state === 'suspended') context.resume()
        const source = context.createBufferSource()
        const gain = context.createGain()
        gain.gain.value = 1
        source.buffer = audioBufferRef.current
        source.connect(gain)
        gain.connect(context.destination)
        source.start(0)
        return
      } catch {
        // Fall back to the HTML audio element below.
      }
    }

    const audioElement = audioElementRef.current
    if (audioElement) {
      try {
        audioElement.currentTime = 0
        audioElement.volume = 1
        audioElement.src = `/notifications/${currentSettings.notificationSound}.mp3`
        audioElement.play().catch(() => {})
      } catch {
        // Sound is optional.
      }
    }
  }, [initAudioContext])

  const handleTimerCompletion = useCallback(() => {
    const completedMode = modeRef.current
    const currentSettings = settingsRef.current
    const completedCycle = cycleRef.current

    targetEndTimeRef.current = null
    clearStoredEndTime()
    stopInterval()
    playNotificationSound(completedMode, currentSettings)

    if (completedMode === TIMER_MODES.FOCUS) {
      onFocusCompleteRef.current?.(currentSettings.focusTime)
    }

    let nextMode = TIMER_MODES.FOCUS
    let nextCycle = completedCycle

    if (completedMode === TIMER_MODES.FOCUS) {
      if (completedCycle >= currentSettings.cyclesPerRound) {
        nextMode = TIMER_MODES.LONG_BREAK
        nextCycle = 1
      } else {
        nextMode = TIMER_MODES.SHORT_BREAK
        nextCycle = completedCycle + 1
      }
    } else if (completedMode === TIMER_MODES.LONG_BREAK) {
      nextCycle = 1
    }

    modeRef.current = nextMode
    cycleRef.current = nextCycle
    setMode(nextMode)
    setCycle(nextCycle)

    const nextSeconds = getModeDuration(currentSettings, nextMode) * 60
    timeRef.current = nextSeconds
    setTime(nextSeconds)
    setTotalTime(nextSeconds)
    setIsActive(false)

    if (currentSettings.autoStartNextCycle) {
      autoStartRef.current = window.setTimeout(() => {
        autoStartRef.current = null
        setIsActive(true)
      }, 200)
    }
  }, [playNotificationSound, stopInterval])

  useEffect(() => {
    if (initializedRef.current) return
    initializedRef.current = true

    const savedSettings = readStoredSettings()
    const initialSeconds = getModeDuration(savedSettings, TIMER_MODES.FOCUS) * 60

    settingsRef.current = savedSettings
    setSettings(savedSettings)
    timeRef.current = initialSeconds
    setTime(initialSeconds)
    setTotalTime(initialSeconds)
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return undefined

    const audioElement = audioElementRef.current || new Audio()
    audioElementRef.current = audioElement

    if (settings.soundEnabled) {
      audioElement.src = `/notifications/${settings.notificationSound}.mp3`
      audioElement.load()
      if (audioContextRef.current) initAudioContext()
    }

    return undefined
  }, [settings.soundEnabled, settings.notificationSound, initAudioContext])

  useEffect(() => {
    if (!isActive) return undefined

    if (targetEndTimeRef.current === null) {
      targetEndTimeRef.current = Date.now() + Math.max(0, timeRef.current) * 1000
      try {
        window.localStorage.setItem(END_TIME_KEY, String(targetEndTimeRef.current))
      } catch {
        // Storage is optional.
      }
    }

    const tick = () => {
      const endTime = targetEndTimeRef.current
      if (endTime === null) return

      const remaining = Math.max(0, (endTime - Date.now()) / 1000)
      timeRef.current = remaining
      setTime(remaining)

      if (remaining <= 0.05) {
        handleTimerCompletion()
      }
    }

    tick()
    intervalRef.current = window.setInterval(tick, 250)

    return () => stopInterval()
  }, [isActive, handleTimerCompletion, stopInterval])

  useEffect(() => {
    return () => {
      clearAutoStart()
      stopInterval()
      try {
        if (audioElementRef.current) {
          audioElementRef.current.pause()
          audioElementRef.current.src = ''
        }
        if (audioContextRef.current) {
          audioContextRef.current.close()
        }
      } catch {
        // Ignore cleanup errors.
      }
    }
  }, [clearAutoStart, stopInterval])

  const startTimer = useCallback(() => {
    clearAutoStart()
    unlockAudio()
    initAudioContext()

    if (
      settingsRef.current.soundEnabled &&
      typeof Notification !== 'undefined' &&
      Notification.permission === 'default'
    ) {
      requestNotificationPermission()
    }

    if (timeRef.current <= 0) return
    targetEndTimeRef.current = null
    setIsActive(true)
  }, [clearAutoStart, initAudioContext, requestNotificationPermission, unlockAudio])

  const pauseTimer = useCallback(() => {
    const endTime = targetEndTimeRef.current
    if (endTime !== null) {
      const remaining = Math.max(0, (endTime - Date.now()) / 1000)
      timeRef.current = remaining
      setTime(remaining)
    }

    targetEndTimeRef.current = null
    clearStoredEndTime()
    clearAutoStart()
    setIsActive(false)
  }, [clearAutoStart])

  const applyMode = useCallback((nextMode, nextCycle) => {
    clearAutoStart()
    stopInterval()
    clearStoredEndTime()
    targetEndTimeRef.current = null
    setIsActive(false)

    modeRef.current = nextMode
    cycleRef.current = nextCycle
    setMode(nextMode)
    setCycle(nextCycle)

    const nextSeconds = getModeDuration(settingsRef.current, nextMode) * 60
    timeRef.current = nextSeconds
    setTime(nextSeconds)
    setTotalTime(nextSeconds)
  }, [clearAutoStart, stopInterval])

  const resetTimer = useCallback(() => {
    applyMode(modeRef.current, cycleRef.current)
  }, [applyMode])

  const switchMode = useCallback((nextMode) => {
    applyMode(nextMode, cycleRef.current)
  }, [applyMode])

  const skipToNext = useCallback(() => {
    const currentMode = modeRef.current
    const currentCycle = cycleRef.current
    const currentSettings = settingsRef.current

    if (currentMode === TIMER_MODES.FOCUS) {
      if (currentCycle >= currentSettings.cyclesPerRound) {
        applyMode(TIMER_MODES.LONG_BREAK, 1)
      } else {
        applyMode(TIMER_MODES.SHORT_BREAK, currentCycle)
      }
      return
    }

    if (currentMode === TIMER_MODES.SHORT_BREAK) {
      applyMode(TIMER_MODES.FOCUS, Math.min(currentCycle + 1, currentSettings.cyclesPerRound))
      return
    }

    applyMode(TIMER_MODES.FOCUS, 1)
  }, [applyMode])

  const updateSettings = useCallback((nextSettings) => {
    const currentSettings = settingsRef.current
    const validated = normalizeSettings(nextSettings)
    const timingChanged = ['focusTime', 'shortBreakTime', 'longBreakTime', 'cyclesPerRound']
      .some((key) => validated[key] !== currentSettings[key])

    settingsRef.current = validated
    setSettings(validated)

    try {
      window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(validated))
    } catch {
      // Storage is optional.
    }

    if (!timingChanged) return

    applyMode(modeRef.current, 1)
  }, [applyMode])

  return {
    time,
    totalTime,
    mode,
    isActive,
    cycle,
    totalCycles: settings.cyclesPerRound,
    settings,
    updateSettings,
    startTimer,
    pauseTimer,
    resetTimer,
    skipToNext,
    switchMode,
  }
}
