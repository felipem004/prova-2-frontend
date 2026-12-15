import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { listAuthors, createAuthor, updateAuthor, deleteAuthor } from '../api/authorsApi'
import type { Author, AuthorCreate } from '../types/models'
import { Header } from '../components/Header'
import { Alert } from '../components/Alert'
import { CacheLabel } from '../components/CacheLabel'
import { checkAuthentication } from '../utils/checkAuthentication'
import { getErrorMessage } from '../utils/getErrorMessage'

checkAuthentication()

function AuthorsPage(): React.JSX.Element {
  const [authors, setAuthors] = useState<Author[]>([])
  const [page, setPage] = useState(1)
  const [next, setNext] = useState<number | null>(null)
  const [cacheHeader, setCacheHeader] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [editId, setEditId] = useState<number | null>(null)
  const [form, setForm] = useState<AuthorCreate>({ name: '', bio: '' })
  const [isSaving, setIsSaving] = useState(false)
  const [saveError, setSaveError] = useState('')

  const load = async (p: number) => {
    setIsLoading(true)
    setError('')
    try {
      const { data, cacheHeader: ch } = await listAuthors(p)
      setAuthors(data.data)
      setNext(data.next)
      setCacheHeader(ch)
      setPage(p)
    } catch (err) {
      setError(getErrorMessage(err))
    }
    setIsLoading(false)
  }

  useEffect(() => { load(1) }, [])

  const handleNew = () => { setEditId(0); setForm({ name: '', bio: '' }); setSaveError('') }
  const handleEdit = (a: Author) => { setEditId(a.id); setForm({ name: a.name, bio: a.bio ?? '' }); setSaveError('') }
  const handleCancel = () => setEditId(null)

  const handleSave = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaveError('')
    setIsSaving(true)
    try {
      if (editId === 0) {
        await createAuthor(form)
      }
      if (editId !== null && editId !== 0) {
        await updateAuthor(editId, form)
      }
      setEditId(null)
      await load(page)
    } catch (err) {
      setSaveError(getErrorMessage(err))
    }
    setIsSaving(false)
  }

  const handleDelete = async (id: number) => {
    if (!confirm('Remover este autor?')) return
    try {
      await deleteAuthor(id)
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
          <h3>Autores <CacheLabel value={cacheHeader} /></h3>
          <button className="btn btn-success btn-sm" onClick={handleNew}>+ Novo autor</button>
        </div>
        <Alert message={error} />

        {editId !== null && (
          <div className="card p-3 mb-3">
            <h5>{editId === 0 ? 'Novo autor' : 'Editar autor'}</h5>
            <Alert message={saveError} />
            <form onSubmit={handleSave}>
              <div className="mb-2">
                <input className="form-control" placeholder="Nome" value={form.name} onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))} required />
              </div>
              <div className="mb-2">
                <textarea className="form-control" placeholder="Bio" value={form.bio ?? ''} onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))} />
              </div>
              <button className="btn btn-primary btn-sm me-2" disabled={isSaving}>{isSaving ? 'Salvando…' : 'Salvar'}</button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={handleCancel}>Cancelar</button>
            </form>
          </div>
        )}

        {isLoading ? <p>Carregando…</p> : (
          <table className="table table-hover">
            <thead><tr><th>Nome</th><th>Bio</th><th>Ações</th></tr></thead>
            <tbody>
              {authors.map((a) => (
                <tr key={a.id}>
                  <td>{a.name}</td>
                  <td className="text-muted small">{a.bio ?? '—'}</td>
                  <td>
                    <button className="btn btn-sm btn-outline-primary me-1" onClick={() => handleEdit(a)}>Editar</button>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(a.id)}>Excluir</button>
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

createRoot(document.getElementById('root')!).render(<AuthorsPage />)
