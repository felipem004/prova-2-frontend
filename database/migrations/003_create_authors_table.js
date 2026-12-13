export async function up(db) {
    await db.query(`
        CREATE TABLE authors (
            id SERIAL PRIMARY KEY,
            name TEXT NOT NULL,
            bio TEXT,
            created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP
        )
    `)
}

export async function down(db) {
    await db.query('DROP TABLE authors')
}
