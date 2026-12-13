export async function up(db) {
    await db.query(`
        CREATE TABLE book_authors (
            id SERIAL PRIMARY KEY,
            id_book INTEGER NOT NULL REFERENCES books(id) ON DELETE CASCADE,
            id_author INTEGER NOT NULL REFERENCES authors(id) ON DELETE CASCADE,
            UNIQUE (id_book, id_author)
        )
    `)
}

export async function down(db) {
    await db.query('DROP TABLE book_authors')
}
