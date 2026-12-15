import AuthorModel from '../Models/AuthorModel.js'

async function list(page, limit) {
    const offset = (page - 1) * limit
    const { rows, count: total } = await AuthorModel.findAndCountAll({
        order: [['name', 'ASC']],
        limit: limit + 1,
        offset,
        distinct: true,
    })
    const data = rows
    const hasNext = data.length > limit
    if (hasNext) {
        data.pop()
    }
    const next = hasNext ? page + 1 : null
    return { page, limit, total, next, data }
}

async function create(body) {
    return AuthorModel.create(body)
}

async function update(id, body) {
    const author = await AuthorModel.findByPk(id)
    if (!author) return null
    if (body.name) author.name = body.name
    if (body.bio !== undefined) author.bio = body.bio
    await author.save()
    return author
}

async function remove(id) {
    const author = await AuthorModel.findByPk(id)
    if (!author) return false
    await author.destroy()
    return true
}

export default { list, create, update, remove }
