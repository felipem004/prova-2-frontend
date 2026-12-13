import { httpDuration } from '../../../utils/metrics.js'

export default function MetricsMiddleware(request, response, next) {
    const stopTimer = httpDuration.startTimer()
    response.on('finish', () => {
        const route = request.route ? request.baseUrl + request.route.path : 'outras'
        stopTimer({ method: request.method, route, status: response.statusCode })
    })
    return next()
}
