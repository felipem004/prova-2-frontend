import type { Author, AuthorCreate, AuthorUpdate, Paginated } from '../types/models'
import clientApi from './_clientApi'

export async function listAuthors(page = 1, limit = 10): Promise<{ data: Paginated<Author>; cacheHeader: string }> {
  const response = await clientApi.get<Paginated<Author>>('/authors', { params: { page, limit } })
  return { data: response.data, cacheHeader: response.headers['x-cache'] ?? 'MISS' }
}

export async function createAuthor(body: AuthorCreate): Promise<Author> {
  const { data } = await clientApi.post<Author>('/authors', body)
  return data
}

export async function updateAuthor(id: number, body: AuthorUpdate): Promise<Author> {
  const { data } = await clientApi.put<Author>(`/authors/${id}`, body)
  return data
}

export async function deleteAuthor(id: number): Promise<void> {
  await clientApi.delete(`/authors/${id}`)
}
