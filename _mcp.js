import { Command } from 'commander'
import express from 'express'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js'
import { StreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/streamableHttp.js'
import loadTools from './utils/loadTools.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const program = new Command()
program
    .name('mcp')
    .description('Servidor MCP da Biblioteca')
    .option('--transport <transport>', 'http ou stdio')
    .option('--port <port>', 'Porta do servidor MCP')
    .parse(process.argv)

const { transport = 'http', port: portOption } = program.opts()
const port = Number(portOption || 3003)

const tools = await loadTools(path.join(__dirname, 'app', 'Tools'))
if (tools.length === 0) console.warn('Nenhuma Tool registrada em app/Tools')

const log = (...args) => console.error(...args)

const createServer = () => {
    const server = new McpServer({ name: 'biblioteca-mcp', version: '1.0.0' })
    for (const tool of tools) {
        server.registerTool(
            tool.name,
            { description: tool.description, inputSchema: tool.input },
            async (args) => {
                try {
                    const result = await tool.handle(args)
                    return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] }
                } catch (error) {
                    log(`Erro na Tool ${tool.name}:`, error)
                    return { isError: true, content: [{ type: 'text', text: `Erro: ${error.message}` }] }
                }
            }
        )
    }
    return server
}

const startStdio = async () => {
    await createServer().connect(new StdioServerTransport())
    log(`MCP (stdio) pronto com ${tools.length} tools`)
}

const startHttp = () => {
    const app = express()
    app.use(express.json())
    app.post('/mcp', async (request, response) => {
        const server = createServer()
        const httpTransport = new StreamableHTTPServerTransport({ sessionIdGenerator: undefined })
        response.on('close', () => { httpTransport.close(); server.close() })
        await server.connect(httpTransport)
        await httpTransport.handleRequest(request, response, request.body)
    })
    app.all('/mcp', (request, response) => {
        response.status(405).json({ jsonrpc: '2.0', error: { code: -32000, message: 'Método não permitido' }, id: null })
    })
    app.listen(port, () => log(`MCP (http) pronto com ${tools.length} tools em http://0.0.0.0:${port}/mcp`))
}

const starters = { stdio: startStdio, http: startHttp }
await (starters[transport] ?? startHttp)()
