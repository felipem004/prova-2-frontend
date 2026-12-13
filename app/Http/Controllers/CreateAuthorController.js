import AuthorService from '../../Services/AuthorService.js'

export default async function CreateAuthorController(request, response) {
    const author = await AuthorService.create(request.body)
    return response.status(201).json(author)
}
