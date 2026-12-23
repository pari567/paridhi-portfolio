import { useSyncExternalStore } from 'react'

// True when the visitor has asked their device for less motion.
const query = '(prefers-reduced-motion: reduce)'

function subscribe(callback) {
  const mq = window.matchMedia(query)
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

export default function useReducedMotion() {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false,
  )
}
