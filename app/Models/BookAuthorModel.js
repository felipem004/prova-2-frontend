import { DataTypes } from 'sequelize'
import sequelize from '../../database/connections/sequelize.js'

const BookAuthorModel = sequelize.define(
    'BookAuthorModel',
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        id_book: { type: DataTypes.INTEGER, allowNull: false },
        id_author: { type: DataTypes.INTEGER, allowNull: false },
    },
    { tableName: 'book_authors', timestamps: false }
)

export default BookAuthorModel
