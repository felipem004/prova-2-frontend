# design.md — Prova 2 · Frontend · UNIFAAT 2026.2

Domínio: **Biblioteca**
Decisões de design registradas aqui para que qualquer integrante possa continuar o trabalho sem perguntar.

---

## 1. Domínio e entidades

### Por que Biblioteca?

Atende todos os mínimos do briefing de forma natural:
- 3 entidades: `User`, `Book`, `Author`
- 1×N: um usuário tem muitos livros na estante (`books.id_user → users.id`)
- N×N: um livro tem muitos autores e um autor escreveu muitos livros (`book_authors`)
- Upload de imagem: capa do livro (`books.cover`)
- Sala do chat: o livro é a sala — só entra quem tem aquele livro na estante

### Modelo de dados

```
users
  id            SERIAL PK
  name          TEXT NOT NULL
  email         TEXT NOT NULL UNIQUE
  password      TEXT NOT NULL          ← bcrypt, nunca em texto
  picture       TEXT NULL
  created_at    TIMESTAMPTZ
  updated_at    TIMESTAMPTZ

books
  id            SERIAL PK
  title         TEXT NOT NULL
  description   TEXT NULL
  cover         TEXT NULL              ← nome do arquivo em storage/books/
  id_user       INTEGER FK → users.id  ← relação 1×N
  created_at    TIMESTAMPTZ
  updated_at    TIMESTAMPTZ

authors
  id            SERIAL PK
  name          TEXT NOT NULL
  bio           TEXT NULL
  created_at    TIMESTAMPTZ
  updated_at    TIMESTAMPTZ

book_authors                           ← pivô da N×N
  id            SERIAL PK
  id_book       INTEGER FK → books.id
  id_author     INTEGER FK → authors.id
  UNIQUE (id_book, id_author)

messages
  id            SERIAL PK
  id_book       INTEGER FK → books.id  ← sala do chat
  id_user       INTEGER FK → users.id
  name          TEXT NOT NULL
  message       TEXT NOT NULL
  date          TIMESTAMPTZ NOT NULL
```

### Índice do Elasticsearch

Índice: `books`

```json
{
  "id":          "<postgres id>",
  "title":       "...",
  "description": "...",
  "id_user":     1
}
```

Campos sensíveis (`cover` como path absoluto, password do user) **nunca entram no índice**.
A busca usa `multi_match` em `title` e `description` com `fuzziness: "AUTO"`.

---

## 2. Arquitetura de servidores

### Mapa de containers e redes

```
edge-network
├── nginx-container          (porta 8080)
├── nodeweb-container        (ponte: edge + data)
├── nodewebsocket-container  (ponte: edge + data)
├── nodemcp-container        (porta 3003; ponte: edge + data) ← harness precisa
└── grafana-container        (porta 3002; ponte: edge + data)

data-network
├── nodeweb-container        (ponte)
├── nodewebsocket-container  (ponte)
├── nodemcp-container        (ponte)
├── nodeworker-syncelastic   (fila sync-elastic)
├── nodeworker-savemessage   (fila save-message)
├── nodecommand-container    (efêmero, run --rm)
├── postgres-container       (sem ports)
├── rabbitmq-container       (sem ports de dados; painel 15672 justificado)
├── elasticsearch-container  (sem ports)
├── redis-container          (sem ports)
├── prometheus-container     (sem ports externos)
└── grafana-container        (ponte)

sem rede (só escreve no volume)
└── nodevitecompiler-container
```

### Fluxo de uma requisição HTTP

```
Navegador → Nginx (8080) → /api/* strip prefix → nodeweb:NODE_WEB_PORT
                         → /socket.io/*        → nodewebsocket:3001
                         → /metrics            → 404 (bloqueado no Nginx)
                         → /* (estáticos)      → public-volume
```

### Fluxo do chat (Websocket)

```
Navegador
  → socket.io handshake (cookie auth_token validado em io.use)
  → chat:join  → ChatJoinEvent → confere N×N via BookService → notify(exchange)
  → chat:message → ChatMessageEvent → notify(exchange) → dispatch(SaveMessageJob, fila save-message)
                                                       ↓
                                              nodeworker-savemessage
                                                       ↓
                                                 MessageModel.create (Postgres)
  → chat:typing → ChatTypingEvent → notify(exchange) [efêmero]

exchange fanout → fila dinâmica de cada instância websocket → io.emit para os clients conectados
```

### Fluxo de indexação no Elasticsearch

```
POST /me/books (CreateBookController)
  → BookService.create(...)
  → SyncBookElasticJob.dispatch("sync-elastic", { id })
  → response ao cliente (rápido)

nodeworker-syncelastic (fila sync-elastic)
  → SyncBookElasticJob.handle({ id })
  → BookElasticService.sync(id) → upsert ou remove no índice books
```

