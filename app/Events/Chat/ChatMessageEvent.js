import { createEvent } from '../../../utils/event.js'
import SaveMessageJob from '../../Jobs/SaveMessageJob.js'

export default createEvent({
    name: 'chat:message',
    handle: async (payload, context) => {
        const text = String(payload?.text ?? '').trim()
        if (!text) return

        const { userId, name, bookId } = context.socket.data
        if (!bookId) return

        const message = text.slice(0, 500)
        const sentAt = Date.now()

        // Publica no exchange: o websocket distribui, não processa
        await context.notify('chat:message', { bookId, userId, name: name ?? `user_${userId}`, text: message, sentAt })

        // Gravar no banco é trabalho do worker
        await SaveMessageJob.dispatch('save-message', {
            id_book: bookId,
            id_user: userId,
            name: name ?? `user_${userId}`,
            message,
            sentAt,
        })
    },
})
