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
- [x] **0.2** `.gitignore` bloqueando `.env`, `node_modules/`, `public/`, `storage/`
- [x] **0.3** Estrutura do projeto criada (entrypoints, bootstrap, database, utils, routes, docker, vite, tsconfig, package.json)
- [x] **0.4** `.env.example` com todas as variáveis necessárias
- [x] **0.5** `docker-compose.yml` com 14 containers, `edge-network` e `data-network`, 7 volumes nomeados
- [x] **0.6** `docs/modelo.md` com diagrama Mermaid `erDiagram`
- [x] **0.7** `docs/arquitetura.md` com diagrama Mermaid de containers, redes e fluxo do chat

---

## Bloco 1 — Docker e infraestrutura

- [x] **1.1** `postgres`, `elasticsearch` e `redis` sem `ports:`, só na `data-network`
- [x] **1.2** `rabbitmq` só na `data-network`; painel 15672 publicado (justificado no README)
- [x] **1.3** `nodeweb` e `nodewebsocket` nas duas redes (ponte)
- [x] **1.4** `nodemcp` na `data-network` com porta 3003 publicada
- [x] **1.5** Workers, `nodecommand` e `prometheus` só na `data-network`
- [x] **1.6** `nodevitecompiler` escreve no `public-volume`; Nginx monta o mesmo volume (`:ro`)
- [ ] **1.7** Confirmar que `docker compose up -d --build` sobe tudo sem passo manual
- [ ] **1.8** Testar `docker compose down -v && docker compose up -d --build` — site volta sozinho

---

## Bloco 2 — Entrypoints e fábricas (`utils/`)

- [x] **2.1** `utils/event.js` — `createEvent({ name, handle })`
- [x] **2.2** `utils/job.js` — `createJob({ name, handle })` com `dispatch(queue, payload)`
- [x] **2.3** `utils/tool.js` — `createTool({ name, description, input, handle })`
- [x] **2.4** `utils/loadEvents.js` — varre `app/Events/` recursivamente
- [x] **2.5** `utils/loadJobs.js` — varre `app/Jobs/`
- [x] **2.6** `utils/loadCommands.js` — varre `app/Commands/`
- [x] **2.7** `utils/loadTools.js` — varre `app/Tools/`

---

## Bloco 3 — Banco de dados: Models e Migrations

- [x] **3.1** `app/Models/UserModel.js`
- [x] **3.2** `app/Models/BookModel.js`
- [x] **3.3** `app/Models/AuthorModel.js`
- [x] **3.4** `app/Models/BookAuthorModel.js`
- [x] **3.5** `app/Models/MessageModel.js`
- [x] **3.6** `database/relations.js`
- [x] **3.7** `001_create_users_table.js`
- [x] **3.8** `002_create_books_table.js`
- [x] **3.9** `003_create_authors_table.js`
- [x] **3.10** `004_create_book_authors_table.js`
- [x] **3.11** `005_create_messages_table.js`

---

## Bloco 4 — Commands (`app/Commands/`)

- [x] **4.1** `MigrateCommand.js`
- [x] **4.2** `SeedCommand.js` — usuário de teste `teste@biblioteca.com` / `123456`
- [x] **4.3** `ReindexCommand.js`

---

## Bloco 5 — Middlewares (`app/Http/Middlewares/`)

- [x] **5.1** `ParseCookiesMiddleware.js`
- [x] **5.2** `AuthMiddleware.js` — JWT do cookie, distingue ausente/inválido/expirado, popula `request.userId`
- [x] **5.3** `VerifyImageMiddleware.js`
- [x] **5.4** `MetricsMiddleware.js`
- [x] **5.5** `CorsMiddleware.js`

---

## Bloco 6 — Services (`app/Services/`)

- [x] **6.1** `BookElasticService.js` — upsert, remove, sync, bulkIndex, searchIds
- [x] **6.2** `CacheService.js` — cache-aside com TTL e counters de hit/miss
- [x] **6.3** `UserService.js` — findMe, updateMe (sem password)
- [x] **6.4** `BookService.js` — CRUD, paginação, saveCover, getCoverPath
- [x] **6.5** `AuthorService.js` — CRUD com paginação
- [x] **6.6** `BookAuthorService.js` — associate, dissociate, userHasBook

---

## Bloco 7 — Controllers (`app/Http/Controllers/`)

- [x] **7.1** `LoginController.js`
- [x] **7.2** `RegisterController.js`
- [x] **7.3** `GetMeController.js`
- [x] **7.4** `UpdateMeController.js`
- [x] **7.5** `ListMyBooksController.js` — cache-aside + `X-Cache`
- [x] **7.6** `CreateBookController.js`
- [x] **7.7** `UpdateBookController.js`
- [x] **7.8** `DeleteBookController.js`
- [x] **7.9** `UploadCoverController.js`
- [x] **7.10** `GetCoverController.js`
- [x] **7.11** `ListAuthorsController.js` — cache-aside + `X-Cache`
- [x] **7.12** `CreateAuthorController.js`
- [x] **7.13** `UpdateAuthorController.js`
- [x] **7.14** `DeleteAuthorController.js`
- [x] **7.15** `AssociateAuthorController.js`
- [x] **7.16** `DissociateAuthorController.js`
- [x] **7.17** `SearchBooksController.js`
- [x] **7.18** `MetricsController.js`

