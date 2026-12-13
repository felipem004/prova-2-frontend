import BookAuthorService from '../../Services/BookAuthorService.js'

export default async function DissociateAuthorController(request, response) {
    const bookId = Number(request.params.id)
    const authorId = Number(request.params.authorId)
    const removed = await BookAuthorService.dissociate(request.userId, bookId, authorId)
    if (!removed) return response.status(404).json({ error: 'Associação não encontrada ou sem permissão' })
    return response.status(204).send()
}
