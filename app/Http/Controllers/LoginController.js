import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import UserModel from '../../Models/UserModel.js'

export default async function LoginController(request, response) {
    const { email, password } = request.body
    if (!email || !password) {
        return response.status(400).json({ error: 'Email e senha são obrigatórios' })
    }
    const user = await UserModel.findOne({ where: { email } })
    if (!user) {
        return response.status(401).json({ error: 'Credenciais inválidas' })
    }
    const isValid = await bcrypt.compare(password, user.password)
    if (!isValid) {
        return response.status(401).json({ error: 'Credenciais inválidas' })
    }
    const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, { expiresIn: '24h' })
    response.setHeader(
        'Set-Cookie',
        `auth_token=${token}; Path=/; Max-Age=86400; SameSite=Strict; HttpOnly`
    )
    return response.status(200).json({ userId: user.id })
}
