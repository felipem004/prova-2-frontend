import { useEffect, useRef, useState } from 'react'
import { isCancel } from 'axios'
import clientApi from '../api/_clientApi'
import { getErrorMessage } from '../utils/getErrorMessage'

type UseAxiosResult<T> = {
  data: T | null
  error: string
  isLoading: boolean
  refetch: () => void
}

export function useAxios<T>(url: string | null): UseAxiosResult<T> {
  const [data, setData] = useState<T | null>(null)
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(url !== null)
  const [attempt, setAttempt] = useState(0)
  const isMounted = useRef(true)

  useEffect(() => {
    isMounted.current = true
    return () => { isMounted.current = false }
  }, [])

  useEffect(() => {
    if (url === null) {
      setData(null)
      setIsLoading(false)
      return
    }
    const requestUrl: string = url
    const controller = new AbortController()
    const request = { isPending: true }

    async function load() {
      setIsLoading(true)
      setError('')
      try {
        const response = await clientApi.get<T>(requestUrl, { signal: controller.signal })
        request.isPending = false
        if (isMounted.current) setData(response.data)
      } catch (err) {
        if (isCancel(err)) return
        request.isPending = false
        if (isMounted.current) setError(getErrorMessage(err))
      }
      if (isMounted.current) setIsLoading(false)
    }

    load()

    return () => {
      if (request.isPending) controller.abort()
    }
  }, [url, attempt])

  const refetch = () => setAttempt((c) => c + 1)

  return { data, error, isLoading, refetch }
}
