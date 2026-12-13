# tasks.md — Prova 2 · Frontend · UNIFAAT 2026.2

Domínio escolhido: **Biblioteca**
Entidades: `User` (1), `Book` (2), `Author` (3)
Relação N×N: `Book ↔ Author` (tabela pivô `book_authors`)
Relação 1×N: `User → Book` (livros que o usuário tem na estante — `id_user` em `books`)
Upload de imagem: capa do livro (`cover` em `books`)
Sala do chat: `Book` (só entra quem tem o livro na estante)

> Legenda de status: `[ ]` pendente · `[x]` concluído

---

## Bloco 0 — Repositório e base do projeto

- [ ] **0.1** Confirmar que o repositório do grupo está público no GitHub (`felipem004/prova-2-frontend`)
- [ ] **0.2** Adicionar `.gitignore` bloqueando `.env`, `node_modules/`, `public/`, `storage/users/`
- [ ] **0.3** Copiar a estrutura do projeto do curso (`src/`) para a raiz do repositório do grupo
  - Copiar: `_web.js`, `_websocket.js`, `_worker.js`, `_command.js`, `_mcp.js`
  - Copiar: `bootstrap/`, `database/connections/`, `utils/`, `routes/`
  - Copiar: `docker/` inteiro (Dockerfiles, Nginx, Prometheus, Grafana)
  - Copiar: `vite.config.js`, `tsconfig.json`, `package.json`, `package-lock.json`
- [ ] **0.4** Criar `.env.example` com todas as variáveis necessárias (sem valores secretos)
- [ ] **0.5** Criar `docker-compose.yml` com todos os containers mínimos e as duas redes (`edge-network`, `data-network`)
  - Containers: `nginx`, `nodevitecompiler`, `nodeweb`, `nodewebsocket`, `nodeworker-syncelastic`, `nodeworker-savemessage`, `nodemcp`, `nodecommand`, `postgres`, `rabbitmq`, `elasticsearch`, `redis`, `prometheus`, `grafana`
  - Volumes: `public-volume`, `postgres-volume`, `elastic-volume`, `rabbitmq-volume`, `prometheus-volume`, `grafana-volume`
- [ ] **0.6** Criar `docs/modelo.md` com diagrama Mermaid `erDiagram` das 3 entidades + pivô + campo de imagem
- [ ] **0.7** Criar `docs/arquitetura.md` com diagrama Mermaid dos containers, redes e fluxo do chat

---

## Bloco 1 — Docker e infraestrutura

- [ ] **1.1** Garantir que `postgres`, `elasticsearch` e `redis` **não têm `ports:`** e ficam **só na `data-network`**
- [ ] **1.2** Garantir que `rabbitmq` fica só na `data-network` (painel 15672 pode ter `ports:` com justificativa no README)
- [ ] **1.3** Garantir que `nodeweb` e `nodewebsocket` estão nas **duas redes** (ponte)
- [ ] **1.4** Garantir que `nodemcp` está na `data-network` com porta publicada (o harness precisa)
- [ ] **1.5** Garantir que `nodeworker-*`, `nodecommand`, `prometheus` ficam **só na `data-network`**
- [ ] **1.6** Configurar o container `nodevitecompiler` para escrever no `public-volume` via `vite build --watch`; Nginx monta o mesmo volume (`/var/www/public:ro`)
- [ ] **1.7** Confirmar que `docker compose up -d --build` sobe tudo sem passo manual
- [ ] **1.8** Testar `docker compose down -v && docker compose up -d --build` — o site tem de voltar sozinho (prova do volume de estáticos)

---

## Bloco 2 — Entrypoints e fábricas (`utils/`)