O Command `reindex` também usa esse mesmo fluxo — nunca indexa direto.

---

## 3. JWT e cookie

- Login devolve JWT assinado com `JWT_SECRET` (`.env`), `expiresIn: "24h"`
- Cookie: `auth_token`, `path=/`, `SameSite=Strict`, `max-age=86400`
- **Nenhuma** view guarda o token em `localStorage` ou variável global
- `AuthMiddleware` lê `request.cookies.auth_token`, valida, popula `request.userId`
- Logout e qualquer 401 apagam o cookie (`max-age=0`) e redirecionam para `/login`
- No websocket: JWT lido em `socket.handshake.headers.cookie` no `io.use`; `socket.data.userId` populado ali

---

## 4. API Contextual

Todas as rotas de `/me/*` usam `request.userId` (vindo do token), **nunca** um id da URL ou do body.

| Rota                              | Quem é o usuário   |
|-----------------------------------|--------------------|
| `GET /me`                         | token              |
| `PUT /me`                         | token              |
| `GET /me/books`                   | token              |
| `POST /me/books`                  | token              |
| `PUT /me/books/:id`               | token + valida dono|
| `DELETE /me/books/:id`            | token + valida dono|
| `POST /me/books/:id/cover`        | token + valida dono|
| `GET /me/books/:id/cover`         | token              |
| `POST /me/books/:id/authors`      | token + valida dono|
| `DELETE /me/books/:id/authors/:a` | token + valida dono|

---

## 5. Cache Redis (cache-aside)

Duas entidades com cache: **livros do usuário** (`GET /me/books`) e **autores** (`GET /authors`).

Chave: `books:user:{userId}:page:{page}:limit:{limit}` e `authors:page:{page}:limit:{limit}`
TTL: 60 segundos
Invalidação: `POST`, `PUT`, `DELETE` em qualquer livro/autor apaga a chave do padrão correspondente

Resposta sempre inclui cabeçalho `X-Cache: HIT` ou `X-Cache: MISS`.

---

## 6. Métricas (Prometheus)

Registradas em `utils/metrics.js`:

| Métrica                            | Tipo      | Labels                    | Onde é incrementada      |
|------------------------------------|-----------|---------------------------|--------------------------|
| `http_request_duration_seconds`    | Histogram | method, route, status     | MetricsMiddleware        |
| `cache_hits_total`                 | Counter   | —                         | CacheService.getList     |
| `cache_misses_total`               | Counter   | —                         | CacheService.getList     |
| `jobs_dispatched_total`            | Counter   | job                       | Cada Job (no dispatch)   |

Painel do Grafana (provisionado por arquivo em `docker/grafana/provisioning/`):
- Requisições por segundo por rota
- Taxa de erro (4xx e 5xx)
- Hit rate do cache (`cache_hits_total / (cache_hits_total + cache_misses_total)`)

---

## 7. MCP — 3 Tools

| Tool                           | `name`                        | O que faz                                              |
|--------------------------------|-------------------------------|--------------------------------------------------------|
| BuscarLivrosTool               | `buscar_livros`               | Busca livros no Elasticsearch por título/descrição     |
| ListarAutoresTool              | `listar_autores`              | Lista autores cadastrados, com filtro opcional por nome|
| UltimasMensagensDaSalaTool     | `ultimas_mensagens_da_sala`   | Histórico do chat de um livro específico               |

Cada Tool tem `description` que diz **quando usar** e **quando não usar**, e reaproveitam os Services (sem copiar regra de negócio).

---

## 8. Frontend — estrutura de pastas

```
resources/
├── login.html
├── books.html
├── profile.html
├── cover.html
├── my-books.html
├── authors.html
├── book-authors.html
├── search.html
├── chat.html
├── css/
│   └── app.css
└── js/
    ├── api/
    │   ├── _clientApi.ts      ← Axios com baseURL "/api" e withCredentials
    │   ├── authApi.ts
    │   ├── meApi.ts
    │   ├── booksApi.ts
    │   ├── authorsApi.ts
    │   └── searchApi.ts
    ├── components/
    │   ├── Header.tsx
    │   ├── Alert.tsx
    │   ├── Pagination.tsx
    │   ├── BookForm.tsx
    │   ├── AuthorForm.tsx
    │   └── CacheLabel.tsx
    ├── hooks/
    │   ├── useAxios.ts
    │   └── usePaginated.ts    ← hook próprio genérico: Paginated<T> + page state
    ├── pages/
    │   ├── login.tsx
    │   ├── books.tsx
    │   ├── profile.tsx
    │   ├── cover.tsx
    │   ├── my-books.tsx
    │   ├── authors.tsx
    │   ├── book-authors.tsx
    │   ├── search.tsx
    │   └── chat.tsx
    ├── types/
    │   ├── models.ts          ← User, Book, Author, Paginated<T>, tipos derivados
    │   └── chat.ts            ← ClientToServerEvents, ServerToClientEvents, etc.
    └── utils/
        ├── checkAuthentication.ts
        └── getErrorMessage.ts
```

