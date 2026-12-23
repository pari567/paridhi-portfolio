import { useEffect } from 'react'

// Small touch: the hero photo stamp tilts a little toward the mouse (desktop only, max ~4°).
// Writes a CSS variable, so React doesn't re-render on every mouse move.
const MAX = 4
const REST = 3

export default function usePhotoTilt(areaRef, targetRef, enabled) {
  useEffect(() => {
    const area = areaRef.current
    const target = targetRef.current
    if (!enabled || !area || !target) return
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)')
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!fine.matches || calm.matches) return

    let frame = 0
    const onMove = (e) => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const r = target.getBoundingClientRect()
        const dx = (e.clientX - (r.left + r.width / 2)) / (window.innerWidth / 2)
        const angle = Math.max(-MAX, Math.min(MAX, dx * MAX))
        target.style.setProperty('--tilt', `${angle.toFixed(2)}deg`)
      })
    }
    const onLeave = () => target.style.setProperty('--tilt', `${REST}deg`)
    area.addEventListener('pointermove', onMove)
    area.addEventListener('pointerleave', onLeave)
    return () => {
      cancelAnimationFrame(frame)
      area.removeEventListener('pointermove', onMove)
      area.removeEventListener('pointerleave', onLeave)
      target.style.removeProperty('--tilt')
    }
  }, [areaRef, targetRef, enabled])
}
