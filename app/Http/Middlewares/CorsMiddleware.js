export default function CorsMiddleware(request, response, next) {
    const allowedOrigins = ['http://localhost:5173', 'http://localhost:5172']
    const origin = request.headers.origin
    if (allowedOrigins.includes(origin)) {
        response.setHeader('Access-Control-Allow-Origin', origin)
    }
    response.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS')
    response.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization')
    response.setHeader('Access-Control-Allow-Credentials', 'true')
    if (request.method === 'OPTIONS') return response.sendStatus(204)
    return next()
}
