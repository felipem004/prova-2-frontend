import BookElasticService from '../../Services/BookElasticService.js'
import BookModel from '../../Models/BookModel.js'

export default async function SearchBooksController(request, response) {
    const q = String(request.query.q ?? '').trim()
    const page = Math.max(1, Number(request.query.page) || 1)
    const limit = Math.min(20, Math.max(1, Number(request.query.limit) || 10))

    if (!q) {
        return response.json({ page, limit, total: 0, next: null, data: [] })
    }

    const { total, ids } = await BookElasticService.searchIds(q, { page, limit })
    if (ids.length === 0) {
        return response.json({ page, limit, total, next: null, data: [] })
    }

    const books = await BookModel.findAll({ where: { id: ids }, attributes: { exclude: [] } })
    const byId = new Map(books.map((b) => [b.id, b]))
    const data = ids.map((id) => byId.get(id)).filter(Boolean)

    const next = page * limit < total ? page + 1 : null
    return response.json({ page, limit, total, next, data })
}
