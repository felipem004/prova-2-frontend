import BookService from '../../Services/BookService.js'
import SyncBookElasticJob from '../../Jobs/SyncBookElasticJob.js'

export default async function UploadCoverController(request, response) {
    const book = await BookService.saveCover(
        Number(request.params.id),
        request.userId,
        request.files.image
    )
    if (!book) return response.status(404).json({ error: 'Livro não encontrado ou sem permissão' })
    await SyncBookElasticJob.dispatch('sync-elastic', { id: book.id })
    return response.json({ cover: book.cover, book })
}
