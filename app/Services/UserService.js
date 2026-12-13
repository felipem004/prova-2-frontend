import UserModel from '../Models/UserModel.js'

async function findMe(userId) {
    const user = await UserModel.findByPk(userId, {
        attributes: { exclude: ['password'] },
    })
    return user
}

async function updateMe(userId, body) {
    const user = await UserModel.findByPk(userId)
    if (!user) return null
    const { name, email } = body
    if (name) user.name = name
    if (email) user.email = email
    await user.save()
    const { password: _, ...safe } = user.toJSON()
    return safe
}

export default { findMe, updateMe }
