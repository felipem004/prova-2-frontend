import { Router } from 'express'
import express from 'express'
import fileUpload from 'express-fileupload'

import CorsMiddleware from '../app/Http/Middlewares/CorsMiddleware.js'
import MetricsMiddleware from '../app/Http/Middlewares/MetricsMiddleware.js'
import ParseCookiesMiddleware from '../app/Http/Middlewares/ParseCookiesMiddleware.js'
import AuthMiddleware from '../app/Http/Middlewares/AuthMiddleware.js'
import VerifyImageMiddleware from '../app/Http/Middlewares/VerifyImageMiddleware.js'

import MetricsController from '../app/Http/Controllers/MetricsController.js'
import LoginController from '../app/Http/Controllers/LoginController.js'
import RegisterController from '../app/Http/Controllers/RegisterController.js'
import GetMeController from '../app/Http/Controllers/GetMeController.js'
import UpdateMeController from '../app/Http/Controllers/UpdateMeController.js'
import ListMyBooksController from '../app/Http/Controllers/ListMyBooksController.js'
import CreateBookController from '../app/Http/Controllers/CreateBookController.js'
import UpdateBookController from '../app/Http/Controllers/UpdateBookController.js'
import DeleteBookController from '../app/Http/Controllers/DeleteBookController.js'
import UploadCoverController from '../app/Http/Controllers/UploadCoverController.js'
import GetCoverController from '../app/Http/Controllers/GetCoverController.js'
import AssociateAuthorController from '../app/Http/Controllers/AssociateAuthorController.js'
import DissociateAuthorController from '../app/Http/Controllers/DissociateAuthorController.js'
import ListAuthorsController from '../app/Http/Controllers/ListAuthorsController.js'
import CreateAuthorController from '../app/Http/Controllers/CreateAuthorController.js'
import UpdateAuthorController from '../app/Http/Controllers/UpdateAuthorController.js'
import DeleteAuthorController from '../app/Http/Controllers/DeleteAuthorController.js'
import SearchBooksController from '../app/Http/Controllers/SearchBooksController.js'

const router = Router()

router.use(CorsMiddleware)
router.use(MetricsMiddleware)
router.get('/metrics', MetricsController)
router.use(ParseCookiesMiddleware)
router.use(express.json())
router.use(express.urlencoded({ extended: true }))
router.use(fileUpload())

// Rotas públicas
router.post('/login', LoginController)
router.post('/users', RegisterController)

// Perfil (API Contextual)
router.get('/me', AuthMiddleware, GetMeController)
router.put('/me', AuthMiddleware, UpdateMeController)

// Livros do usuário
router.get('/me/books', AuthMiddleware, ListMyBooksController)
router.post('/me/books', AuthMiddleware, CreateBookController)
router.put('/me/books/:id', AuthMiddleware, UpdateBookController)
router.delete('/me/books/:id', AuthMiddleware, DeleteBookController)

// Capa
router.post('/me/books/:id/cover', AuthMiddleware, VerifyImageMiddleware, UploadCoverController)
router.get('/me/books/:id/cover', AuthMiddleware, GetCoverController)

// Relação N×N — autores de um livro
router.post('/me/books/:id/authors', AuthMiddleware, AssociateAuthorController)
router.delete('/me/books/:id/authors/:authorId', AuthMiddleware, DissociateAuthorController)

// Autores
router.get('/authors', AuthMiddleware, ListAuthorsController)
router.post('/authors', AuthMiddleware, CreateAuthorController)
router.put('/authors/:id', AuthMiddleware, UpdateAuthorController)
router.delete('/authors/:id', AuthMiddleware, DeleteAuthorController)

// Busca Elasticsearch
router.get('/search/books', AuthMiddleware, SearchBooksController)

// 404 fallback
router.use((request, response) => {
    response.status(404).json({ error: 'Rota não encontrada' })
})

export default router
