'use client'

import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Smartphone, X } from 'lucide-react'
import useTranslation from '../../i18n/useTranslation'

const WARNING_EXPIRATION_DAYS = 7

function checkMobile() {
  const userAgent = navigator.userAgent.toLowerCase()
  const isMobileDevice = /android|webos|iphone|ipad|ipod|blackberry|iemobile|opera mini/i.test(userAgent)
  return isMobileDevice || window.innerWidth < 768
}

function wasDismissedRecently() {
  try {
    const raw = window.localStorage.getItem('mobileWarningSeen')
    if (!raw) return false
    const data = JSON.parse(raw)
    const dismissedTime = new Date(data.timestamp).getTime()
    const elapsedDays = (Date.now() - dismissedTime) / (1000 * 3600 * 24)
    return elapsedDays < WARNING_EXPIRATION_DAYS
  } catch {
    return false
  }
}

export default function MobileWarning() {
  const [isMobile, setIsMobile] = useState(false)
  const [dismissed, setDismissed] = useState(false)
  const { t } = useTranslation()

  useEffect(() => {
    const update = () => setIsMobile(checkMobile())
    update()
    setDismissed(wasDismissedRecently())
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])

  const dismissWarning = () => {
    setDismissed(true)
    try {
      window.localStorage.setItem('mobileWarningSeen', JSON.stringify({
        timestamp: new Date().toISOString(),
        dismissed: true,
      }))
    } catch {
      // Dismissal is optional.
    }
  }

  if (!isMobile || dismissed) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto flex max-w-sm items-start gap-3 rounded-xl border border-hairline bg-surface p-4 shadow-panel sm:left-auto sm:right-6 sm:mx-0"
      role="status"
    >
      <Smartphone size={16} strokeWidth={1.5} className="mt-0.5 shrink-0 text-ink-muted" aria-hidden="true" />
      <p className="flex-1 text-sm leading-5 text-ink-secondary">{t('mobileWarning')}</p>
      <button
        type="button"
        onClick={dismissWarning}
        aria-label={t('close')}
        title={t('close')}
        className="-mr-1 -mt-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-raised hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
      >
        <X size={15} strokeWidth={1.5} />
      </button>
    </motion.div>
  )
}
