import BookAuthorModel from '../Models/BookAuthorModel.js'
import BookModel from '../Models/BookModel.js'

async function associate(userId, bookId, authorId) {
    const book = await BookModel.findOne({ where: { id: bookId, id_user: userId } })
    if (!book) return null
    const [record] = await BookAuthorModel.findOrCreate({
        where: { id_book: bookId, id_author: authorId },
    })
    return record
}

async function dissociate(userId, bookId, authorId) {
    const book = await BookModel.findOne({ where: { id: bookId, id_user: userId } })
    if (!book) return false
    const deleted = await BookAuthorModel.destroy({
        where: { id_book: bookId, id_author: authorId },
    })
    return deleted > 0
}

async function userHasBook(userId, bookId) {
    const book = await BookModel.findOne({ where: { id: bookId, id_user: userId } })
    return book !== null
}

export default { associate, dissociate, userHasBook }
