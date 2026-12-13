import { randomUUID } from 'node:crypto'
import fs from 'node:fs'

const HEARTBEAT_MS = 5000
const EXPIRES_MS = 15000

export function normalizeIp(ip) {
    const value = String(ip ?? '').trim()
    if (value.startsWith('::ffff:')) return value.slice(7)
    if (value === '::1') return '127.0.0.1'
    return value
}

const IPV4 = /^\d{1,3}(\.\d{1,3}){3}$/

function dockerGateway() {
    try {
        const lines = fs.readFileSync('/proc/net/route', 'utf8').split('\n').slice(1)
        for (const line of lines) {
            const [, destination, gateway] = line.split('\t')
            if (destination === '00000000' && gateway) {
                return gateway.match(/../g).reverse().map((hex) => parseInt(hex, 16)).join('.')
            }
        }
    } catch {
        return null
    }
    return null
}

const GATEWAY = dockerGateway()

export function ipOf(socket, gateway = GATEWAY) {
    const headers = socket.handshake.headers
    const forwarded = String(headers['x-forwarded-for'] ?? '').split(',')[0]
    const ip = normalizeIp(headers['x-real-ip'] || forwarded || socket.handshake.address)
    if (!gateway || ip !== gateway) return ip
    const host = String(headers.host ?? '').split(':')[0]
    if (IPV4.test(host) && host !== '127.0.0.1') return host
    return process.env.HOST_LAN_IP || ip
}

export function createPresence({ io, notify }) {
    const instanceId = randomUUID()
    const byInstance = new Map()
    let lastSent = ''

    const localUsers = () => [...io.sockets.sockets.values()]
        .filter((socket) => socket.data.name)
        .map((socket) => ({ id: socket.id, name: socket.data.name, ip: ipOf(socket) }))

    const list = () => {
        const now = Date.now()
        const users = []
        for (const [id, entry] of byInstance) {
            if (now - entry.seenAt > EXPIRES_MS) {
                byInstance.delete(id)
                continue
            }
            users.push(...entry.users)
        }
        return users
    }

    const broadcastIfChanged = () => {
        const users = list()
        const json = JSON.stringify(users)
        if (json === lastSent) return
        lastSent = json
        io.emit('presence:list', users)
    }

    const publish = () => notify('presence:instance', { instance: instanceId, users: localUsers() })

    const receive = (payload) => {
        byInstance.set(payload.instance, { users: payload.users, seenAt: Date.now() })
        broadcastIfChanged()
    }

    setInterval(() => {
        publish().catch((error) => console.error('Erro ao publicar a presença:', error))
        broadcastIfChanged()
    }, HEARTBEAT_MS)

    return { publish, receive, list }
}
