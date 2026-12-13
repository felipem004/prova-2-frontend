import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import { login, register } from '../api/authApi'
import { Alert } from '../components/Alert'
import { getErrorMessage } from '../utils/getErrorMessage'

function LoginPage(): React.JSX.Element {
  const [isRegister, setIsRegister] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [isLoading, setIsLoading] = useState(false)

  const handleLogin = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setIsLoading(true)
    try {
      await login(email, password)
      window.location.href = '/books.html'
    } catch (err) {
      setError(getErrorMessage(err))
    }
    setIsLoading(false)
  }

  const handleRegister = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError('')
    setSuccess('')
    setIsLoading(true)
    try {
      await register(name, email, password)
      setSuccess('Conta criada! Faça login.')
      setIsRegister(false)
    } catch (err) {
      setError(getErrorMessage(err))
    }
    setIsLoading(false)
  }

  const handleToggle = () => {
    setIsRegister((v) => !v)
    setError('')
    setSuccess('')
  }

  if (isRegister) {
    return (
      <div className="container mt-5" style={{ maxWidth: 400 }}>
        <h2>Criar conta</h2>
        <Alert message={error} />
        <form onSubmit={handleRegister}>
          <div className="mb-3">
            <label className="form-label">Nome</label>
            <input className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Email</label>
            <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>
          <div className="mb-3">
            <label className="form-label">Senha</label>
            <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>
          <button className="btn btn-success w-100" disabled={isLoading}>
            {isLoading ? 'Criando…' : 'Criar conta'}
          </button>
        </form>
        <p className="mt-3 text-center">
          <button className="btn btn-link p-0" onClick={handleToggle}>Já tenho conta</button>
        </p>
      </div>
    )
  }

  return (
    <div className="container mt-5" style={{ maxWidth: 400 }}>
      <h2>📚 Biblioteca</h2>
      <Alert message={error} />
      <Alert message={success} type="success" />
      <form onSubmit={handleLogin}>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Senha</label>
          <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button className="btn btn-primary w-100" disabled={isLoading}>
          {isLoading ? 'Entrando…' : 'Entrar'}
        </button>
      </form>
      <p className="mt-3 text-center">
        <button className="btn btn-link p-0" onClick={handleToggle}>Criar conta</button>
      </p>
    </div>
  )
}

createRoot(document.getElementById('root')!).render(<LoginPage />)
