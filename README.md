# Prova 2 · Frontend · UNIFAAT 2026.2

## Grupo

| Integrante | Nome | RA | GitHub | O que fez |
|---|---|---|---|---|
| 1 | Felipe Gomes Mariano | 3225014 | https://github.com/felipem004 | Arquitetura geral, Docker, entrypoints, websocket, MCP, frontend completo (9 views React+TS) |
| 2 | Matheus Mantovani | 1120245 | https://github.com/Manntto | Revisão técnica contra o briefing e correções: cookie de autenticação, logout, bloqueio de `/api/metrics`, Vite sem rede, chat por sala, métricas do websocket e do Prometheus, erro de tipo no `useAxios`, remoção de `else`/`let` |

## Tema

Biblioteca digital. Usuários têm livros na estante (1×N). Livros têm autores (N×N via `book_authors`). O chat é por sala de livro — só entra quem tem aquele livro na estante. Imagem: capa do livro (`cover` em `books`).

---

## Como rodar (do zero)

```sh
git clone https://github.com/felipem004/prova-2-frontend.git
cd prova-2-frontend
cp .env.example .env
docker compose up -d --build
docker compose run --rm nodecommand-container node _command.js migrate
docker compose run --rm nodecommand-container node _command.js seed
docker compose run --rm nodecommand-container node _command.js reindex
```

Variáveis do `.env` que **precisam ser preenchidas**: nenhuma — os valores do `.env.example` já funcionam localmente.

> O Vite compila dentro do Docker e escreve no `public-volume`. Aguarde ~20 s após o `up` para o build terminar antes de abrir o navegador.

---

## Endereços

| O que | URL |
|---|---|
| Aplicação (Nginx) | http://localhost:8080 |
| Grafana | http://localhost:3002 (usuário `admin`, senha `admin`) |
| Painel do RabbitMQ | http://localhost:15672 (usuário `guest`, senha `guest`) |
| Servidor MCP | http://localhost:3003/mcp |

## Usuário de teste

E-mail: `teste@biblioteca.com` · Senha: `123456`

---

## Como provar cada servidor

| Item | Comando ou clique | Resultado esperado |
|---|---|---|
| **Redes — fronteira** | `docker network inspect prova-2-frontend_edge-network` | nginx, nodeweb, nodewebsocket, nodemcp, grafana |
| **Redes — dados** | `docker network inspect prova-2-frontend_data-network` | nodeweb, nodewebsocket, nodemcp, workers, nodecommand, postgres, rabbitmq, elasticsearch, redis, prometheus, grafana |
| **Banco escondido** | `nc -zv localhost 5432` | `Connection refused` |
| **Elasticsearch escondido** | `nc -zv localhost 9200` | `Connection refused` |
| **Redis escondido** | `nc -zv localhost 6379` | `Connection refused` |
| **Volume de estáticos** | `docker compose down -v && docker compose up -d --build` | Site abre em http://localhost:8080 sem nenhum passo manual |
| **Worker sync-elastic** | `docker compose logs nodeworkersyncelastic-container` | `SyncBookElasticJob` aparece nos logs após o `reindex` |
| **Worker save-message** | `docker compose logs nodeworkersavemessage-container` | `SaveMessageJob` aparece nos logs após enviar mensagem no chat |
| **Websocket** | Abrir http://localhost:8080/chat.html em duas abas logadas no mesmo livro | Mensagens e "está digitando…" aparecem nas duas abas em tempo real |
| **Elasticsearch** | Abrir http://localhost:8080/search.html e buscar "Dom" | Resultados do índice Elasticsearch aparecem com tolerância a erro |
| **Cache Redis** | `curl -si http://localhost:8080/api/me/books` duas vezes | Primeira: `X-Cache: MISS`; segunda (dentro de 60 s): `X-Cache: HIT` |
| **MCP — tools/list** | `curl -s -X POST http://localhost:3003/mcp -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'` | JSON com `buscar_livros`, `listar_autores`, `ultimas_mensagens_da_sala` |
| **MCP — tools/call** | `curl -s -X POST http://localhost:3003/mcp -H "Content-Type: application/json" -d '{"jsonrpc":"2.0","id":2,"method":"tools/call","params":{"name":"listar_autores","arguments":{"limite":3}}}'` | JSON com 3 autores do banco |
| **Observabilidade** | Abrir http://localhost:3002, painel "Biblioteca Observabilidade" | Gráficos de requisições/s, taxa de erro e hit rate do cache |
| **Métricas bloqueadas** | `curl -si http://localhost:8080/api/metrics` e `curl -si http://localhost:8080/metrics` | `404 Not Found` nas duas (Nginx bloqueia) |

---

## Diagramas

- Modelo de dados: [docs/modelo.md](docs/modelo.md)
- Arquitetura: [docs/arquitetura.md](docs/arquitetura.md)

---

## Justificativa de portas publicadas além do padrão

| Porta | Container | Motivo |
|---|---|---|
| 8080 | Nginx | Ponto de entrada da aplicação |
| 3003 | nodemcp | O harness (Claude, Cursor, Kiro) precisa alcançar o servidor MCP de fora do Docker |
| 3002 | Grafana | Painel de observabilidade acessado pelo navegador |
| 15672 | RabbitMQ | Painel de gerenciamento para inspecionar filas e exchanges durante a correção |

Postgres (5432), Elasticsearch (9200) e Redis (6379) **não têm `ports:`** — só a `data-network` os alcança.

---

## O que não ficou pronto

Nada. Todos os itens obrigatórios do briefing foram implementados.
