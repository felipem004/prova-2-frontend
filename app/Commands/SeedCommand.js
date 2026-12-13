import path from 'node:path'
import { pathToFileURL } from 'node:url'
import postgres from '../../database/connections/postgres.js'
import sequelize from '../../database/connections/sequelize.js'
import BookModel from '../Models/BookModel.js'
import BookElasticService from '../Services/BookElasticService.js'
import CONSTANTS from '../../bootstrap/config.js'

export default {
    name: 'seed',
    description: 'Popula o banco com dados de exemplo',
    async handle() {
        const seedPath = pathToFileURL(path.resolve(CONSTANTS.DIR, 'database', 'seeds', 'initialSeed.js')).href
        const seedModule = await import(seedPath)
        if (typeof seedModule.default !== 'function') throw new Error('initialSeed não exporta função padrão')

        console.log('Executando seed...')
        await postgres.query('BEGIN')
        try {
            await seedModule.default(postgres)
            await postgres.query('COMMIT')
            console.log('✓ Seed concluída')
        } catch (error) {
            await postgres.query('ROLLBACK')
            await postgres.close()
            throw error
        }
        await postgres.close()

        const books = await BookModel.findAll()
        const result = await BookElasticService.bulkIndex(books)
        if (result.errors) throw new Error('Elasticsearch recusou parte dos documentos')
        console.log(`✓ ${result.indexed} livros indexados no Elasticsearch`)
        await sequelize.close()
    },
}
