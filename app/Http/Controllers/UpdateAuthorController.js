import AuthorService from '../../Services/AuthorService.js'

export default async function UpdateAuthorController(request, response) {
    const author = await AuthorService.update(Number(request.params.id), request.body)
    if (!author) return response.status(404).json({ error: 'Autor não encontrado' })
    return response.json(author)
}
