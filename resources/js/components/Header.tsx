import React from 'react'
import clientApi from '../api/_clientApi'

export function Header(): React.JSX.Element {
  const handleLogout = async () => {
    document.cookie = 'auth_token=; path=/; max-age=0; SameSite=Strict'
    await clientApi.get('/logout').catch(() => null)
    window.location.href = '/login.html'
  }

  return (
    <nav className="navbar navbar-dark bg-dark px-3">
      <span className="navbar-brand">📚 Biblioteca</span>
      <div className="d-flex gap-2">
        <a href="/books.html" className="btn btn-sm btn-outline-light">Meus Livros</a>
        <a href="/authors.html" className="btn btn-sm btn-outline-light">Autores</a>
        <a href="/search.html" className="btn btn-sm btn-outline-light">Busca</a>
        <a href="/chat.html" className="btn btn-sm btn-outline-light">Chat</a>
        <a href="/profile.html" className="btn btn-sm btn-outline-light">Perfil</a>
        <button onClick={handleLogout} className="btn btn-sm btn-danger">Sair</button>
      </div>
    </nav>
  )
}
