import { useCallback, useEffect, useState } from 'react'
import { getJSON } from '../services/api.js'

export default function useApi(url) {
  const [state, setState] = useState({ data: null, error: null, loading: !!url })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    if (!url) return setState({ data: null, error: null, loading: false })
    const ctrl = new AbortController()
    setState({ data: null, error: null, loading: true })
    getJSON(url, ctrl.signal)
      .then((data) => setState({ data, error: null, loading: false }))
      .catch((e) => {
        if (e.name !== 'AbortError') setState({ data: null, error: e.message, loading: false })
      })
    return () => ctrl.abort()
  }, [url, attempt])

  return { ...state, retry: useCallback(() => setAttempt((n) => n + 1), []) }
}
