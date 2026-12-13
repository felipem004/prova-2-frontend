import { DataTypes } from 'sequelize'
import sequelize from '../../database/connections/sequelize.js'

const BookModel = sequelize.define(
    'BookModel',
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        title: { type: DataTypes.TEXT, allowNull: false },
        description: { type: DataTypes.TEXT, allowNull: true },
        cover: { type: DataTypes.TEXT, allowNull: true },
        id_user: { type: DataTypes.INTEGER, allowNull: false },
    },
    { tableName: 'books', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' }
)

export default BookModel
