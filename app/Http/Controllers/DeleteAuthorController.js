import AuthorService from '../../Services/AuthorService.js'

export default async function DeleteAuthorController(request, response) {
    const removed = await AuthorService.remove(Number(request.params.id))
    if (!removed) return response.status(404).json({ error: 'Autor não encontrado' })
    return response.status(204).send()
}
