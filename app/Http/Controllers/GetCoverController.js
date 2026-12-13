import fs from 'node:fs/promises'
import path from 'node:path'
import BookService from '../../Services/BookService.js'

const MIME = {
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.png': 'image/png',
    '.gif': 'image/gif',
    '.webp': 'image/webp',
}

export default async function GetCoverController(request, response) {
    const coverPath = await BookService.getCoverPath(Number(request.params.id))
    if (!coverPath) return response.status(404).json({ error: 'Capa não encontrada' })
    try {
        await fs.access(coverPath)
    } catch {
        return response.status(404).json({ error: 'Arquivo não encontrado' })
    }
    const ext = path.extname(coverPath).toLowerCase()
    response.set('Content-Type', MIME[ext] ?? 'application/octet-stream')
    return response.sendFile(coverPath)
}
