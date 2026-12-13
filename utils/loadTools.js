import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

export default async function loadTools(toolsPath) {
    const files = await fs.readdir(toolsPath)
    const tools = {}
    for (const file of files) {
        if (!file.endsWith('.js')) continue
        const mod = await import(pathToFileURL(path.join(toolsPath, file)).href)
        const tool = mod.default
        if (!tool || typeof tool.handle !== 'function') continue
        if (tools[tool.name]) throw new Error(`Tool duplicada: ${tool.name}`)
        tools[tool.name] = tool
    }
    return Object.values(tools)
}
