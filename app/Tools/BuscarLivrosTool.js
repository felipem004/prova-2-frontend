import { z } from 'zod'
import { createTool } from '../../utils/tool.js'
import BookElasticService from '../Services/BookElasticService.js'
import BookModel from '../Models/BookModel.js'

export default createTool({
    name: 'buscar_livros',
    description:
        'Busca livros cadastrados na biblioteca pelo título ou descrição usando Elasticsearch. ' +
        'Use quando perguntarem sobre livros disponíveis, quiser encontrar um título específico ou ' +
        'buscar por tema. Não use para listar autores nem para ver mensagens do chat. ' +
        'Devolve id, título, descrição e id do usuário dono. Nunca devolve senha.',
    input: {
        query: z.string().min(1).describe('Texto para buscar em título e descrição dos livros.'),
        limite: z.number().int().min(1).max(50).default(10).describe('Quantidade de resultados (1-50). Padrão: 10.'),
    },
    handle: async ({ query, limite }) => {
        const { ids } = await BookElasticService.searchIds(query, { page: 1, limit: limite })
        if (ids.length === 0) return []
        const books = await BookModel.findAll({ where: { id: ids }, attributes: ['id', 'title', 'description', 'id_user'] })
        const byId = new Map(books.map((b) => [b.id, b.toJSON()]))
        return ids.map((id) => byId.get(id)).filter(Boolean)
    },
})
