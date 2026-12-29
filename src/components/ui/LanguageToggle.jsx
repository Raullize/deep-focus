'use client'

import { useLanguage } from '../../hooks/useLanguage'
import useTranslation from '../../i18n/useTranslation'

const LANGUAGES = ['pt', 'en']

export default function LanguageToggle() {
  const { language, changeLanguage } = useLanguage()
  const { t } = useTranslation()

  return (
    <div
      className="inline-flex items-center rounded-lg border border-hairline bg-surface p-0.5"
      role="group"
      aria-label={t('language')}
    >
      {LANGUAGES.map((code) => {
        const isActive = language === code
        return (
          <button
            key={code}
            type="button"
            onClick={() => changeLanguage(code)}
            aria-pressed={isActive}
            className={`h-8 rounded-md px-2.5 font-mono text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas ${
              isActive
                ? 'bg-raised text-ink'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {code}
          </button>
        )
      })}
    </div>
  )
}
