import fs from 'node:fs'
import path from 'node:path'
import CONSTANTS from '../bootstrap/config.js'

export default function vite(entries) {
    const manifestPath = path.join(CONSTANTS.DIR, 'public', '.vite', 'manifest.json')
    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf-8'))
    const styles = new Set()
    const scripts = []

    for (const entry of entries) {
        const chunk = manifest[entry]
        if (!chunk) throw new Error(`Entrada "${entry}" não existe no manifest do Vite.`)
        collectCss(manifest, entry, styles)
        if (chunk.file.endsWith('.css')) {
            styles.add(chunk.file)
            continue
        }
        scripts.push(chunk.file)
    }

    const tags = []
    for (const file of styles) tags.push(`<link rel="stylesheet" href="/${file}">`)
    for (const file of scripts) tags.push(`<script type="module" src="/${file}"></script>`)
    return tags.join('\n')
}

function collectCss(manifest, key, styles) {
    const chunk = manifest[key]
    if (!chunk) return
    for (const file of chunk.css ?? []) styles.add(file)
    for (const imported of chunk.imports ?? []) collectCss(manifest, imported, styles)
}
