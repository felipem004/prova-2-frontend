import elastic from '../../database/connections/elastic.js'
import BookModel from '../Models/BookModel.js'

const INDEX = 'books'

function toDocument(book) {
    return {
        title: book.title,
        description: book.description ?? '',
        id_user: book.id_user,
    }
}

async function upsert(book) {
    const { data } = await elastic.put(`/${INDEX}/_doc/${book.id}`, toDocument(book))
    return data.result
}

async function remove(id) {
    const { data } = await elastic.delete(`/${INDEX}/_doc/${id}`, {
        validateStatus: (status) => status === 200 || status === 404,
    })
    return data.result
}

async function sync(id) {
    const book = await BookModel.findByPk(id)
    if (!book) return remove(id)
    return upsert(book)
}

async function bulkIndex(books) {
    if (books.length === 0) return { indexed: 0, errors: false }
    const lines = []
    for (const book of books) {
        lines.push(JSON.stringify({ index: { _index: INDEX, _id: String(book.id) } }))
        lines.push(JSON.stringify(toDocument(book)))
    }
    const body = lines.join('\n') + '\n'
    const { data } = await elastic.post('/_bulk?refresh=true', body, {
        headers: { 'Content-Type': 'application/x-ndjson' },
    })
    return { indexed: data.items.length, errors: data.errors }
}

async function searchIds(query, { page, limit }) {
    const { data } = await elastic.post(`/${INDEX}/_search`, {
        _source: false,
        from: (page - 1) * limit,
        size: limit,
        track_total_hits: true,
        query: {
            multi_match: {
                query,
                fields: ['title', 'description'],
                fuzziness: 'AUTO',
            },
        },
    })
    return {
        total: data.hits.total.value,
        ids: data.hits.hits.map((hit) => Number(hit._id)),
    }
}

export default { INDEX, toDocument, upsert, remove, sync, bulkIndex, searchIds }
