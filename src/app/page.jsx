'use client'

import { useCallback, useEffect, useState } from 'react'
import ConfigPanel from '../components/ui/ConfigPanel'
import Controls from '../components/ui/Controls'
import FocusModeView from '../components/ui/FocusModeView'
import LoadingScreen from '../components/ui/LoadingScreen'
import MobileWarning from '../components/ui/MobileWarning'
import ModeSelector from '../components/ui/ModeSelector'
import OnboardingStepper from '../components/OnboardingStepper'
import { IntentionCard, ShortcutsCard, TodayCard } from '../components/ui/SessionPanel'
import TimerDisplay from '../components/ui/TimerDisplay'
import TopBar from '../components/ui/TopBar'
import useFocusStats from '../hooks/useFocusStats'
import useTimer from '../hooks/useTimer'
import useTranslation from '../i18n/useTranslation'
import { MODE_ACCENTS, TIMER_MODES } from '../lib/timer'

const INTENTION_KEY = 'deepfocus:intention'
const ONBOARDING_KEY = 'hasSeenOnboarding'

function CycleProgress({ cycle, totalCycles, mode, t }) {
  const completedCount = mode === TIMER_MODES.LONG_BREAK
    ? totalCycles
    : Math.max(0, cycle - 1)
  const currentCycle = mode === TIMER_MODES.FOCUS ? cycle : null

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {Array.from({ length: totalCycles }, (_, index) => {
          const position = index + 1
          const isDone = position <= completedCount
          const isCurrent = currentCycle === position

          return (
            <span
              key={position}
              className={`h-1 w-5 rounded-sm ${
                isDone ? 'bg-ink-secondary' : isCurrent ? 'bg-accent' : 'bg-raised'
              }`}
              style={isCurrent ? { backgroundColor: MODE_ACCENTS[mode] } : undefined}
            />
          )
        })}
      </div>
      <p className="font-mono text-xs text-ink-muted">
        {t('cycle')} {mode === TIMER_MODES.FOCUS ? cycle : completedCount}/{totalCycles}
      </p>
    </div>
  )
}

