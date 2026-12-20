import { useEffect, useState } from 'react'
import { RECEPTION_ISO, WEDDING_ISO } from '../data/weddingData'

function computeCountdown() {
  const now = Date.now()
  const weddingMs = new Date(WEDDING_ISO).getTime()
  const receptionMs = new Date(RECEPTION_ISO).getTime()

  const diff = weddingMs - now

  if (diff > 0) {
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((diff / (1000 * 60)) % 60)
    const seconds = Math.floor((diff / 1000) % 60)
    return { phase: 'before_wedding', days, hours, minutes, seconds }
  }

  const sameWeddingDay = now < weddingMs + 1000 * 60 * 60 * 12
  if (sameWeddingDay) {
    return { phase: 'wedding_day', days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  if (now <= receptionMs + 1000 * 60 * 60 * 8) {
    return { phase: 'before_or_on_reception', days: 0, hours: 0, minutes: 0, seconds: 0 }
  }

  return { phase: 'completed', days: 0, hours: 0, minutes: 0, seconds: 0 }
}

export function useCountdown() {
  const [timeLeft, setTimeLeft] = useState(computeCountdown)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeCountdown())
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  return timeLeft
}
