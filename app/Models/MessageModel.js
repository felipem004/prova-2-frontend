import { DataTypes } from 'sequelize'
import sequelize from '../../database/connections/sequelize.js'

const MessageModel = sequelize.define(
    'MessageModel',
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        id_book: { type: DataTypes.INTEGER, allowNull: false },
        id_user: { type: DataTypes.INTEGER, allowNull: false },
        name: { type: DataTypes.TEXT, allowNull: false },
        message: { type: DataTypes.TEXT, allowNull: false },
        date: { type: DataTypes.DATE, allowNull: false },
    },
    { tableName: 'messages', timestamps: false }
)

export default MessageModel
