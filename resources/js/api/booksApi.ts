import type { Book, BookCreate, BookUpdate, Paginated } from '../types/models'
import clientApi from './_clientApi'

export async function listMyBooks(page = 1, limit = 10): Promise<{ data: Paginated<Book>; cacheHeader: string }> {
  const response = await clientApi.get<Paginated<Book>>('/me/books', { params: { page, limit } })
  return { data: response.data, cacheHeader: response.headers['x-cache'] ?? 'MISS' }
}

export async function createBook(body: BookCreate): Promise<Book> {
  const { data } = await clientApi.post<Book>('/me/books', body)
  return data
}

export async function updateBook(id: number, body: BookUpdate): Promise<Book> {
  const { data } = await clientApi.put<Book>(`/me/books/${id}`, body)
  return data
}

export async function deleteBook(id: number): Promise<void> {
  await clientApi.delete(`/me/books/${id}`)
}

export async function uploadCover(id: number, file: File): Promise<Book> {
  const form = new FormData()
  form.append('image', file)
  const { data } = await clientApi.post<{ book: Book }>(`/me/books/${id}/cover`, form, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return data.book
}

export async function getCoverBlob(id: number): Promise<string> {
  const response = await clientApi.get(`/me/books/${id}/cover`, { responseType: 'blob' })
  return URL.createObjectURL(response.data as Blob)
}

export async function associateAuthor(bookId: number, authorId: number): Promise<void> {
  await clientApi.post(`/me/books/${bookId}/authors`, { id_author: authorId })
}

export async function dissociateAuthor(bookId: number, authorId: number): Promise<void> {
  await clientApi.delete(`/me/books/${bookId}/authors/${authorId}`)
}
