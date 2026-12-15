import path from 'node:path'
import fs from 'node:fs/promises'
import BookModel from '../Models/BookModel.js'
import AuthorModel from '../Models/AuthorModel.js'

const STORAGE = path.join(process.cwd(), 'storage', 'books')

async function listByUser(userId, page, limit) {
    const offset = (page - 1) * limit
    const { rows, count: total } = await BookModel.findAndCountAll({
        where: { id_user: userId },
        include: [{ model: AuthorModel, as: 'authors', through: { attributes: [] } }],
        order: [['created_at', 'DESC']],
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

async function create(userId, body) {
    return BookModel.create({ ...body, id_user: userId })
}

async function update(id, userId, body) {
    const book = await BookModel.findOne({ where: { id, id_user: userId } })
    if (!book) return null
    const { title, description } = body
    if (title) book.title = title
    if (description !== undefined) book.description = description
    await book.save()
    return book
}

async function remove(id, userId) {
    const book = await BookModel.findOne({ where: { id, id_user: userId } })
    if (!book) return false
    await book.destroy()
    return true
}

async function saveCover(id, userId, file) {
    const book = await BookModel.findOne({ where: { id, id_user: userId } })
    if (!book) return null
    await fs.mkdir(STORAGE, { recursive: true })
    const fileName = `${Date.now()}_${file.name}`
    await file.mv(path.join(STORAGE, fileName))
    book.cover = fileName
    await book.save()
    return book
}

async function getCoverPath(id) {
    const book = await BookModel.findByPk(id)
    if (!book?.cover) return null
    return path.join(STORAGE, book.cover)
}

async function findByIdAndUser(id, userId) {
    return BookModel.findOne({ where: { id, id_user: userId } })
}

export default { listByUser, create, update, remove, saveCover, getCoverPath, findByIdAndUser }
