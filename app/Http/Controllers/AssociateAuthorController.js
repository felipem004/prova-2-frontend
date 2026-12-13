import BookAuthorService from '../../Services/BookAuthorService.js'

export default async function AssociateAuthorController(request, response) {
    const bookId = Number(request.params.id)
    const { id_author } = request.body
    if (!id_author) return response.status(400).json({ error: 'id_author é obrigatório' })
    const record = await BookAuthorService.associate(request.userId, bookId, Number(id_author))
    if (!record) return response.status(404).json({ error: 'Livro não encontrado ou sem permissão' })
    return response.status(201).json(record)
}
