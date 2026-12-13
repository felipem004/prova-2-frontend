import { Registry, Histogram, Counter, collectDefaultMetrics } from 'prom-client'

export const register = new Registry()

collectDefaultMetrics({ register })

export const httpDuration = new Histogram({
    name: 'http_request_duration_seconds',
    help: 'Duração das requisições HTTP em segundos',
    labelNames: ['method', 'route', 'status'],
    buckets: [0.01, 0.05, 0.1, 0.25, 0.5, 1, 2, 5],
    registers: [register],
})

export const cacheHits = new Counter({
    name: 'cache_hits_total',
    help: 'Acertos do cache Redis',
    registers: [register],
})

export const cacheMisses = new Counter({
    name: 'cache_misses_total',
    help: 'Erros de cache Redis (miss)',
    registers: [register],
})

export const jobsDispatched = new Counter({
    name: 'jobs_dispatched_total',
    help: 'Jobs despachados para o RabbitMQ',
    labelNames: ['job'],
    registers: [register],
})
