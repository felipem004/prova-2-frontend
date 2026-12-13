import BookModel from '../Models/BookModel.js'
import SyncBookElasticJob from '../Jobs/SyncBookElasticJob.js'
import sequelize from '../../database/connections/sequelize.js'

export default {
    name: 'reindex',
    description: 'Reindexar todos os livros no Elasticsearch via Job',
    async handle() {
        const books = await BookModel.findAll({ attributes: ['id'] })
        console.log(`Despachando ${books.length} SyncBookElasticJob(s)...`)
        for (const book of books) {
            await SyncBookElasticJob.dispatch('sync-elastic', { id: book.id })
        }
        console.log('✓ Jobs despachados. O worker indexará cada livro.')
        await sequelize.close()
    },
}
