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

    // Apaga todas as chaves que casam com o padrão (ex.: "books:user:1:*")
    const delPattern = async (pattern) => {
        await connect()
        const keys = await client.keys(pattern)
        if (keys.length === 0) return 0
        return client.del(keys)
    }

    return { get, set, del, delPattern }
})()
