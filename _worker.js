import { Command } from 'commander'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import loadJobs from './utils/loadJobs.js'
import rabbit from './database/connections/rabbit.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const program = new Command()
program
    .name('worker')
    .description('Worker RabbitMQ da Biblioteca')
    .option('--queue <queue>', 'Nome da fila RabbitMQ')
    .parse(process.argv)

const { queue = 'default' } = program.opts()

const jobs = await loadJobs(path.join(__dirname, 'app', 'Jobs'))
if (Object.keys(jobs).length === 0) console.warn('Nenhum Job registrado em app/Jobs')

const shutdown = async () => {
    console.log('\nEncerrando worker...')
    await rabbit.close()
    process.exit(0)
}
process.on('SIGINT', shutdown)
process.on('SIGTERM', shutdown)

await rabbit.connect()
console.log(`Worker aguardando mensagens na fila: ${queue}`)

await rabbit.consume(queue, async (msg) => {
    if (!msg) return
    let jobName = null
    let payload = null
    try {
        const data = JSON.parse(msg.content.toString())
        jobName = data.job
        payload = data.payload
    } catch (error) {
        console.error('Falha ao ler mensagem:', error)
        return
    }
    if (!jobName || !jobs[jobName]) {
        console.error(`Job não encontrado: ${jobName}`)
        return
    }
    try {
        await jobs[jobName](payload)
        console.log(`Job executado: ${jobName}`)
    } catch (error) {
        console.error(`Erro no job ${jobName}:`, error)
    }
})
