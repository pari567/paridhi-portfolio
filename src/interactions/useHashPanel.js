import { useCallback, useEffect, useState } from 'react'

const fromHash = (ids) => {
  const id = window.location.hash.slice(1)
  return ids.includes(id) ? id : null
}
const withoutHash = () => window.location.pathname + window.location.search

// Which panel is open, kept in the address (#heartstrings), so a panel can be linked to and the
// browser's Back button closes it. `ids` must be the same array on every render.
export default function useHashPanel(ids) {
  const [openId, setOpenId] = useState(() => fromHash(ids))

  useEffect(() => {
    const sync = () => setOpenId(fromHash(ids))
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [ids])

  const open = useCallback((id) => {
    // Clear an older hash first (#projects from the menu), so closing leaves a clean address.
    window.history.replaceState(window.history.state, '', withoutHash())
    window.history.pushState({ panel: true }, '', `#${id}`)
    setOpenId(id)
  }, [])

  const close = useCallback(() => {
    setOpenId(null)
    // Opened from the page: step back, so Back doesn't need an extra press later.
    // Opened from a link: there is nothing of ours to go back to, so only drop the hash.
    if (window.history.state?.panel) window.history.back()
    else window.history.replaceState(null, '', withoutHash())
  }, [])

  return [openId, open, close]
}
