'use client'

import { useState, useEffect, createContext, useContext } from 'react'

const LanguageContext = createContext(null)
const SUPPORTED_LANGUAGES = ['pt', 'en']

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState('pt')
  const [isInitialized, setIsInitialized] = useState(false)

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem('language')
      if (savedLanguage && SUPPORTED_LANGUAGES.includes(savedLanguage)) {
        setLanguage(savedLanguage)
      }
    } catch {
      // Keep the default language when storage is unavailable.
    }
    setIsInitialized(true)
  }, [])

  useEffect(() => {
    if (!isInitialized) return
    try {
      window.localStorage.setItem('language', language)
    } catch {
      // Storage is optional.
    }
    document.documentElement.lang = language
  }, [language, isInitialized])

  const changeLanguage = (nextLanguage) => {
    if (SUPPORTED_LANGUAGES.includes(nextLanguage)) {
      setLanguage(nextLanguage)
    }
  }

  const toggleLanguage = () => {
    setLanguage((current) => (current === 'pt' ? 'en' : 'pt'))
  }

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, toggleLanguage, isInitialized }}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
