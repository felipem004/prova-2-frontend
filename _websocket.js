import { Command } from 'commander'
import { createServer } from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { Server } from 'socket.io'
import jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
import loadEvents from './utils/loadEvents.js'
import { createPresence } from './utils/presence.js'
import rabbit from './database/connections/rabbit.js'
import { register } from './utils/metrics.js'

dotenv.config({ quiet: true })

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const program = new Command()
program
    .name('websocket')
    .description('Servidor WebSocket da Biblioteca')
    .option('--exchange <exchange>', 'Nome do exchange fanout')
    .option('--port <port>', 'Porta do servidor')
    .parse(process.argv)

const options = program.opts()
const exchange = options.exchange || 'notifications'
const port = Number(options.port || 3001)

const events = await loadEvents(path.join(__dirname, 'app', 'Events'))
if (Object.keys(events).length === 0) console.warn('Nenhum Event registrado em app/Events')

// /metrics só é alcançável pela data-network (o Nginx repassa apenas /socket.io/)
const httpServer = createServer(async (request, response) => {
    if (request.url === '/metrics') {
        response.setHeader('Content-Type', register.contentType)
        response.end(await register.metrics())
        return
    }
    response.statusCode = 404
    response.end()
})
const io = new Server(httpServer, { serveClient: false })

await rabbit.connect()

const notify = (event, payload) => rabbit.notify(exchange, event, payload)
const presence = createPresence({ io, notify })

// JWT validado no handshake — conexão recusada sem token válido
io.use((socket, next) => {
    const cookieHeader = socket.handshake.headers.cookie ?? ''
    const match = cookieHeader.match(/(?:^|;\s*)auth_token=([^;]+)/)
    const token = match ? decodeURIComponent(match[1]) : null
    if (!token) return next(new Error('Token ausente'))
    try {
        const { id } = jwt.verify(token, process.env.JWT_SECRET)
        socket.data.userId = id
        next()
    } catch (error) {
        next(new Error('Token inválido'))
    }
})

io.on('connection', (socket) => {
    console.log(`Cliente conectado: ${socket.id} (userId=${socket.data.userId})`)

    socket.emit('presence:list', presence.list())

    for (const event of Object.values(events)) {
        socket.on(event.name, (payload) => {
            event.handle(payload, { socket, notify, presence }).catch((error) => {
                console.error(`Erro no Event ${event.name}:`, error)
            })
        })
    }

    socket.on('disconnect', () => {
        console.log(`Cliente saiu: ${socket.id}`)
        presence.publish().catch((error) => console.error('Erro ao publicar presença:', error))
    })
})

await rabbit.subscribe(exchange, (event, payload) => {
    if (event === 'presence:instance') {
        presence.receive(payload)
        return
    }
    const isRoomEvent = event.startsWith('chat:')
    if (isRoomEvent) {
        io.to(`room-${payload.bookId}`).emit(event, payload)
        return
    }
    io.emit(event, payload)
})

const shutdown = async () => {
    console.log('\nEncerrando websocket...')
    io.close()
    await rabbit.close()
    process.exit(0)
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

httpServer.listen(port, () => {
    console.log(`Websocket na porta ${port}. Exchange: ${exchange}`)
})
