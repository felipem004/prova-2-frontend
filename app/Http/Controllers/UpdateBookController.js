import BookService from '../../Services/BookService.js'
import CacheService from '../../Services/CacheService.js'
import SyncBookElasticJob from '../../Jobs/SyncBookElasticJob.js'

export default async function UpdateBookController(request, response) {
    const book = await BookService.update(Number(request.params.id), request.userId, request.body)
    if (!book) return response.status(404).json({ error: 'Livro não encontrado ou sem permissão' })
    await SyncBookElasticJob.dispatch('sync-elastic', { id: book.id })
    await CacheService.invalidate(`books:user:${request.userId}:*`)
    return response.json(book)
}