- [ ] **2.1** Manter `utils/event.js` — `createEvent({ name, handle })` validando `name` e `handle`
- [ ] **2.2** Manter `utils/job.js` — `createJob({ name, handle })` com método `dispatch(queue, payload)`
- [ ] **2.3** Manter `utils/tool.js` — `createTool({ name, description, input, handle })` validando os quatro campos
- [ ] **2.4** Manter `utils/loadEvents.js` — varre `app/Events/` recursivamente, devolve mapa `name → event`
- [ ] **2.5** Manter `utils/loadJobs.js` — varre `app/Jobs/`, devolve mapa `name → handler`
- [ ] **2.6** Manter `utils/loadCommands.js` — varre `app/Commands/`, registra cada command no `program` do Commander
- [ ] **2.7** Manter `utils/loadTools.js` — varre `app/Tools/`, devolve array de tools

---

## Bloco 3 — Banco de dados: Models e Migrations

- [ ] **3.1** Criar `app/Models/UserModel.js` — Sequelize, tabela `users` (id, name, email, password, picture, timestamps)
- [ ] **3.2** Criar `app/Models/BookModel.js` — Sequelize, tabela `books` (id, title, description, cover, id_user, timestamps)
- [ ] **3.3** Criar `app/Models/AuthorModel.js` — Sequelize, tabela `authors` (id, name, bio, timestamps)
- [ ] **3.4** Criar `app/Models/BookAuthorModel.js` — Sequelize, tabela pivô `book_authors` (id, id_book, id_author)
- [ ] **3.5** Criar `app/Models/MessageModel.js` — Sequelize, tabela `messages` (id, id_book (sala), id_user, name, message, date)
- [ ] **3.6** Criar `database/relations.js` — definir `User.hasMany(Book)`, `Book.belongsTo(User)`, `Book.belongsToMany(Author)`, `Author.belongsToMany(Book)` via `BookAuthorModel`
- [ ] **3.7** Criar migration `001_create_users_table.js`
- [ ] **3.8** Criar migration `002_create_books_table.js` (com `id_user` FK)
- [ ] **3.9** Criar migration `003_create_authors_table.js`
- [ ] **3.10** Criar migration `004_create_book_authors_table.js` (pivô)
- [ ] **3.11** Criar migration `005_create_messages_table.js` (com `id_book` e `id_user`)

---

## Bloco 4 — Commands (`app/Commands/`)

- [ ] **4.1** Criar `app/Commands/MigrateCommand.js` — roda todas as migrations pendentes em ordem
- [ ] **4.2** Criar `app/Commands/SeedCommand.js` — popula `users` (bcrypt), `books`, `authors`, `book_authors`; inclui usuário de teste `teste@biblioteca.com` / `123456`
- [ ] **4.3** Criar `app/Commands/ReindexCommand.js` — lê todos os `books` do Postgres e despacha um `SyncBookElasticJob` por registro (nunca indexa direto)

---

## Bloco 5 — Middlewares (`app/Http/Middlewares/`)

- [ ] **5.1** Criar `ParseCookiesMiddleware.js` — lê o header `Cookie` e popula `request.cookies`
- [ ] **5.2** Criar `AuthMiddleware.js` — lê `request.cookies.auth_token`, valida JWT, distingue ausente / inválido / expirado (todos 401), popula `request.userId`
- [ ] **5.3** Criar `VerifyImageMiddleware.js` — valida extensão do arquivo (jpg, jpeg, png, gif, webp); 400 se inválida
- [ ] **5.4** Criar `MetricsMiddleware.js` — histograma `http_request_duration_seconds` por método, rota e status
- [ ] **5.5** Criar `CorsMiddleware.js` — libera o Vite HMR em desenvolvimento

---

## Bloco 6 — Services (`app/Services/`)

- [ ] **6.1** Criar `app/Services/BookElasticService.js`
  - `toDocument(book)` — só campos de texto (sem `password`, sem campo sensível)
  - `upsert(book)` — PUT `books/_doc/{id}`
  - `remove(id)` — DELETE `books/_doc/{id}` (404 não é erro)
  - `sync(id)` — lê o estado atual no Postgres e chama `upsert` ou `remove`
  - `bulkIndex(books)` — POST `/_bulk` para carga em lote
  - `searchIds(query, { page, limit })` — `multi_match` em `title` e `description` com `fuzziness: "AUTO"`, devolve `{ total, ids }`
