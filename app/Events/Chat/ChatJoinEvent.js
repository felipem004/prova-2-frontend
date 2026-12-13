import { createEvent } from '../../../utils/event.js'
import jwt from 'jsonwebtoken'
import BookAuthorService from '../../Services/BookAuthorService.js'

export default createEvent({
    name: 'chat:join',
    handle: async (payload, context) => {
        const bookId = Number(payload?.bookId)
        if (!bookId) return

        // userId já vem do socket.data, populado no handshake
        const userId = context.socket.data.userId
        const name = context.socket.data.name ?? `user_${userId}`

        // Só entra quem tem o livro na estante (relação 1×N: id_user = userId)
        const hasBook = await BookAuthorService.userHasBook(userId, bookId)
        if (!hasBook) {
            context.socket.emit('chat:error', { error: 'Você não tem este livro na sua estante' })
            return
        }

        context.socket.data.bookId = bookId
        context.socket.data.name = name

        await context.notify('chat:joined', {
            bookId,
            userId,
            name,
            sentAt: Date.now(),
        })
    },
})
