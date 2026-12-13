import { configDotenv } from 'dotenv'
import { createClient } from 'redis'

export default (() => {
    configDotenv({ quiet: true })
    const redisHost = process.env.REDIS_HOST || 'redis_host'
    const redisPort = process.env.REDIS_PORT || '6379'
    const client = createClient({ url: `redis://${redisHost}:${redisPort}` })

    client.on('error', (error) => console.error('Redis:', error.message))

    let connecting = null
    const connect = () => {
        connecting = connecting ?? client.connect().catch((error) => {
            connecting = null
            throw error
        })
        return connecting
    }

    const get = async (key) => { await connect(); return client.get(key) }
    const set = async (key, value, ttlSeconds) => {
        await connect()
        return client.set(key, value, { expiration: { type: 'EX', value: ttlSeconds } })
    }
    const del = async (key) => { await connect(); return client.del(key) }

    return { get, set, del }
})()