- [ ] **6.2** Criar `app/Services/CacheService.js`
  - `getList(key)` — lê do Redis; retorna `{ hit: true, data }` ou `{ hit: false }`
  - `setList(key, data, ttl)` — grava com TTL (padrão 60 s)
  - `invalidate(key)` — apaga a chave
- [ ] **6.3** Criar `app/Services/UserService.js`
  - `findMe(userId)` — busca por PK, exclui `password` da resposta
  - `updateMe(userId, body)` — atualiza e retorna sem `password`
- [ ] **6.4** Criar `app/Services/BookService.js`
  - `listByUser(userId, page, limit)` — livros do usuário com paginação
  - `create(userId, body)` — cria com `id_user` do token
  - `update(id, userId, body)` — atualiza só se `id_user === userId`
  - `remove(id, userId)` — deleta só se `id_user === userId`
  - `saveCover(id, userId, file)` — salva arquivo em `storage/books/`, atualiza campo `cover`
  - `getCoverPath(id)` — devolve o caminho absoluto do arquivo de capa
- [ ] **6.5** Criar `app/Services/AuthorService.js` — CRUD completo de autores
- [ ] **6.6** Criar `app/Services/BookAuthorService.js`
  - `associate(userId, bookId, authorId)` — confere que o livro pertence ao usuário, insere na pivô
  - `dissociate(userId, bookId, authorId)` — confere dono, remove da pivô

---

## Bloco 7 — Controllers (`app/Http/Controllers/`)

> Regra: **Controller valida + chama Service + responde**. Nenhuma regra de negócio dentro do Controller.

**Auth**
- [ ] **7.1** `LoginController.js` — `POST /login`; `bcrypt.compare`; grava cookie `auth_token` (`path=/`, `SameSite=Strict`, `max-age=86400`); 401 se credenciais erradas
- [ ] **7.2** `RegisterController.js` — `POST /users` (público, sem token); `bcrypt.hash(password, 10)`; despacha `SyncBookElasticJob` se necessário

**Perfil (API Contextual)**
- [ ] **7.3** `GetMeController.js` — `GET /me`; `request.userId` do token; sem `password` na resposta
- [ ] **7.4** `UpdateMeController.js` — `PUT /me`; `request.userId` do token; sem `password` na resposta

**Livros do usuário (`/me/books`)**
- [ ] **7.5** `ListMyBooksController.js` — `GET /me/books?page=&limit=`; paginação + cache-aside (`X-Cache: HIT/MISS`); invalida na escrita
- [ ] **7.6** `CreateBookController.js` — `POST /me/books`; `id_user` do token; despacha `SyncBookElasticJob`
- [ ] **7.7** `UpdateBookController.js` — `PUT /me/books/:id`; valida dono; despacha `SyncBookElasticJob`
- [ ] **7.8** `DeleteBookController.js` — `DELETE /me/books/:id`; valida dono; despacha `SyncBookElasticJob`

**Capa do livro**
- [ ] **7.9** `UploadCoverController.js` — `POST /me/books/:id/cover`; `multipart/form-data`; `VerifyImageMiddleware` antes; salva em `storage/books/`; atualiza `cover` no banco; despacha `SyncBookElasticJob`
- [ ] **7.10** `GetCoverController.js` — `GET /me/books/:id/cover`; lê o arquivo do disco e responde com `Content-Type` correto (precisa do token; `<img src>` não manda cookie, então a view usa Axios `responseType: "blob"` + `URL.createObjectURL`)

**Autores (`/authors`)**
- [ ] **7.11** `ListAuthorsController.js` — `GET /authors?page=&limit=`; cache-aside
- [ ] **7.12** `CreateAuthorController.js` — `POST /authors`
- [ ] **7.13** `UpdateAuthorController.js` — `PUT /authors/:id`
- [ ] **7.14** `DeleteAuthorController.js` — `DELETE /authors/:id`

