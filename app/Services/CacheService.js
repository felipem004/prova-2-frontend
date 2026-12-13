import redis from '../../database/connections/redis.js'
import { cacheHits, cacheMisses } from '../../utils/metrics.js'

const DEFAULT_TTL = 60

async function getList(key) {
    const raw = await redis.get(key)
    if (raw) {
        cacheHits.inc()
        return { hit: true, data: JSON.parse(raw) }
    }
    cacheMisses.inc()
    return { hit: false }
}

async function setList(key, data, ttl = DEFAULT_TTL) {
    return redis.set(key, JSON.stringify(data), ttl)
}

async function invalidate(key) {
    return redis.del(key)
}

export default { getList, setList, invalidate }
