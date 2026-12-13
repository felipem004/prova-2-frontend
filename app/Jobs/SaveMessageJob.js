import { createJob } from '../../utils/job.js'
import { jobsDispatched } from '../../utils/metrics.js'
import MessageModel from '../Models/MessageModel.js'

export default createJob({
    name: 'SaveMessageJob',
    handle: async (payload) => {
        const { id_book, id_user, name, message, sentAt } = payload
        await MessageModel.create({ id_book, id_user, name, message, date: new Date(sentAt) })
        jobsDispatched.inc({ job: 'SaveMessageJob' })
        console.log(`Mensagem de ${name} no livro ${id_book} salva no Postgres`)
    },
})
