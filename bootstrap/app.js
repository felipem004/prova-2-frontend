import dotenv from 'dotenv'
import initRelations from '../database/relations.js'

export default function app() {
    dotenv.config({ quiet: true })
    initRelations()
}
