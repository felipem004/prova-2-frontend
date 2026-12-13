import { DataTypes } from 'sequelize'
import sequelize from '../../database/connections/sequelize.js'

const AuthorModel = sequelize.define(
    'AuthorModel',
    {
        id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
        name: { type: DataTypes.TEXT, allowNull: false },
        bio: { type: DataTypes.TEXT, allowNull: true },
    },
    { tableName: 'authors', timestamps: true, createdAt: 'created_at', updatedAt: 'updated_at' }
)

export default AuthorModel
