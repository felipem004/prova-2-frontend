import UserModel from '../app/Models/UserModel.js'
import BookModel from '../app/Models/BookModel.js'
import AuthorModel from '../app/Models/AuthorModel.js'
import BookAuthorModel from '../app/Models/BookAuthorModel.js'
import MessageModel from '../app/Models/MessageModel.js'

export default function initRelations() {
    // 1×N: um usuário tem muitos livros na estante
    UserModel.hasMany(BookModel, { foreignKey: 'id_user', as: 'books' })
    BookModel.belongsTo(UserModel, { foreignKey: 'id_user', as: 'user' })

    // N×N: um livro tem muitos autores e um autor escreveu muitos livros
    BookModel.belongsToMany(AuthorModel, {
        through: BookAuthorModel,
        foreignKey: 'id_book',
        otherKey: 'id_author',
        as: 'authors',
    })
    AuthorModel.belongsToMany(BookModel, {
        through: BookAuthorModel,
        foreignKey: 'id_author',
        otherKey: 'id_book',
        as: 'books',
    })

    // 1×N: uma mensagem pertence a um livro (sala) e a um usuário
    BookModel.hasMany(MessageModel, { foreignKey: 'id_book', as: 'messages' })
    MessageModel.belongsTo(BookModel, { foreignKey: 'id_book', as: 'book' })

    UserModel.hasMany(MessageModel, { foreignKey: 'id_user', as: 'messages' })
    MessageModel.belongsTo(UserModel, { foreignKey: 'id_user', as: 'user' })
}
