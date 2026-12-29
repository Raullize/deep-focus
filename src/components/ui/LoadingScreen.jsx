'use client'

import { useEffect, useRef } from 'react'
import useTranslation from '../../i18n/useTranslation'
import { LogoMark } from './Logo'

export default function LoadingScreen({ onLoadingComplete }) {
  const { t } = useTranslation()
  const onLoadingCompleteRef = useRef(onLoadingComplete)

  useEffect(() => {
    onLoadingCompleteRef.current = onLoadingComplete
  }, [onLoadingComplete])

  useEffect(() => {
    const timeout = window.setTimeout(() => {
      onLoadingCompleteRef.current?.()
    }, 700)
    return () => window.clearTimeout(timeout)
  }, [])

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-canvas px-6"
      role="status"
      aria-live="polite"
    >
      <LogoMark className="h-9 w-9 text-accent" />
      <p className="mt-4 text-lg font-semibold tracking-tight text-ink">DeepFocus</p>
      <p className="mt-1 text-sm text-ink-muted">{t('loading')}</p>
      <div className="mt-6 h-px w-32 overflow-hidden bg-hairline" aria-hidden="true">
        <div className="h-full w-full origin-left animate-loading-bar bg-accent" />
      </div>
    </div>
  )
}
