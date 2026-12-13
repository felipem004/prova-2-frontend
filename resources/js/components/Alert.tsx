import React from 'react'

interface AlertProps {
  message: string
  type?: 'danger' | 'success' | 'warning' | 'info'
}

export function Alert({ message, type = 'danger' }: AlertProps): React.JSX.Element | null {
  if (!message) return null
  return <div className={`alert alert-${type} py-2`} role="alert">{message}</div>
}
