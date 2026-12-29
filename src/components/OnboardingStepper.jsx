'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Bell,
  BellOff,
  Coffee,
  Droplets,
  Focus,
  Github,
  Globe,
  Keyboard,
  Linkedin,
  Moon,
  Play,
  SlidersHorizontal,
  Target,
  Timer,
  Wind,
  X,
} from 'lucide-react'
import useTranslation from '../i18n/useTranslation'
import { LogoMark } from './ui/Logo'

const TOTAL_STEPS = 5

function InfoRow({ icon: Icon, children }) {
  return (
    <div className="flex gap-3">
      <Icon size={16} strokeWidth={1.5} className="mt-1 shrink-0 text-ink-muted" aria-hidden="true" />
      <p className="text-sm leading-6 text-ink-secondary">{children}</p>
    </div>
  )
}

function StepTitle({ children }) {
  return (
    <h2 id="onboarding-title" className="text-lg font-medium text-ink">
      {children}
    </h2>
  )
}

export default function OnboardingStepper({ onClose }) {
  const { t } = useTranslation()
  const [step, setStep] = useState(0)

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [])

  const steps = [
    <div key="welcome" className="flex flex-col items-start">
      <LogoMark className="h-10 w-10 text-accent" />
      <div className="mt-5">
        <StepTitle>{t('onboarding.welcomeTitle')}</StepTitle>
      </div>
      <p className="mt-3 text-sm leading-6 text-ink-secondary">
        {t('onboarding.welcomeDescription')}
      </p>
    </div>,

    <div key="how" className="flex flex-col items-start">
      <StepTitle>{t('onboarding.howItWorks')}</StepTitle>
      <div className="mt-5 flex flex-col gap-4">
        <InfoRow icon={Timer}>{t('onboarding.focusBlocks')}</InfoRow>
        <InfoRow icon={Coffee}>{t('onboarding.shortBreaks')}</InfoRow>
        <InfoRow icon={Moon}>{t('onboarding.longBreaks')}</InfoRow>
        <InfoRow icon={SlidersHorizontal}>{t('onboarding.customizableTimes')}</InfoRow>
      </div>
    </div>,

    <div key="tips" className="flex flex-col items-start">
      <StepTitle>{t('onboarding.tips')}</StepTitle>
      <div className="mt-5 flex flex-col gap-4">
        <InfoRow icon={Droplets}>{t('onboarding.tipHydrate')}</InfoRow>
        <InfoRow icon={BellOff}>{t('onboarding.tipNotifications')}</InfoRow>
        <InfoRow icon={Target}>{t('onboarding.tipDefineGoals')}</InfoRow>
        <InfoRow icon={Wind}>{t('onboarding.tipRelax')}</InfoRow>
        <InfoRow icon={Bell}>{t('onboarding.notificationPermission')}</InfoRow>
      </div>
    </div>,

    <div key="controls" className="flex flex-col items-start">
      <StepTitle>{t('onboarding.controls')}</StepTitle>
      <div className="mt-5 flex flex-col gap-4">
        <InfoRow icon={Play}>{t('onboarding.controlsTimer')}</InfoRow>
        <InfoRow icon={SlidersHorizontal}>{t('onboarding.controlsSettings')}</InfoRow>
        <InfoRow icon={Focus}>{t('onboarding.controlsFocusMode')}</InfoRow>
        <InfoRow icon={Keyboard}>{t('onboarding.controlsKeyboard')}</InfoRow>
      </div>
      <p className="mt-5 text-sm leading-6 text-ink-muted">
        {t('onboarding.readyToStart')}
      </p>
    </div>,

    <div key="about" className="flex flex-col items-start">
      <StepTitle>{t('onboarding.about')}</StepTitle>
      <p className="mt-3 text-sm leading-6 text-ink-secondary">
        {t('onboarding.thankYou')}
      </p>
      <div className="mt-5 flex flex-wrap gap-4">
        <a
          href="https://github.com/Raullize"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink"
        >
          <Github size={15} strokeWidth={1.5} aria-hidden="true" />
          GitHub
        </a>
        <a
          href="https://www.linkedin.com/in/raullizeteixeira/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink"
        >
          <Linkedin size={15} strokeWidth={1.5} aria-hidden="true" />
          LinkedIn
        </a>
        <a
          href="https://raul-lize-portfolio.vercel.app"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-ink"
        >
          <Globe size={15} strokeWidth={1.5} aria-hidden="true" />
          Portfolio
        </a>
      </div>
    </div>,
  ]

  const isLastStep = step === TOTAL_STEPS - 1

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
      <motion.div
        role="dialog"
        aria-modal="true"
        aria-labelledby="onboarding-title"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-md rounded-2xl border border-hairline bg-canvas p-6 shadow-panel sm:p-7"
      >
        <div className="flex items-center justify-between">
          <span className="font-mono text-xs text-ink-muted">
            {step + 1} / {TOTAL_STEPS}
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('close')}
            title={t('close')}
            className="-mr-1 inline-flex h-8 w-8 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-raised hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <X size={17} strokeWidth={1.5} />
          </button>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="min-h-[272px] pt-6"
          >
            {steps[step]}
          </motion.div>
        </AnimatePresence>

        <div className="mt-6 flex items-center justify-between gap-3 border-t border-hairline pt-5">
          <button
            type="button"
            onClick={() => setStep((current) => Math.max(0, current - 1))}
            disabled={step === 0}
            className="disabled:invisible inline-flex h-10 items-center gap-1.5 rounded-lg px-3 text-sm text-ink-secondary transition-colors hover:bg-raised hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
          >
            <ArrowLeft size={15} strokeWidth={1.5} />
            {t('back')}
          </button>

          <div className="flex items-center gap-2">
            {!isLastStep ? (
              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-10 items-center rounded-lg px-3 text-sm text-ink-muted transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
              >
                {t('skipTutorial')}
              </button>
            ) : null}
            <button
              type="button"
              onClick={() => (isLastStep ? onClose() : setStep((current) => current + 1))}
              className="inline-flex h-10 items-center gap-2 rounded-lg bg-ink px-4 text-sm font-medium text-canvas transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              {isLastStep ? t('finish') : t('continue')}
              <ArrowRight size={15} strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  )
}
