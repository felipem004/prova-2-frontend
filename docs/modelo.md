# Modelo de Dados — Biblioteca

```mermaid
erDiagram
    users {
        int id PK
        text name
        text email
        text password
        text picture
        timestamptz created_at
        timestamptz updated_at
    }

    books {
        int id PK
        text title
        text description
        text cover
        int id_user FK
        timestamptz created_at
        timestamptz updated_at
    }

    authors {
        int id PK
        text name
        text bio
        timestamptz created_at
        timestamptz updated_at
    }

    book_authors {
        int id PK
        int id_book FK
        int id_author FK
    }

    messages {
        int id PK
        int id_book FK
        int id_user FK
        text name
        text message
        timestamptz date
    }

    users ||--o{ books : "tem na estante"
    books }o--o{ authors : "escrito por (N×N)"
    book_authors }|--|| books : ""
    book_authors }|--|| authors : ""
    books ||--o{ messages : "sala do chat"
    users ||--o{ messages : "envia"
```
