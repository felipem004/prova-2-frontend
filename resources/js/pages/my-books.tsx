import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { listMyBooks, createBook, updateBook, deleteBook } from '../api/booksApi'
import type { Book, BookCreate } from '../types/models'
import { Header } from '../components/Header'
import { Alert } from '../components/Alert'
import { checkAuthentication } from '../utils/checkAuthentication'
import { getErrorMessage } from '../utils/getErrorMessage'

checkAuthentication()

function MyBooksPage(): React.JSX.Element {
  const [books, setBooks] = useState<Book[]>([])
  const [page, setPage] = useState(1)
  const [next, setNext] = useState<number | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [editId, setEditId] = useState<number | null>(null)
  const [form, setForm] = useState<BookCreate>({ title: '', description: '' })
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  const load = async (p: number) => {
    setIsLoading(true)
    setError('')
    try {
      const { data } = await listMyBooks(p)
      setBooks(data.data)
      setNext(data.next)
      setPage(p)
    } catch (err) {
      setError(getErrorMessage(err))
    }
    setIsLoading(false)
  }

  useEffect(() => { load(1) }, [])

  const handleNew = () => { setEditId(0); setForm({ title: '', description: '' }); setSaveError('') }
  const handleEdit = (book: Book) => { setEditId(book.id); setForm({ title: book.title, description: book.description ?? '' }); setSaveError('') }
  const handleCancel = () => setEditId(null)

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaveError('')
    setIsSaving(true)
    try {
      if (editId === 0) {
        await createBook(form)
      }
      if (editId !== null && editId !== 0) {
        await updateBook(editId, form)
      }
      setEditId(null)
      await load(page)
    } catch (err) {
      setSaveError(getErrorMessage(err))
    }
    setIsSaving(false)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Remover este livro?')) return
    try {
      await deleteBook(id)
      await load(page)
    } catch (err) {
      setError(getErrorMessage(err))
    }
  }

  return (
    <>
      <Header />
      <div className="container mt-4">
        <div className="d-flex justify-content-between align-items-center mb-3">
          <h3>Meus Livros</h3>
          <button className="btn btn-success btn-sm" onClick={handleNew}>+ Novo livro</button>
        </div>
        <Alert message={error} />

        {editId !== null && (
          <div className="card p-3 mb-3">
            <h5>{editId === 0 ? 'Novo livro' : 'Editar livro'}</h5>
            <Alert message={saveError} />
            <form onSubmit={handleSave}>
              <div className="mb-2">
                <input className="form-control" placeholder="Título" value={form.title} onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))} required />
              </div>
              <div className="mb-2">
                <textarea className="form-control" placeholder="Descrição" value={form.description ?? ''} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
              </div>
              <button className="btn btn-primary btn-sm me-2" disabled={isSaving}>{isSaving ? 'Salvando…' : 'Salvar'}</button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleCancel}>Cancelar</button>
            </form>
          </div>
        )}

        {isLoading ? <p>Carregando…</p> : (
          <table className="table table-hover">
            <thead><tr><th>Título</th><th>Descrição</th><th>Ações</th></tr></thead>
            <tbody>
              {books.map((book) => (
                <tr key={book.id}>
                  <td>{book.title}</td>
                  <td className="text-muted small">{book.description ?? '—'}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(book)}>Editar</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(book.id)}>Excluir</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
        <div className="d-flex gap-2 mt-2">
          <button className="btn btn-sm btn-outline-secondary" disabled={page <= 1 || isLoading} onClick={() => load(page - 1)}>← Anterior</button>
          <button className="btn btn-sm btn-outline-secondary" disabled={next === null || isLoading} onClick={() => load(page + 1)}>Próxima →</button>
        </div>
      </div>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<MyBooksPage />)
