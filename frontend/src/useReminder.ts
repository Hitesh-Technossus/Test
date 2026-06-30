import { useEffect, useRef, useState } from 'react'

const REMINDER_INTERVAL_MS = 30 * 60 * 1000

export function useReminder(pendingCount: number) {
  const [message, setMessage] = useState<string | null>(null)
  const pendingRef = useRef(pendingCount)
  pendingRef.current = pendingCount

  useEffect(() => {
    if (typeof Notification === 'undefined') return
    if (Notification.permission === 'default') {
      Notification.requestPermission().catch(() => undefined)
    }
  }, [])

  useEffect(() => {
    const fireReminder = () => {
      const count = pendingRef.current
      if (count <= 0) return
      const text = `You have ${count} pending task${count === 1 ? '' : 's'}.`
      setMessage(text)
      if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
        new Notification('Task reminder', { body: text })
      }
    }

    const timer = setInterval(fireReminder, REMINDER_INTERVAL_MS)
    return () => clearInterval(timer)
  }, [])

  const dismiss = () => setMessage(null)

  return { message, dismiss }
}
