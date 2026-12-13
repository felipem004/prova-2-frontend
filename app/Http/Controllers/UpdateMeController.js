import UserService from '../../Services/UserService.js'

export default async function UpdateMeController(request, response) {
    const user = await UserService.updateMe(request.userId, request.body)
    if (!user) return response.status(404).json({ error: 'Usuário não encontrado' })
    return response.json(user)
}
