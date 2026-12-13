import { useState, useCallback } from 'react'
import type { Paginated } from '../types/models'
import { getErrorMessage } from '../utils/getErrorMessage'

type UsePaginatedResult<T> = {
  data: T[]
  page: number
  total: number
  next: number | null
  isLoading: boolean
  error: string
  cacheHeader: string
  goToPage: (p: number) => void
  reload: () => void
}

export function usePaginated<T>(
  fetchFn: (page: number) => Promise<{ data: Paginated<T>; cacheHeader: string }>
): UsePaginatedResult<T> {
  const [page, setPage] = useState(1)
  const [result, setResult] = useState<Paginated<T>>({ page: 1, limit: 10, total: 0, next: null, data: [] })
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const [cacheHeader, setCacheHeader] = useState('')
  const [tick, setTick] = useState(0)

  const load = useCallback(
    async (p: number) => {
      setIsLoading(true)
      setError('')
      try {
        const { data, cacheHeader: header } = await fetchFn(p)
        setResult(data)
        setCacheHeader(header)
      } catch (err) {
        setError(getErrorMessage(err))
      }
      setIsLoading(false)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tick]
  )

  // Trigger on page or tick change
  useState(() => { load(page) })

  const goToPage = (p: number) => {
    setPage(p)
    load(p)
  }

  const reload = () => {
    setTick((t) => t + 1)
    load(page)
  }

  return {
    data: result.data,
    page: result.page,
    total: result.total,
    next: result.next,
    isLoading,
    error,
    cacheHeader,
    goToPage,
    reload,
  }
}
