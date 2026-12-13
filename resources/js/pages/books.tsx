import React, { useState, useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { listMyBooks } from '../api/booksApi'
import type { Book, Paginated } from '../types/models'
import { Header } from '../components/Header'
import { Alert } from '../components/Alert'
import { CacheLabel } from '../components/CacheLabel'
import { Pagination } from '../components/Pagination'
import { checkAuthentication } from '../utils/checkAuthentication'
import { getErrorMessage } from '../utils/getErrorMessage'

checkAuthentication()

function BooksPage(): React.JSX.Element {
  const [page, setPage] = useState(1)
  const [result, setResult] = useState<Paginated<Book> | null>(null)
  const [cacheHeader, setCacheHeader] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const load = async (p: number) => {
    setIsLoading(true)
    setError('')
    try {
      const { data, cacheHeader: ch } = await listMyBooks(p)
      setResult(data)
      setCacheHeader(ch)
      setPage(p)
    } catch (err) {
      setError(getErrorMessage(err))
    }
    setIsLoading(false)
  }

  useEffect(() => { load(1) }, [])

  return (
    <>
      <Header />
      <div className="container mt-4">
        <h3>Meus Livros <CacheLabel value={cacheHeader} /></h3>
        <Alert message={error} />
        {isLoading && <p>Carregando…</p>}
        {!isLoading && result && (
          <>
            <p className="text-muted small">{result.total} livro(s) encontrado(s)</p>
            {result.data.length === 0 && <p>Nenhum livro na estante ainda.</p>}
            <div className="row g-3">
              {result.data.map((book) => (
                <div key={book.id} className="col-md-4">
                  <div className="card h-100 p-3">
                    <strong>{book.title}</strong>
                    <p className="text-muted small mt-1">{book.description ?? '—'}</p>
                    <div className="mt-auto">
                      <a href={`/cover.html?id=${book.id}`} className="btn btn-sm btn-outline-secondary me-1">Capa</a>
                      <a href={`/book-authors.html?id=${book.id}`} className="btn btn-sm btn-outline-primary me-1">Autores</a>
                      <a href={`/chat.html?id=${book.id}`} className="btn btn-sm btn-outline-success">Chat</a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <Pagination
              page={page}
              next={result.next}
              onPrev={() => load(page - 1)}
              onNext={() => load(page + 1)}
              isLoading={isLoading}
            />
          </>
        )}
      </div>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<BooksPage />)
