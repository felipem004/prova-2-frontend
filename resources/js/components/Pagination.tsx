import React from 'react'

interface PaginationProps {
  page: number
  next: number | null
  onPrev: () => void
  onNext: () => void
  isLoading: boolean
}

export function Pagination({ page, next, onPrev, onNext, isLoading }: PaginationProps): React.JSX.Element {
  return (
    <div className="d-flex gap-2 mt-3">
      <button
        className="btn btn-outline-secondary btn-sm"
        onClick={onPrev}
        disabled={page <= 1 || isLoading}
      >
        ← Anterior
      </button>
      <span className="align-self-center small">Página {page}</span>
      <button
        className="btn btn-outline-secondary btn-sm"
        onClick={onNext}
        disabled={next === null || isLoading}
      >
        Próxima →
      </button>
    </div>
  )
}
