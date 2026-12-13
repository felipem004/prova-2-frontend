import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

export default async function loadCommands(commandsPath, program) {
    const files = await fs.readdir(commandsPath)
    for (const file of files) {
        if (!file.endsWith('.js')) continue
        const mod = await import(pathToFileURL(path.join(commandsPath, file)).href)
        const def = mod.default
        if (!def) continue
        const cmd = program.command(def.name).description(def.description ?? '')
        if (def.alias) cmd.alias(def.alias)
        for (const opt of def.options ?? []) cmd.option(...opt)
        cmd.action(async (...args) => {
            try {
                await def.handle(...args)
            } catch (error) {
                console.error(error)
                process.exit(1)
            }
        })
    }
}
