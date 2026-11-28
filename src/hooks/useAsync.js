import { useState, useEffect } from 'react'
export default function useAsync(fn, deps) {
  const [s, set] = useState({ data: null, loading: true, error: null })
  const [n, setN] = useState(0)
  useEffect(() => {
    const c = new AbortController()
    set((x) => ({ ...x, loading: true, error: null }))
    fn(c.signal).then((data) => !c.signal.aborted && set({ data, loading: false, error: null }))
      .catch((error) => { if (!c.signal.aborted && error.name !== 'AbortError') set({ data: null, loading: false, error }) })
    return () => c.abort()
  }, [...deps, n])
  return { ...s, retry: () => setN((x) => x + 1) }
}
