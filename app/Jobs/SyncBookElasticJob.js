import { createJob } from '../../utils/job.js'
import BookElasticService from '../Services/BookElasticService.js'

export default createJob({
    name: 'SyncBookElasticJob',
    handle: async (payload) => {
        const { id } = payload
        const result = await BookElasticService.sync(id)
        console.log(`Livro ${id} sincronizado no Elasticsearch: ${result}`)
    },
})
