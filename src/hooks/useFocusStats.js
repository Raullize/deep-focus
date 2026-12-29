'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'

const ACTIVITY_KEY = 'deepfocus:activity'
const HISTORY_DAYS = 30

function toDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

function readActivity() {
  if (typeof window === 'undefined') return {}
  try {
    const raw = window.localStorage.getItem(ACTIVITY_KEY)
    const parsed = raw ? JSON.parse(raw) : {}
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

function pruneActivity(activity) {
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - HISTORY_DAYS)
  const cutoffKey = toDateKey(cutoff)

  return Object.fromEntries(
    Object.entries(activity).filter(([key]) => key >= cutoffKey),
  )
}

export default function useFocusStats() {
  const [activity, setActivity] = useState({})

  useEffect(() => {
    setActivity(readActivity())
  }, [])

  const recordSession = useCallback((minutes) => {
    const safeMinutes = Math.max(1, Math.round(Number(minutes) || 1))
    setActivity((current) => {
      const key = toDateKey()
      const day = current[key] || { sessions: 0, minutes: 0 }
      const next = pruneActivity({
        ...current,
        [key]: {
          sessions: day.sessions + 1,
          minutes: day.minutes + safeMinutes,
        },
      })

      try {
        window.localStorage.setItem(ACTIVITY_KEY, JSON.stringify(next))
      } catch {
        // Storage is optional.
      }

      return next
    })
  }, [])

  const todayKey = toDateKey()
  const today = activity[todayKey] || { sessions: 0, minutes: 0 }

  const week = useMemo(() => {
    return Array.from({ length: 7 }, (_, index) => {
      const date = new Date()
      date.setHours(12, 0, 0, 0)
      date.setDate(date.getDate() - (6 - index))
      const key = toDateKey(date)
      const day = activity[key] || { sessions: 0, minutes: 0 }
      return {
        key,
        date,
        sessions: day.sessions,
        minutes: day.minutes,
        isToday: index === 6,
      }
    })
  }, [activity])

  return { today, week, recordSession }
}
