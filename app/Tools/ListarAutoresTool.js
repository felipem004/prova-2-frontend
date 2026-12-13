import { z } from 'zod'
import { Op } from 'sequelize'
import { createTool } from '../../utils/tool.js'
import AuthorModel from '../Models/AuthorModel.js'

export default createTool({
    name: 'listar_autores',
    description:
        'Lista os autores cadastrados na biblioteca (nome e bio). ' +
        'Use quando perguntarem quem são os autores disponíveis, quiser encontrar um autor pelo nome ' +
        'ou saber a biografia de alguém. Não use para buscar livros nem para ver o chat.',
    input: {
        busca: z.string().optional().describe('Trecho do nome do autor (sem diferenciar maiúsculas). Se omitido, lista todos.'),
        limite: z.number().int().min(1).max(50).default(20).describe('Quantidade de autores (1-50). Padrão: 20.'),
    },
    handle: async ({ busca, limite }) => {
        const where = {}
        if (busca) where.name = { [Op.iLike]: `%${busca}%` }
        const authors = await AuthorModel.findAll({
            where,
            order: [['name', 'ASC']],
            limit: limite,
            attributes: ['id', 'name', 'bio'],
        })
        return authors.map((a) => a.toJSON())
    },
})
