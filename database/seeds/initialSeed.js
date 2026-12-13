import bcrypt from 'bcrypt'

const users = [
    { name: 'Teste Biblioteca', email: 'teste@biblioteca.com', password: '123456' },
    { name: 'Ana Souza', email: 'ana.souza@exemplo.com', password: 'senha123' },
    { name: 'Bruno Lima', email: 'bruno.lima@exemplo.com', password: 'senha123' },
    { name: 'Carla Mendes', email: 'carla.mendes@exemplo.com', password: 'senha123' },
    { name: 'Daniel Alves', email: 'daniel.alves@exemplo.com', password: 'senha123' },
]

const authors = [
    { name: 'Machado de Assis', bio: 'Escritor brasileiro, fundador da Academia Brasileira de Letras.' },
    { name: 'Clarice Lispector', bio: 'Uma das escritoras mais importantes da literatura brasileira do século XX.' },
    { name: 'Jorge Amado', bio: 'Escritor baiano, autor de Gabriela Cravo e Canela e Capitães da Areia.' },
    { name: 'Guimarães Rosa', bio: 'Escritor mineiro, autor de Grande Sertão: Veredas.' },
    { name: 'J.K. Rowling', bio: 'Autora britânica da série Harry Potter.' },
    { name: 'George Orwell', bio: 'Escritor inglês, autor de 1984 e A Revolução dos Bichos.' },
]

const books = [
    { title: 'Dom Casmurro', description: 'Romance clássico de Machado de Assis.', id_user: 1 },
    { title: 'A Hora da Estrela', description: 'Obra de Clarice Lispector sobre Macabéa.', id_user: 1 },
    { title: 'Capitães da Areia', description: 'Crianças em situação de rua na Bahia.', id_user: 2 },
    { title: 'Grande Sertão: Veredas', description: 'Clássico de Guimarães Rosa.', id_user: 2 },
    { title: 'Harry Potter e a Pedra Filosofal', description: 'Primeiro livro da série Harry Potter.', id_user: 3 },
    { title: '1984', description: 'Distopia política de George Orwell.', id_user: 3 },
    { title: 'Memórias Póstumas de Brás Cubas', description: 'Narrado por um defunto.', id_user: 1 },
    { title: 'A Revolução dos Bichos', description: 'Fábula política de Orwell.', id_user: 4 },
]

// book_authors: [id_book_index, id_author_index]
const bookAuthors = [
    [1, 1], [2, 2], [3, 3], [4, 4],
    [5, 5], [6, 6], [7, 1], [8, 6],
]

export default async function seed(postgres) {
    for (const [index, user] of users.entries()) {
        const hashed = await bcrypt.hash(user.password, 10)
        await postgres.query(
            `INSERT INTO users (name, email, password, created_at, updated_at)
             VALUES ($1, $2, $3, NOW(), NOW())
             ON CONFLICT (email) DO NOTHING`,
            [user.name, user.email, hashed]
        )
    }

    for (const author of authors) {
        await postgres.query(
            `INSERT INTO authors (name, bio, created_at, updated_at)
             VALUES ($1, $2, NOW(), NOW())
             ON CONFLICT DO NOTHING`,
            [author.name, author.bio]
        )
    }

    for (const book of books) {
        await postgres.query(
            `INSERT INTO books (title, description, id_user, created_at, updated_at)
             VALUES ($1, $2, $3, NOW(), NOW())
             ON CONFLICT DO NOTHING`,
            [book.title, book.description, book.id_user]
        )
    }

    for (const [bookIdx, authorIdx] of bookAuthors) {
        await postgres.query(
            `INSERT INTO book_authors (id_book, id_author)
             VALUES ($1, $2)
             ON CONFLICT DO NOTHING`,
            [bookIdx, authorIdx]
        )
    }
}
