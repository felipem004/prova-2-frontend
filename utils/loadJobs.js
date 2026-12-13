import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'

export default async function loadJobs(jobsPath) {
    const files = await fs.readdir(jobsPath)
    const jobs = {}
    for (const file of files) {
        if (!file.endsWith('.js')) continue
        const jobModule = await import(pathToFileURL(path.join(jobsPath, file)).href)
        const mod = jobModule.default
        if (mod && typeof mod.handle === 'function') {
            jobs[mod.name] = mod.handle
        }
    }
    return jobs
}
