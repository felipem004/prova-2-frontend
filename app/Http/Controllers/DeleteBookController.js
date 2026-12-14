import BookService from '../../Services/BookService.js'
import CacheService from '../../Services/CacheService.js'
import SyncBookElasticJob from '../../Jobs/SyncBookElasticJob.js'

export default async function DeleteBookController(request, response) {
    const removed = await BookService.remove(Number(request.params.id), request.userId)
    if (!removed) return response.status(404).json({ error: 'Livro não encontrado ou sem permissão' })
    await SyncBookElasticJob.dispatch('sync-elastic', { id: Number(request.params.id) })
    await CacheService.invalidate(`books:user:${request.userId}:*`)
    return response.status(204).send()
}
