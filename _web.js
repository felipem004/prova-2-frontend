import express from 'express'
import path from 'node:path'
import chalk from 'chalk'
import app from './bootstrap/app.js'
import router from './routes/router.js'
import CONSTANTS from './bootstrap/config.js'

app()

const web = express()
web.use('/', router)

// Serve os estáticos compilados pelo Vite (via public-volume)
web.use(express.static(path.join(CONSTANTS.DIR, 'public')))

const port = process.env.NODE_WEB_PORT || 3000
web.listen(port, () => {
    console.log(chalk.green(`Servidor web rodando na porta ${port}`))
})
