import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { uploadCover, getCoverBlob } from '../api/booksApi'
import { Header } from '../components/Header'
import { Alert } from '../components/Alert'
import { checkAuthentication } from '../utils/checkAuthentication'
import { getErrorMessage } from '../utils/getErrorMessage'

checkAuthentication()

const ALLOWED = ['image/jpeg', 'image/png', 'image/gif', 'image/webp']

function CoverPage(): React.JSX.Element {
  const bookId = Number(new URLSearchParams(window.location.search).get('id') ?? '0')
  const [preview, setPreview] = useState<string | null>(null)
  const [saved, setSaved] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!bookId) { setIsLoading(false); return }
    getCoverBlob(bookId)
      .then((url) => setSaved(url))
      .catch(() => null)
      .finally(() => setIsLoading(false))
  }, [bookId])

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0]
    if (!selected) return
    if (!ALLOWED.includes(selected.type)) {
      setError('Extensão inválida. Use jpg, png, gif ou webp.')
      return
    }
    setError('')
    setFile(selected)
    setPreview(URL.createObjectURL(selected))
  }

  const handleUpload = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!file) { setError('Selecione uma imagem'); return }
    setIsSaving(true)
    setError('')
    setSuccess('')
    try {
      await uploadCover(bookId, file)
      const url = await getCoverBlob(bookId)
      setSaved(url)
      setSuccess('Capa salva!')
    } catch (err) {
      setError(getErrorMessage(err))
    }
    setIsSaving(false)
  }

  return (
    <>
      <Header />
      <div className="container mt-4" style={{ maxWidth: 500 }}>
        <h3>Capa do Livro</h3>
        <Alert message={error} />
        <Alert message={success} type="success" />
        {isLoading ? <p>Carregando…</p> : (
          <>
            {saved && (
              <div className="mb-3">
                <p className="text-muted small">Capa atual:</p>
                <img src={saved} alt="Capa" className="img-thumbnail" style={{ maxHeight: 200 }} />
              </div>
            )}
            <form onSubmit={handleUpload}>
              <div className="mb-3">
                <label className="form-label">Nova capa</label>
                <input type="file" className="form-control" accept=".jpg,.jpeg,.png,.gif,.webp" onChange={handleFileChange} />
              </div>
              {preview && (
                <div className="mb-3">
                  <p className="text-muted small">Preview:</p>
                  <img src={preview} alt="Preview" className="img-thumbnail" style={{ maxHeight: 200 }} />
                </div>
              )}
              <button className="btn btn-primary" disabled={isSaving || !file}>
                {isSaving ? 'Enviando…' : 'Enviar capa'}
              </button>
            </form>
          </>
        )}
      </div>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<CoverPage />)