---

## 9. Generics obrigatórios (item 9 da nota)

```ts
// Paginated<T> — usado em toda listagem
export type Paginated<T> = {
  page: number
  limit: number
  total: number
  next: number | null
  data: T[]
}

// Fábrica de API CRUD — evita repetir o mesmo código para cada entidade
export const createCrudApi = <T extends { id: number }, TCreate>(resource: string) => ({
  list: (page: number, limit = 10): Promise<Paginated<T>> => ...,
  create: (body: TCreate): Promise<T> => ...,
  update: (id: number, body: Partial<TCreate>): Promise<T> => ...,
  remove: (id: number): Promise<void> => ...,
})

// useAxios<T> — hook genérico (já existe no curso, copiar e ajustar)
export function useAxios<T>(url: string | null): UseAxiosResult<T>

// usePaginated<T> — hook próprio do grupo
export function usePaginated<T>(fetchFn: (page: number) => Promise<Paginated<T>>)

// Eventos do websocket tipados
interface ClientToServerEvents {
  'chat:join':    (payload: { bookId: number }) => void
  'chat:message': (payload: { bookId: number; text: string }) => void
  'chat:typing':  (payload: { bookId: number }) => void
}
interface ServerToClientEvents {
  'chat:joined':  (payload: { name: string; online: OnlineUser[] }) => void
  'chat:message': (payload: ChatMessage) => void
  'chat:typing':  (payload: { userId: number; name: string }) => void
  'presence:list':(payload: OnlineUser[]) => void
}
```

---

## 10. Padrões de código (obrigatórios pelo briefing)

- Sem `else` / `else if` — early return, `continue` ou valor padrão
- Só `const` — `let` só se for inevitável (ex.: acumulador de loop), nunca `var`
- Booleanos: `isLoading`, `isSelected`, `setIsLoading`
- Handlers nomeados: `handleSubmit`, `handleDelete`, `handleToggleAuthor` — sem lógica inline no JSX
- Nada de `any` no TypeScript — `unknown` + narrowing se necessário
- `import` / `export` ES module em todos os fontes — sem `require`
- `async/await` com `try/catch` nas chamadas à API
- `Promise.all` quando houver duas chamadas independentes (ex.: carregar livros e autores em paralelo na V7)
- Encadeamento opcional (`?.`) e coalescência nula (`??`) para campos que podem ser `null` (ex.: `book.cover ?? "/img/no-cover.png"`)

---

## 11. Checklist de itens que zeram (referência rápida)

| O que zera                                              | Como evitar                                              |
|---------------------------------------------------------|----------------------------------------------------------|
| Projeto em fork do repositório do professor             | Novo repositório, criado do zero                         |
| Repositório privado                                     | Confirmar em aba anônima                                 |
| `.env` commitado                                        | `.gitignore` antes do primeiro commit                    |
| `public/` versionado                                    | `.gitignore`                                             |
| Vite rodando fora do Docker                             | Build só via container `nodevitecompiler`                |
| JWT em `localStorage`                                   | Só cookie `auth_token`                                   |
| Event gravando no banco direto                          | Sempre via `SaveMessageJob`                              |
| Controller indexando no Elasticsearch direto            | Sempre via `SyncBookElasticJob`                          |
| Websocket aceitando conexão sem JWT                     | `io.use(...)` validando no handshake                     |
| Rota `/me` aceitando id do cliente                      | Só `request.userId` do token                             |
| Senha gravada sem bcrypt                                | `bcrypt.hash` no `RegisterController`                    |
| `any` espalhado ou `tsc --noEmit` com erros             | `"strict": true` no tsconfig; CI rodando `tsc --noEmit` |
| `require` nos fontes                                    | Só `import`/`export` ESM                                 |
| Container de banco na `edge-network` ou com `ports:`    | Conferir a tabela de redes antes de fazer push           |
| PR fora do prazo (após 15/12 23:59)                     | Abrir antes de dormir no dia 14                          |
| Branch do PR com nome errado                            | `RA-prova-2` exato (RA do integrante 1)                  |
| Falta à aula de 14/12                                   | Presença obrigatória de cada integrante                  |