---

## Bloco 8 — Jobs (`app/Jobs/`)

- [x] **8.1** `SyncBookElasticJob.js` — fila `sync-elastic`, incrementa `jobs_dispatched_total`
- [x] **8.2** `SaveMessageJob.js` — fila `save-message`, incrementa `jobs_dispatched_total`

---

## Bloco 9 — Websocket Events (`app/Events/Chat/`)

- [x] **9.1** `ChatJoinEvent.js` — JWT no handshake, confere livro na estante via `BookAuthorService`
- [x] **9.2** `ChatMessageEvent.js` — userId de `socket.data`, publica no exchange, despacha `SaveMessageJob`
- [x] **9.3** `ChatTypingEvent.js` — efêmero, userId de `socket.data`

---

## Bloco 10 — MCP Tools (`app/Tools/`)

- [x] **10.1** `BuscarLivrosTool.js` — `buscar_livros`
- [x] **10.2** `ListarAutoresTool.js` — `listar_autores`
- [x] **10.3** `UltimasMensagensDaSalaTool.js` — `ultimas_mensagens_da_sala`

---

## Bloco 11 — Rotas (`routes/`)

- [x] **11.1** `routes/router.js` completo com todos os endpoints e middlewares na ordem correta

---

## Bloco 12 — Observabilidade

- [x] **12.1** `utils/metrics.js` — Registry, histograma, counters cache e jobs
- [x] **12.2** `CacheService.js` usa `cacheHits` e `cacheMisses`
- [x] **12.3** Jobs incrementam `jobsDispatched`
- [x] **12.4** `docker/prometheus/prometheus.yml` configurado
- [x] **12.5** `docker/grafana/provisioning/` com datasource e painel provisionado

---

## Bloco 13 — Frontend: tipos e cliente Axios

- [x] **13.1** `resources/js/types/models.ts` — User, Book, Author, Paginated<T>, tipos derivados
- [x] **13.2** `resources/js/types/chat.ts` — ClientToServerEvents, ServerToClientEvents
- [x] **13.3** `resources/js/api/_clientApi.ts` — interceptor 401
- [x] **13.4** `resources/js/api/authApi.ts`
- [x] **13.5** `resources/js/api/meApi.ts`
- [x] **13.6** `resources/js/api/booksApi.ts` — CRUD + uploadCover + getCoverBlob
- [x] **13.7** `resources/js/api/authorsApi.ts`
- [x] **13.8** `resources/js/api/searchApi.ts`
- [x] **13.9** `resources/js/hooks/useAxios.ts` + `usePaginated.ts`
- [x] **13.10** `tsconfig.json` com `"strict": true`

---

## Bloco 14 — Frontend: views React (9 obrigatórias)

- [x] **V1 — 14.1** `login.tsx` + `login.html` — login e cadastro, 3 estados
- [x] **V2 — 14.2** `books.tsx` + `books.html` — lista paginada, X-Cache badge
- [x] **V3 — 14.3** `profile.tsx` + `profile.html` — GET/PUT /me, useRef no foco
- [x] **V4 — 14.4** `cover.tsx` + `cover.html` — preview, upload, exibição via blob
- [x] **V5 — 14.5** `my-books.tsx` + `my-books.html` — CRUD inline
- [x] **V6 — 14.6** `authors.tsx` + `authors.html` — CRUD, X-Cache badge
- [x] **V7 — 14.7** `book-authors.tsx` + `book-authors.html` — checkboxes N×N, Promise.all
- [x] **V8 — 14.8** `search.tsx` + `search.html` — debounce 300ms, Elasticsearch
- [x] **V9 — 14.9** `chat.tsx` + `chat.html` — Socket.IO tipado, join/message/typing

---

## Bloco 15 — Vite

- [x] **15.1** `vite.config.js` com root resources, 9 entradas HTML
- [x] **15.2** `public/` no `.gitignore`
- [x] **15.3** Container `nodevitecompiler` escreve no `public-volume`; Nginx lê o volume

---

## Bloco 16 — Entrega

- [x] **16.1** `README.md` escrito na raiz (3 integrantes)
- [ ] **16.2** Testar o README numa pasta limpa seguindo só ele, linha por linha
- [ ] **16.3** Confirmar que o repositório está público e acessível sem login
- [ ] **16.4** Fazer `git push origin main`
- [ ] **16.5** Integrante 1 abre o PR em `luan-tavares/unifaat-2026-frontend`
  - Branch: `3225014-prova-2`
  - Diretório: `3225014-prova-2/entrega.md`
  - Título: `PROVA-2 · 3225014 · Felipe Gomes Mariano`
  - `entrega.md`:
    ```
    Repositório: https://github.com/felipem004/prova-2-frontend

    Integrante 1
    Nome: Felipe Gomes Mariano
    RA: 3225014

    Integrante 2
    Nome: Maximus Ponciano
    RA: 6325066

    Integrante 3
    Nome: Matheus Mantovani
    RA: 1120245
    ```
- [ ] **16.6** Confirmar que o PR foi aberto **antes de 15/12/2026 às 23:59:59**
