import AuthorService from '../../Services/AuthorService.js'
import CacheService from '../../Services/CacheService.js'

export default async function ListAuthorsController(request, response) {
    const page = Math.max(1, Number(request.query.page) || 1)
    const limit = Math.min(20, Math.max(1, Number(request.query.limit) || 10))
    const cacheKey = `authors:page:${page}:limit:${limit}`

    const cached = await CacheService.getList(cacheKey)
    if (cached.hit) {
        response.set('X-Cache', 'HIT')
        return response.json(cached.data)
    }

    const result = await AuthorService.list(page, limit)
    await CacheService.setList(cacheKey, result)
    response.set('X-Cache', 'MISS')
    return response.json(result)
}
