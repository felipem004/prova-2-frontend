import React from 'react'

interface CacheLabelProps {
  value: string
}

export function CacheLabel({ value }: CacheLabelProps): React.JSX.Element | null {
  if (!value) return null
  const isHit = value.toUpperCase() === 'HIT'
  return (
    <span className={`badge ms-2 ${isHit ? 'bg-success' : 'bg-secondary'}`}>
      X-Cache: {value.toUpperCase()}
    </span>
  )
}
