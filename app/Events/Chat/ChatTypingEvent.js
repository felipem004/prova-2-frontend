import { createEvent } from '../../../utils/event.js'

export default createEvent({
    name: 'chat:typing',
    handle: async (payload, context) => {
        const { userId, name, bookId } = context.socket.data
        if (!bookId) return
        // Efêmero: só avisa a sala, não grava nada
        await context.notify('chat:typing', { bookId, userId, name: name ?? `user_${userId}` })
    },
})