export default function Home() {
  const { t, language } = useTranslation()
  const [appReady, setAppReady] = useState(false)
  const [isSettingsOpen, setIsSettingsOpen] = useState(false)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [isFocusMode, setIsFocusMode] = useState(false)
  const [showOnboarding, setShowOnboarding] = useState(false)
  const [intention, setIntention] = useState('')

  const stats = useFocusStats()
  const {
    time,
    totalTime,
    mode,
    isActive,
    cycle,
    totalCycles,
    settings,
    updateSettings,
    startTimer,
    pauseTimer,
    resetTimer,
    skipToNext,
    switchMode,
  } = useTimer({ onFocusComplete: stats.recordSession })

  useEffect(() => {
    try {
      setIntention(window.localStorage.getItem(INTENTION_KEY) || '')
    } catch {
      // Storage is optional.
    }
  }, [])

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement))
    }
    document.addEventListener('fullscreenchange', handleFullscreenChange)
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange)
  }, [])

  const handleLoadingComplete = useCallback(() => {
    setAppReady(true)
    try {
      if (window.localStorage.getItem(ONBOARDING_KEY) !== 'true') {
        setShowOnboarding(true)
      }
    } catch {
      setShowOnboarding(true)
    }
  }, [])

  const closeOnboarding = useCallback(() => {
    setShowOnboarding(false)
    try {
      window.localStorage.setItem(ONBOARDING_KEY, 'true')
    } catch {
      // Storage is optional.
    }
  }, [])

  const handleIntentionChange = useCallback((value) => {
    setIntention(value)
    try {
      if (value) {
        window.localStorage.setItem(INTENTION_KEY, value)
      } else {
        window.localStorage.removeItem(INTENTION_KEY)
      }
    } catch {
      // Storage is optional.
    }
  }, [])

  const toggleFocusMode = useCallback(() => {
    setIsFocusMode((current) => !current)
    setIsSettingsOpen(false)
  }, [])

  const toggleFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen()
      } else if (document.exitFullscreen) {
        await document.exitFullscreen()
      }
    } catch {
      // Fullscreen may be blocked by the browser.
    }
  }, [])

  useEffect(() => {
    if (!appReady) return undefined

    const handleKeyDown = (event) => {
      if (event.defaultPrevented || event.repeat || event.metaKey || event.ctrlKey || event.altKey) {
        return
      }

      if (event.key === 'Escape') {
        if (isSettingsOpen) setIsSettingsOpen(false)
        else if (showOnboarding) closeOnboarding()
        else if (isFocusMode) setIsFocusMode(false)
        return
      }

      if (isSettingsOpen || showOnboarding) return

      const target = event.target
      const isTyping = target instanceof HTMLElement && (
        target.tagName === 'INPUT' ||
        target.tagName === 'TEXTAREA' ||
        target.tagName === 'SELECT' ||
        target.isContentEditable
      )
      if (isTyping) return

      switch (event.code) {
        case 'Space':
          event.preventDefault()
          if (isActive) pauseTimer()
          else startTimer()
          break
        case 'KeyR':
          resetTimer()
          break
        case 'KeyN':
          skipToNext()
          break
        case 'KeyS':
          if (!isFocusMode) setIsSettingsOpen(true)
          break
        case 'KeyF':
          toggleFullscreen()
          break
        case 'KeyM':
          toggleFocusMode()
          break
        case 'KeyH':
          setIsFocusMode(false)
          setShowOnboarding(true)
          break
        default:
          break
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [
    appReady,
    isSettingsOpen,
    showOnboarding,
    isFocusMode,
    isActive,
    pauseTimer,
    startTimer,
    resetTimer,
    skipToNext,
    toggleFocusMode,
    toggleFullscreen,
    closeOnboarding,
  ])

  if (!appReady) {
    return <LoadingScreen onLoadingComplete={handleLoadingComplete} />
  }

  if (isFocusMode) {
    return (
      <FocusModeView
        time={time}
        totalTime={totalTime}
        mode={mode}
        isActive={isActive}
        intention={intention}
        onStart={startTimer}
        onPause={pauseTimer}
        onExit={() => setIsFocusMode(false)}
      />
    )
  }

  return (
    <div
      className="flex min-h-[100dvh] flex-col"
      style={{ '--mode-accent': MODE_ACCENTS[mode] || MODE_ACCENTS.focus }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-1 flex-col px-4 sm:px-6 lg:px-8">
        <TopBar
          t={t}
          isFullscreen={isFullscreen}
          onHelp={() => setShowOnboarding(true)}
          onToggleFullscreen={toggleFullscreen}
          onOpenSettings={() => setIsSettingsOpen(true)}
        />

        <div className="grid flex-1 grid-cols-1 gap-6 py-6 lg:grid-cols-[minmax(0,1fr)_336px] lg:items-start lg:gap-8">
          <main className="flex min-h-[560px] flex-col items-center justify-center gap-6 rounded-2xl border border-hairline bg-surface px-4 py-8 sm:px-8 lg:sticky lg:top-6 lg:min-h-[calc(100dvh-112px)]">
            <ModeSelector mode={mode} onChange={switchMode} t={t} />

            {intention ? (
              <p className="max-w-md text-center text-sm leading-5 text-ink-secondary">
                {intention}
              </p>
            ) : null}

            <TimerDisplay time={time} totalTime={totalTime} mode={mode} />

            <div className="flex flex-col items-center gap-4">
              <CycleProgress cycle={cycle} totalCycles={totalCycles} mode={mode} t={t} />
              <Controls
                isActive={isActive}
                onStart={startTimer}
                onPause={pauseTimer}
                onReset={resetTimer}
                onSkip={skipToNext}
                onFocusMode={toggleFocusMode}
              />
            </div>
          </main>

          <aside className="flex flex-col gap-4 lg:sticky lg:top-6 lg:max-h-[calc(100dvh-112px)] lg:overflow-y-auto lg:pb-1 lg:pr-1">
            <IntentionCard value={intention} onChange={handleIntentionChange} t={t} />
            <TodayCard today={stats.today} week={stats.week} language={language} t={t} />
            {settings.showKeyboardShortcuts ? <ShortcutsCard t={t} /> : null}
          </aside>
        </div>
      </div>

      <MobileWarning />

      <ConfigPanel
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        settings={settings}
        onUpdateSettings={updateSettings}
      />

      {showOnboarding ? <OnboardingStepper onClose={closeOnboarding} /> : null}
    </div>
  )
}
