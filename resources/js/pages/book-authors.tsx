import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { listAuthors } from '../api/authorsApi'
import { listMyBooks, associateAuthor, dissociateAuthor } from '../api/booksApi'
import type { Author, Book } from '../types/models'
import { Header } from '../components/Header'
import { Alert } from '../components/Alert'
import { checkAuthentication } from '../utils/checkAuthentication'
import { getErrorMessage } from '../utils/getErrorMessage'

checkAuthentication()

const toggleId = (ids: number[], id: number): number[] => {
  const isSelected = ids.includes(id)
  if (isSelected) return ids.filter((i) => i !== id)
  return [...ids, id]
}

function BookAuthorsPage(): React.JSX.Element {
  const bookId = Number(new URLSearchParams(window.location.search).get('id') ?? '0')
  const [books, setBooks] = useState<Book[]>([])
  const [authors, setAuthors] = useState<Author[]>([])
  const [selectedBook, setSelectedBook] = useState<Book | null>(null)
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const init = async () => {
      setIsLoading(true)
      try {
        const [booksRes, authorsRes] = await Promise.all([listMyBooks(1, 100), listAuthors(1, 100)])
        setBooks(booksRes.data.data)
        setAuthors(authorsRes.data.data)
        const preBook = booksRes.data.data.find((b) => b.id === bookId) ?? null
        if (preBook) {
          setSelectedBook(preBook)
          setSelectedIds((preBook.authors ?? []).map((a) => a.id))
        }
      } catch (err) {
        setError(getErrorMessage(err))
      }
      setIsLoading(false)
    }
    init()
  }, [bookId])

  const handleSelectBook = (event: React.ChangeEvent<HTMLSelectElement>) => {
    const book = books.find((b) => b.id === Number(event.target.value)) ?? null
    setSelectedBook(book)
    setSelectedIds((book?.authors ?? []).map((a) => a.id))
    setError('')
    setSuccess('')
  }

  const handleToggle = (authorId: number) => {
    setSelectedIds((ids) => toggleId(ids, authorId))
  }

  const handleSave = async () => {
    if (!selectedBook) return
    setIsSaving(true)
    setError('')
    setSuccess('')
    try {
      const current = (selectedBook.authors ?? []).map((a) => a.id)
      const toAdd = selectedIds.filter((id) => !current.includes(id))
      const toRemove = current.filter((id) => !selectedIds.includes(id))
      await Promise.all([
        ...toAdd.map((id) => associateAuthor(selectedBook.id, id)),
        ...toRemove.map((id) => dissociateAuthor(selectedBook.id, id)),
      ])
      setSuccess('Autores atualizados!')
    } catch (err) {
      setError(getErrorMessage(err))
    }
    setIsSaving(false)
  }

  return (
    <>
      <Header />
      <div className="container mt-4" style={{ maxWidth: 600 }}>
        <h3>Autores por Livro</h3>
        <Alert message={error} />
        <Alert message={success} type="success" />
        {isLoading ? <p>Carregando…</p> : (
          <>
            <div className="mb-3">
              <label className="form-label">Escolha um livro</label>
              <select className="form-select" value={selectedBook?.id ?? ''} onChange={handleSelectBook}>
                <option value="">— selecione —</option>
                {books.map((b) => <option key={b.id} value={b.id}>{b.title}</option>)}
              </select>
            </div>
            {selectedBook && (
              <>
                <p className="text-muted small">Marque os autores deste livro:</p>
                {authors.map((a) => (
                  <div key={a.id} className="form-check">
                    <input
                      type="checkbox"
                      className="form-check-input"
                      id={`author-${a.id}`}
                      checked={selectedIds.includes(a.id)}
                      onChange={() => handleToggle(a.id)}
                    />
                    <label className="form-check-label" htmlFor={`author-${a.id}`}>{a.name}</label>
                  </div>
                ))}
                <button className="btn btn-primary mt-3" onClick={handleSave} disabled={isSaving}>
                  {isSaving ? 'Salvando…' : 'Salvar autores'}
                </button>
              </>
            )}
          </>
        )}
      </div>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<BookAuthorsPage />)
