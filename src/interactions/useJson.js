import { useEffect, useState } from 'react'

// Loads a JSON file from public/ once `enabled` is true. Stays null if it can't be loaded,
// so callers simply show nothing extra: the written result never depends on it.
export default function useJson(url, enabled) {
  const [data, setData] = useState(null)

  useEffect(() => {
    if (!enabled) return undefined
    const controller = new AbortController()
    fetch(url, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`${url}: ${r.status}`))))
      .then(setData)
      .catch((error) => {
        if (error.name !== 'AbortError') console.error(error)
      })
    return () => controller.abort()
  }, [url, enabled])

  return data
}
