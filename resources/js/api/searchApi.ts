import type { Book, Paginated } from '../types/models'
import clientApi from './_clientApi'

export async function searchBooks(q: string, page = 1, limit = 10): Promise<Paginated<Book>> {
  const { data } = await clientApi.get<Paginated<Book>>('/search/books', { params: { q, page, limit } })
  return data
}
