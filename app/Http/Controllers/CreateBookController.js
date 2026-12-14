import BookService from '../../Services/BookService.js'
import CacheService from '../../Services/CacheService.js'
import SyncBookElasticJob from '../../Jobs/SyncBookElasticJob.js'

export default async function CreateBookController(request, response) {
    const book = await BookService.create(request.userId, request.body)
    await SyncBookElasticJob.dispatch('sync-elastic', { id: book.id })
    // Invalida o cache da listagem deste usuário
    await CacheService.invalidate(`books:user:${request.userId}:*`)
    return response.status(201).json(book)
}