**Relação N×N — autores de um livro (`/me/books/:id/authors`)**
- [ ] **7.15** `AssociateAuthorController.js` — `POST /me/books/:id/authors`; body `{ id_author }`; valida dono do livro
- [ ] **7.16** `DissociateAuthorController.js` — `DELETE /me/books/:id/authors/:authorId`; valida dono

**Busca**
- [ ] **7.17** `SearchBooksController.js` — `GET /search/books?q=`; chama `BookElasticService.searchIds`; resultado paginado

**Métricas**
- [ ] **7.18** `MetricsController.js` — `GET /metrics`; só acessível pela `data-network` (Nginx bloqueia de fora)

---

## Bloco 8 — Jobs (`app/Jobs/`)

- [ ] **8.1** Criar `SyncBookElasticJob.js` — fila `sync-elastic`; `handle({ id })` chama `BookElasticService.sync(id)`; incrementa counter `jobs_dispatched_total{job="SyncBookElasticJob"}`
- [ ] **8.2** Criar `SaveMessageJob.js` — fila `save-message`; `handle({ id_book, id_user, name, message, sentAt })` grava em `messages`; incrementa counter `jobs_dispatched_total{job="SaveMessageJob"}`

---

## Bloco 9 — Websocket Events (`app/Events/Chat/`)

- [ ] **9.1** Criar `ChatJoinEvent.js` — `chat:join`; valida JWT do `socket.handshake.headers.cookie`; confere relação N×N (livro na estante do usuário) via `BookService`; adiciona à sala `room-{bookId}`; notifica `chat:joined` com lista de online
- [ ] **9.2** Criar `ChatMessageEvent.js` — `chat:message`; `userId` vem de `socket.data.userId` (nunca do payload); publica no exchange; despacha `SaveMessageJob`
- [ ] **9.3** Criar `ChatTypingEvent.js` — `chat:typing`; efêmero; `userId` de `socket.data`; notifica a sala

Regras obrigatórias (conferidas na correção):
- JWT validado **no handshake** (`io.use(...)`) — conexão recusada sem token válido
- `socket.data.userId` populado no handshake; payload do cliente **nunca** carrega o userId
- Websocket **não** grava no banco — só despacha `SaveMessageJob`
- Exchange fanout + fila dinâmica por instância (já implementado no `_websocket.js` do curso)

---

## Bloco 10 — MCP Tools (`app/Tools/`)

- [ ] **10.1** Criar `BuscarLivrosTool.js` — `buscar_livros`; recebe `query` (string) e `limite` (int, padrão 10); chama `BookElasticService.searchIds` via Service; description explica quando usar e quando **não** usar; nunca devolve `password`
- [ ] **10.2** Criar `ListarAutoresTool.js` — `listar_autores`; recebe `busca` (string opcional) e `limite`; lê `AuthorModel`; description diz que é para listar autores cadastrados
- [ ] **10.3** Criar `UltimasMensagensDaSalaTool.js` — `ultimas_mensagens_da_sala`; recebe `id_book` (int) e `limite` (int, padrão 10); lê `MessageModel WHERE id_book = ?`; description diz que é para ver o histórico do chat de um livro

---

## Bloco 11 — Rotas (`routes/`)

- [ ] **11.1** Criar `routes/router.js` registrando na ordem correta:
  - `CorsMiddleware`, `MetricsMiddleware`, `GET /metrics`, `ParseCookiesMiddleware`, `express.json()`, `express.urlencoded()`, `fileUpload()`
  - `POST /login` (público), `POST /users` (público)
  - `GET /me`, `PUT /me` (AuthMiddleware)
  - `GET /me/books`, `POST /me/books`, `PUT /me/books/:id`, `DELETE /me/books/:id` (AuthMiddleware)
  - `POST /me/books/:id/cover` (AuthMiddleware + VerifyImageMiddleware), `GET /me/books/:id/cover` (AuthMiddleware)
  - `POST /me/books/:id/authors`, `DELETE /me/books/:id/authors/:authorId` (AuthMiddleware)
  - `GET /authors`, `POST /authors`, `PUT /authors/:id`, `DELETE /authors/:id` (AuthMiddleware)
  - `GET /search/books` (AuthMiddleware)
  - Fallback 404

