import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { getMe, updateMe } from '../api/meApi'
import { Header } from '../components/Header'
import { Alert } from '../components/Alert'
import { checkAuthentication } from '../utils/checkAuthentication'
import { getErrorMessage } from '../utils/getErrorMessage'

checkAuthentication()

function ProfilePage(): React.JSX.Element {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const nameRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    getMe()
      .then((user) => {
        setName(user.name)
        setEmail(user.email)
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false))
  }, [])

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    if (!name.trim()) {
      setError('Nome é obrigatório')
      nameRef.current?.focus()
      return
    }
    setIsSaving(true)
    try {
      await updateMe({ name, email })
      setSuccess('Perfil atualizado!')
    } catch (err) {
      setError(getErrorMessage(err))
    }
    setIsSaving(false)
  }

  return (
    <>
      <Header />
      <div className="container mt-4" style={{ maxWidth: 500 }}>
        <h3>Meu Perfil</h3>
        <Alert message={error} />
        <Alert message={success} type="success" />
        {isLoading ? <p>Carregando…</p> : (
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label">Nome</label>
              <input ref={nameRef} className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="form-label">Email</label>
              <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
            </div>
            <button className="btn btn-primary" disabled={isSaving}>
              {isSaving ? 'Salvando…' : 'Salvar'}
            </button>
          </form>
        )}
      </div>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<ProfilePage />)
