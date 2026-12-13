import BookService from '../../Services/BookService.js'
import SyncBookElasticJob from '../../Jobs/SyncBookElasticJob.js'

export default async function CreateBookController(request, response) {
    const book = await BookService.create(request.userId, request.body)
    await SyncBookElasticJob.dispatch('sync-elastic', { id: book.id })
    return response.status(201).json(book)
}
