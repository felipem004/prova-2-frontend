import { createJob } from '../../utils/job.js'
import { jobsDispatched } from '../../utils/metrics.js'
import BookElasticService from '../Services/BookElasticService.js'

export default createJob({
    name: 'SyncBookElasticJob',
    handle: async (payload) => {
        const { id } = payload
        const result = await BookElasticService.sync(id)
        jobsDispatched.inc({ job: 'SyncBookElasticJob' })
        console.log(`Livro ${id} sincronizado no Elasticsearch: ${result}`)
    },
})
