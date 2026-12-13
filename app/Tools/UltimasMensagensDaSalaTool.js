import { z } from 'zod'
import { createTool } from '../../utils/tool.js'
import MessageModel from '../Models/MessageModel.js'

export default createTool({
    name: 'ultimas_mensagens_da_sala',
    description:
        'Lista as mensagens mais recentes do chat de um livro específico (da mais nova para a mais antiga). ' +
        'Use quando perguntarem o que foi dito no chat de um livro, o histórico de uma sala ou se alguém ' +
        'mandou determinada mensagem. Requer o id do livro. Não use para buscar livros nem autores.',
    input: {
        id_book: z.number().int().min(1).describe('ID do livro (sala do chat).'),
        limite: z.number().int().min(1).max(50).default(10).describe('Quantidade de mensagens (1-50). Padrão: 10.'),
    },
    handle: async ({ id_book, limite }) => {
        const messages = await MessageModel.findAll({
            where: { id_book },
            order: [['date', 'DESC']],
            limit: limite,
            attributes: ['id', 'name', 'message', 'date'],
        })
        return messages.map((m) => m.toJSON())
    },
})
