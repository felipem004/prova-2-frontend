import bcrypt from 'bcrypt'
import UserModel from '../../Models/UserModel.js'

export default async function RegisterController(request, response) {
    const { name, email, password } = request.body
    if (!name || !email || !password) {
        return response.status(400).json({ error: 'Nome, email e senha são obrigatórios' })
    }
    const existing = await UserModel.findOne({ where: { email } })
    if (existing) {
        return response.status(409).json({ error: 'Email já cadastrado' })
    }
    const hashed = await bcrypt.hash(password, 10)
    const user = await UserModel.create({ name, email, password: hashed })
    const { password: _, ...safe } = user.toJSON()
    return response.status(201).json(safe)
}
