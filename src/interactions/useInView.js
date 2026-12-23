import { useEffect, useRef, useState } from 'react'

// True once the element has come into view (and stays true). `rootMargin` can widen the area,
// for example '600px 0px' to start loading something just before it is needed.
export default function useInView({ rootMargin = '0px', threshold = 0 } = {}) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    if (seen || !ref.current) return undefined
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setSeen(true)
      },
      { rootMargin, threshold },
    )
    observer.observe(ref.current)
    return () => observer.disconnect()
  }, [seen, rootMargin, threshold])

  return [ref, seen]
}
