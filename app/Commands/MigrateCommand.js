import fs from 'node:fs/promises'
import path from 'node:path'
import { pathToFileURL } from 'node:url'
import postgres from '../../database/connections/postgres.js'
import { ensureMigrationsTable, getExecutedMigrations } from '../../utils/migrationUtils.js'
import CONSTANTS from '../../bootstrap/config.js'

export default {
    name: 'migrate',
    description: 'Executa as migrations pendentes',
    async handle() {
        await ensureMigrationsTable(postgres)
        const migrationsPath = path.resolve(CONSTANTS.DIR, 'database', 'migrations')
        await fs.mkdir(migrationsPath, { recursive: true })
        const files = (await fs.readdir(migrationsPath)).filter((f) => f.endsWith('.js')).sort()
        const { rows } = await getExecutedMigrations(postgres)
        const executed = rows.map((r) => r.name)
        const pending = files.filter((f) => !executed.includes(f))

        if (pending.length === 0) {
            console.log('Nenhuma migration pendente.')
            await postgres.close()
            return
        }

        const { rows: batchRows } = await postgres.query('SELECT MAX(batch) AS max_batch FROM migrations')
        const nextBatch = batchRows[0].max_batch === null ? 1 : batchRows[0].max_batch + 1

        for (const file of pending) {
            const migration = await import(pathToFileURL(path.resolve(migrationsPath, file)).href)
            if (typeof migration.up !== 'function') throw new Error(`Migration ${file} sem função up()`)
            console.log(`Executando: ${file}`)
            await postgres.query('BEGIN')
            try {
                await migration.up(postgres)
                await postgres.query('INSERT INTO migrations (name, batch) VALUES ($1, $2)', [file, nextBatch])
                await postgres.query('COMMIT')
                console.log(`✓ ${file}`)
            } catch (error) {
                await postgres.query('ROLLBACK')
                throw error
            }
        }

        console.log('Migrations concluídas.')
        await postgres.close()
    },
}
