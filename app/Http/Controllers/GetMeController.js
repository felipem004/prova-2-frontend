import UserService from '../../Services/UserService.js'

export default async function GetMeController(request, response) {
    const user = await UserService.findMe(request.userId)
    if (!user) return response.status(404).json({ error: 'Usuário não encontrado' })
    return response.json(user)
}
