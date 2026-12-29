'use client'

import { useLanguage } from '../hooks/useLanguage'
import ptTranslations from './pt.json'
import enTranslations from './en.json'

const translations = {
  pt: ptTranslations,
  en: enTranslations,
}

export default function useTranslation() {
  const { language, isInitialized } = useLanguage()
  const dictionary = translations[language] || translations.pt

  const t = (key) => {
    const value = key.split('.').reduce((current, segment) => {
      if (current && typeof current === 'object' && segment in current) {
        return current[segment]
      }
      return undefined
    }, dictionary)

    return typeof value === 'string' ? value : key
  }

  return { t, language, isInitialized }
}
