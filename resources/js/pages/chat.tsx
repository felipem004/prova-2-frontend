import React, { useState, useEffect, useRef } from 'react'
import { createRoot } from 'react-dom/client'
import { io, Socket } from 'socket.io-client'
import type { ClientToServerEvents, ServerToClientEvents, ChatMessage, ChatFeedItem } from '../types/chat'
import { listMyBooks } from '../api/booksApi'
import type { Book } from '../types/models'
import { Header } from '../components/Header'
import { Alert } from '../components/Alert'
import { checkAuthentication } from '../utils/checkAuthentication'
import { getErrorMessage } from '../utils/getErrorMessage'

checkAuthentication()

function ChatPage(): React.JSX.Element {
  const [books, setBooks] = useState<Book[]>([])
  const [bookId, setBookId] = useState<number | null>(null)
  const [feed, setFeed] = useState<ChatFeedItem[]>([])
  const [text, setText] = useState('')
  const [typingName, setTypingName] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const socketRef = useRef<Socket<ServerToClientEvents, ClientToServerEvents> | null>(null)
  const bottomRef = useRef<HTMLDivElement>(null)
  const typingTimeout = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    listMyBooks(1, 100)
      .then(({ data }) => setBooks(data.data))
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setIsLoading(false))
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [feed])

  const handleJoin = (id: number) => {
    // Desconecta sala anterior
    if (socketRef.current) socketRef.current.disconnect()

    setFeed([])
    setBookId(id)
    setError('')

    const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io({
      withCredentials: true,
    })
    socketRef.current = socket

    socket.on('connect_error', (err) => setError(`Websocket: ${err.message}`))

    socket.on('connect', () => {
      socket.emit('chat:join', { bookId: id })
    })

    socket.on('chat:joined', (payload) => {
      setFeed((f) => [...f, { kind: 'joined', join: payload }])
    })

    socket.on('chat:message', (payload: ChatMessage) => {
      setFeed((f) => [...f, { kind: 'message', message: payload }])
    })

    socket.on('chat:typing', (payload) => {
      setTypingName(payload.name)
      if (typingTimeout.current) clearTimeout(typingTimeout.current)
      typingTimeout.current = setTimeout(() => setTypingName(null), 2000)
    })

    socket.on('chat:error', (payload) => setError(payload.error))
  }

  useEffect(() => {
    return () => {
      socketRef.current?.disconnect()
      if (typingTimeout.current) clearTimeout(typingTimeout.current)
    }
  }, [])

  const handleSend = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!text.trim() || !bookId || !socketRef.current) return
    socketRef.current.emit('chat:message', { bookId, text })
    setText('')
  }

  const handleTyping = () => {
    if (!bookId || !socketRef.current) return
    socketRef.current.emit('chat:typing', { bookId })
  }

  return (
    <>
      <Header />
      <div className="container mt-4">
        <h3>Chat da Sala</h3>
        <Alert message={error} />
        {isLoading ? <p>Carregando…</p> : (
          <div className="row">
            <div className="col-md-3">
              <h6>Seus livros</h6>
              <ul className="list-group">
                {books.map((b) => (
                  <li
                    key={b.id}
                    className={`list-group-item list-group-item-action ${bookId === b.id ? 'active' : ''}`}
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleJoin(b.id)}
                  >
                    {b.title}
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-md-9">
              {!bookId && <p className="text-muted">Escolha um livro para entrar no chat.</p>}
              {bookId && (
                <>
                  <div className="border rounded p-3 mb-2" style={{ height: 350, overflowY: 'auto' }}>
                    {feed.map((item, i) => {
                      if (item.kind === 'joined') {
                        return <p key={i} className="text-muted small fst-italic">{item.join.name} entrou na sala</p>
                      }
                      return (
                        <div key={i} className="mb-1">
                          <strong>{item.message.name}</strong>
                          <span className="ms-2">{item.message.text}</span>
                        </div>
                      )
                    })}
                    <div ref={bottomRef} />
                  </div>
                  {typingName && <p className="text-muted small fst-italic">{typingName} está digitando…</p>}
                  <form onSubmit={handleSend} className="d-flex gap-2">
                    <input
                      className="form-control"
                      value={text}
                      onChange={(e) => { setText(e.target.value); handleTyping() }}
                      placeholder="Digite uma mensagem…"
                    />
                    <button className="btn btn-primary" type="submit">Enviar</button>
                  </form>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  )
}

createRoot(document.getElementById('root')!).render(<ChatPage />)