---

## Bloco 12 — Observabilidade

- [ ] **12.1** Criar `utils/metrics.js` com `Registry`, histograma `http_request_duration_seconds`, counters `cache_hits_total`, `cache_misses_total`, `jobs_dispatched_total{job}`
- [ ] **12.2** Usar `cacheHits` e `cacheMisses` em `CacheService.js`
- [ ] **12.3** Usar `jobsDispatched` nos dois Jobs
- [ ] **12.4** Configurar `docker/prometheus/prometheus.yml` — scrape do `nodeweb:NODE_WEB_PORT/metrics` a cada 5 s (pela `data-network`)
- [ ] **12.5** Criar `docker/grafana/provisioning/` com datasource do Prometheus e painel provisionado por arquivo com: requisições/s por rota, taxa de erro (4xx/5xx), hit rate do cache

---

## Bloco 13 — Frontend: tipos e cliente Axios

- [ ] **13.1** Criar `resources/js/types/models.ts` com:
  - `User`, `Book`, `Author`, `BookAuthor`, `Message`
  - `Paginated<T>` — `{ page, limit, total, next: number | null, data: T[] }`
  - Tipos derivados: `BookCreate` = `Omit<Book, "id" | "cover" | "id_user">`, `BookUpdate` = `Partial<BookCreate>`, `AuthorCreate` = `Omit<Author, "id">`, `UserCreate`, `UserUpdate`
- [ ] **13.2** Criar `resources/js/types/chat.ts` com `ClientToServerEvents`, `ServerToClientEvents`, `ChatMessage`, `OnlineUser`
- [ ] **13.3** Criar `resources/js/api/_clientApi.ts` — Axios com `baseURL: "/api"`, `withCredentials: true`; interceptor de resposta que apaga o cookie e redireciona para `/login` em qualquer 401
- [ ] **13.4** Criar `resources/js/api/authApi.ts` — `login(email, password)`, `register(name, email, password)`
- [ ] **13.5** Criar `resources/js/api/meApi.ts` — `getMe()`, `updateMe(body: UserUpdate)`
- [ ] **13.6** Criar `resources/js/api/booksApi.ts` — `createCrudApi<Book, BookCreate>("me/books")` mais `uploadCover(id, file)`, `getCoverUrl(id)` (Axios `responseType: "blob"` + `URL.createObjectURL`)
- [ ] **13.7** Criar `resources/js/api/authorsApi.ts` — `createCrudApi<Author, AuthorCreate>("authors")`
- [ ] **13.8** Criar `resources/js/api/searchApi.ts` — `searchBooks(q, page): Promise<Paginated<Book>>`
- [ ] **13.9** Criar `resources/js/hooks/useAxios.ts` — hook genérico `useAxios<T>(url)` com `data`, `error`, `isLoading`, `refetch`
- [ ] **13.10** Configurar `tsconfig.json` com `"strict": true`; CI: `npx tsc --noEmit` sem erros

---

## Bloco 14 — Frontend: views React (9 obrigatórias)

- [ ] **V1 — 14.1** `resources/js/pages/login.tsx` + `resources/login.html`
  - Formulário controlado (email + senha); link "criar conta" abre formulário de cadastro
  - `POST /login` grava cookie `auth_token`; sucesso redireciona para `/books`
  - `POST /users` cria conta; 3 estados: loading, erro (mensagem legível), sucesso

- [ ] **V2 — 14.2** `resources/js/pages/books.tsx` + `resources/books.html`
  - Lista paginada de livros do usuário (`GET /me/books?page=&limit=`)
  - Botões "Anterior" / "Próxima" habilitados via campo `next`
  - Cabeçalho `X-Cache: HIT/MISS` exibido como selo na tela
  - 3 estados: loading, erro, sucesso

- [ ] **V3 — 14.3** `resources/js/pages/profile.tsx` + `resources/profile.html`
  - `GET /me` pré-preenche formulário; `PUT /me` salva alterações
  - `useRef` para foco no primeiro campo com erro
  - 3 estados

