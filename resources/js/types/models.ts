// ── Entidades ────────────────────────────────────────────────────────────────

export interface User {
  id: number
  name: string
  email: string
  picture: string | null
  created_at: string
  updated_at: string
}

export interface Book {
  id: number
  title: string
  description: string | null
  cover: string | null
  id_user: number
  authors?: Author[]
  created_at: string
  updated_at: string
}

export interface Author {
  id: number
  name: string
  bio: string | null
  created_at: string
  updated_at: string
}

export interface BookAuthor {
  id: number
  id_book: number
  id_author: number
}

export interface Message {
  id: number
  id_book: number
  id_user: number
  name: string
  message: string
  date: string
}

// ── Paginação ────────────────────────────────────────────────────────────────

export interface Paginated<T> {
  page: number
  limit: number
  total: number
  next: number | null
  data: T[]
}

// ── Tipos derivados ──────────────────────────────────────────────────────────

export type UserCreate = Pick<User, 'name' | 'email'> & { password: string }
export type UserUpdate = Partial<Pick<User, 'name' | 'email'>>

export type BookCreate = Pick<Book, 'title'> & Partial<Pick<Book, 'description'>>
export type BookUpdate = Partial<BookCreate>

export type AuthorCreate = Pick<Author, 'name'> & Partial<Pick<Author, 'bio'>>
export type AuthorUpdate = Partial<AuthorCreate>
