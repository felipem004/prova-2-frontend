import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { searchBooks } from '../api/searchApi'
import type { Book, Paginated } from '../types/models'
import { Header } from '../components/Header'
import { Alert } from '../components/Alert'
import { Pagination } from '../components/Pagination'
import { checkAuthentication } from '../utils/checkAuthentication'
import { getErrorMessage } from '../utils/getErrorMessage'

checkAuthentication()

function SearchPage(): React.JSX.Element {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)
  const [result, setResult] = useState<Paginated<Book> | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const doSearch = async (q: string, p: number) => {
    if (!q.trim()) { setResult(null); return }
    setIsLoading(true)
    setError('')
    try {
      const data = await searchBooks(q, p)
      setResult(data)
      setPage(p)
    } catch (err) {
      setError(getErrorMessage(err))
    }
    setIsLoading(false)
  }

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => doSearch(query, 1), 300)
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current)
    }
  }, [query])

  return (
    <>
      <Header />
      <div className="container mt-4">
        <h3>Busca de Livros</h3>
        <input
          type="text"
          className="form-control mb-3"
          placeholder="Buscar por título ou descrição…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <Alert message={error} />
        {isLoading && <p>Buscando…</p>}
        {!isLoading && result && (
          <>
            <p className="text-muted small">{result.total} resultado(s)</p>
            {result.data.length === 0 && <p>Nenhum livro encontrado.</p>}
            <ul className="list-group">
              {result.data.map((book) => (
                <li key={book.id} className="list-group-item">
                  <strong>{book.title}</strong>
                  <span className="text-muted ms-2 small">{book.description ?? ''}</span>
                </li>
              ))}
            </ul>
            <Pagination
              page={page}
              next={result.next}
              onPrev={() => doSearch(query, page - 1)}
              onNext={() => doSearch(query, page + 1)}
              isLoading={isLoading}
            />
          </>
        )}
      </div>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<SearchPage />)