- [ ] **V4 — 14.4** `resources/js/pages/cover.tsx` + `resources/cover.html`
  - Seletor de arquivo com preview local antes do envio (`URL.createObjectURL` no `<input>`)
  - Rejeita extensão inválida antes de enviar (client-side)
  - `POST /me/books/:id/cover` com `FormData`
  - Exibe a capa salva via Axios `responseType: "blob"` + `URL.createObjectURL`
  - 3 estados

- [ ] **V5 — 14.5** `resources/js/pages/my-books.tsx` + `resources/my-books.html`
  - Lista, cria, edita e exclui livros do usuário (`/me/books`)
  - Estado levantado no componente pai; formulário inline de criação/edição
  - 3 estados por operação

- [ ] **V6 — 14.6** `resources/js/pages/authors.tsx` + `resources/authors.html`
  - CRUD completo de autores (`/authors`)
  - Reaproveiта o mesmo `useAxios` e componentes de V5
  - 3 estados

- [ ] **V7 — 14.7** `resources/js/pages/book-authors.tsx` + `resources/book-authors.html`
  - Lista autores disponíveis; caixas de seleção para associar/desassociar autores a um livro
  - `Promise.all` para carregar livros e autores em paralelo
  - `POST /me/books/:id/authors` / `DELETE /me/books/:id/authors/:authorId`
  - `toggleAuthor(selectedIds, authorId): number[]` sem `else`

- [ ] **V8 — 14.8** `resources/js/pages/search.tsx` + `resources/search.html`
  - Campo de busca com debounce (~300 ms) via `useEffect` com limpeza
  - `GET /search/books?q=` lista resultados paginados
  - 3 estados

- [ ] **V9 — 14.9** `resources/js/pages/chat.tsx` + `resources/chat.html`
  - Seletor de livro (sala); Socket.IO com `withCredentials: true`
  - `chat:join` ao entrar; exibe lista de online
  - `chat:message` para enviar; scroll automático com `useRef`
  - `chat:typing` com indicador "fulano está digitando…"
  - `useEffect` com limpeza (desconecta ao sair da página)
  - Eventos tipados com `Socket<ServerToClientEvents, ClientToServerEvents>`

**Regras comuns a todas as views:**
- Sem token → redireciona para `/login` (verificado antes do render)
- 401 no Axios → interceptor apaga cookie e redireciona
- `Header` comum com botão "Sair"
- Nenhum `fetch` ou Axios solto dentro de componente; toda chamada em `resources/js/api/`
- Sem `else` / `else if`; só `const`; sem `any`

---

## Bloco 15 — Vite

- [ ] **15.1** Configurar `vite.config.js` com `root: "resources"`, plugin React, `outDir: "../public"`, entradas para todos os 9 `.html`
- [ ] **15.2** Confirmar que `public/` **não** está versionado (`.gitignore`)
- [ ] **15.3** Confirmar que o container `nodevitecompiler` escreve no `public-volume` e o Nginx lê o mesmo volume

---

## Bloco 16 — Entrega

- [ ] **16.1** Escrever `README.md` na raiz com: integrantes (nome, RA, GitHub, o que fez), como subir, endereços, usuário de teste, prova de cada servidor (comandos prontos), "O que não ficou pronto"
- [ ] **16.2** Testar o README numa pasta limpa seguindo só ele, linha por linha
- [ ] **16.3** Confirmar que todos os integrantes têm commits no histórico
- [ ] **16.4** Integrante 1 abre o PR em `luan-tavares/unifaat-2026-frontend`
  - Branch: `RA-prova-2` (RA do integrante 1)
  - Diretório: `RA-prova-2/entrega.md`
  - Título: `PROVA-2 · RA · Nome`
  - `entrega.md` com link do repositório do grupo e nome+RA de cada integrante
- [ ] **16.5** Confirmar que o PR foi aberto **antes de 15/12/2026 às 23:59:59**
