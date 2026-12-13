import path from 'node:path'

const ALLOWED = ['.jpg', '.jpeg', '.png', '.gif', '.webp']

export default function VerifyImageMiddleware(request, response, next) {
    if (!request.files?.image) {
        return response.status(400).json({ error: 'Nenhum arquivo de imagem enviado' })
    }
    const image = request.files.image
    if (Array.isArray(image)) {
        return response.status(400).json({ error: 'Envie apenas um arquivo' })
    }
    const ext = path.extname(image.name).toLowerCase()
    if (!ALLOWED.includes(ext)) {
        return response.status(400).json({ error: `Extensão inválida. Permitidas: ${ALLOWED.join(', ')}` })
    }
    return next()
}
