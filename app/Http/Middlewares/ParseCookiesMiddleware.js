export default function ParseCookiesMiddleware(request, response, next) {
    const cookieHeader = request.headers.cookie
    request.cookies = {}
    if (!cookieHeader) return next()
    cookieHeader.split(';').forEach((cookie) => {
        const [name, ...rest] = cookie.split('=')
        request.cookies[name.trim()] = decodeURIComponent(rest.join('=').trim())
    })
    return next()
}
