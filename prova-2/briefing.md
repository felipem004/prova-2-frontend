Briefing para produção audiovisual e de conteúdo
Aula Completa
2026.2



Professor: Luan Tavares Lourenço
Disciplina: Frontend


Aula:
1☐ 2☐ 3☐ 4☐ 5☐ 6☐ 7☐ 8☐ 9☐ 10☐ 11☐ 12☐ 13☐ 14☒ 15☐ 16☐


Título da aula:

Prova 2 - Projeto em Grupo


1 - Entrega, Presença e Prazo (Leia Primeiro)

**Esta seção vem antes de tudo porque é aqui que todo mundo erra.** Leia com calma, o grupo inteiro, antes de escrever uma linha de código. O passo a passo completo, com **template e exemplo preenchido**, está no `README.md` da prova no repositório do professor:

https://github.com/luan-tavares/unifaat-2026-frontend/tree/main/aulas/prova-2

1.1 - Datas: Presença Dia 14, Entrega Dia 15

- **Presença obrigatória em 14/12/2026**, dia de aula oficial: **todo integrante assina a lista de presença, pessoalmente.** **Quem não vier tem a nota ZERADA**, mesmo que o grupo entregue o projeto. A regra é **individual**: o grupo que entregou continua valendo para quem veio; só **quem faltou** zera.
- **Entrega até 15/12/2026 às 23:59:59.999.** Apesar de a presença ser em 14/12, o projeto pode ser entregue até o dia seguinte. Vale o **último commit** do repositório do grupo feito antes desse horário; commit depois do prazo não conta e **Pull Request depois do prazo vale ZERO**.

1.2 - As 3 Regras da Entrega

**A entrega é DIFERENTE dos TFs.** Nos TFs vocês fazem *fork* do repositório do professor e trabalham dentro dele. **Na prova NÃO.**

1. **O projeto vai num repositório NOVO, criado por vocês.** O grupo cria **um repositório novo e vazio** no GitHub (**New repository**). **NÃO é fork** do repositório do professor, **NÃO é fork** do repositório do TF, **NÃO é fork** de nada. Pode **copiar arquivos** do projeto do curso para ele (copiar é permitido, *fork* não). **Um repositório por GRUPO**, não um por pessoa.
2. **A entrega é um Pull Request no repositório do professor, mas o PR NÃO leva o projeto.** O PR é aberto em `luan-tavares/unifaat-2026-frontend`, **como nos TFs**, e leva **só um arquivo**, o `entrega.md`, com o **link do repositório novo do grupo**, o **nome** e o **RA** de cada integrante. **Um PR por GRUPO**, aberto pelo **integrante 1**. **Se houver mais de um PR do grupo (repetição), vale o ÚLTIMO.** **O repositório do grupo tem de ser PÚBLICO.** **O link do `entrega.md` é o do OUTRO repositório (o do grupo), mesmo o PR sendo aberto no repositório de aula do professor.** Link do repositório do professor no `entrega.md` é entrega **inválida**.
3. **O `README.md` do repositório do grupo precisa estar CERTINHO.** O professor clona **só o repositório do grupo** e segue **só o README**, do zero. Se seguir o README e o projeto não subir, a nota cai. **Não existe "no meu computador funciona".**

1.3 - Dois Repositórios, Duas Funções

| | Repositório DO GRUPO | Repositório DO PROFESSOR |
| --- | --- | --- |
| **Quem cria** | o grupo (**novo**, vazio, **não é fork**) | já existe: `luan-tavares/unifaat-2026-frontend` |
| **O que tem dentro** | **o projeto inteiro** + o `README.md` | só o diretório `RA-prova-2/` com o `entrega.md` |
| **Para que serve** | é **o que será corrigido** | é só o **recibo** da entrega (o PR) |
| **Quem mexe** | **todos** os integrantes (com commits) | só o **integrante 1**, uma vez |
| **O PR vai para** | (não tem PR aqui) | aqui, no `main` |

1.4 - Como Entregar, em Resumo

1. **Criar o repositório novo** do grupo (**obrigatoriamente PÚBLICO**: repositório privado, ou que o professor não consegue abrir, **vale ZERO**). Adicionar os outros integrantes como colaboradores. Não commitar `.env`, `node_modules` nem o `public/` gerado.
2. **Escrever o `README.md`** do repositório do grupo no template do link acima (integrantes, como rodar do zero, usuário de teste, portas, como provar cada servidor, diagramas) e **testá-lo numa pasta limpa**.
3. **O integrante 1 abre o PR**: fork do repositório do professor (**só para abrir o PR**), branch `RA-prova-2` (o RA do integrante 1, por exemplo `1234567-prova-2`), diretório de **mesmo nome** com o `entrega.md`, título `PROVA-2 · RA · Nome`. **Sem a branch com esse nome, a entrega vale ZERO.**

O `entrega.md` é só isto (o template completo e o exemplo estão no link):

```text
Repositório: https://github.com/maria-silva/prova-2-frontend-loja

Integrante 1
Nome: Maria da Silva
RA: 1234567

Integrante 2
Nome: João Souza
RA: 7654321
```

1.5 - O Que Zera a Entrega

- **Faltar à aula de 14/12/2026** e não assinar a lista (zera **a pessoa** que faltou).
- Projeto feito num **fork** do repositório do professor (ou do TF) em vez de num repositório **novo**.
- `entrega.md` com o link do **repositório do professor**, e não o do grupo.
- Projeto inteiro colocado **dentro do PR**.
- Branch do PR que **não** se chama `RA-prova-2`.
- Pull Request aberto **depois de 15/12/2026 às 23:59:59.999**.
- Repositório do grupo **privado** (tem de ser **público**).
- README do repositório do grupo **inexistente** ou que **não leva o projeto a subir**.
- **Um PR por pessoa** em vez de um por grupo (se o grupo repetir o PR, **vale o último**).

2 - Introdução

A **Prova 2** (fim do 2º bimestre) **não é uma prova de papel**: é a **entrega de um projeto**, feita em **grupo de 1 a 4 pessoas**. O desafio é o que o mercado faz toda semana: existe um **backend pronto** e falta transformá-lo numa **arquitetura de servidores** com um **frontend** por cima. No semestre passado (Desenvolvimento Web) vocês construíram uma **API REST** com login, JWT, relacionamentos e upload de imagem. Ela funciona, mas é **um servidor só, fazendo tudo**. Agora vocês a transformam no sistema que construímos ao longo do semestre. **O tema é livre: nenhuma entidade é travada.** Cada grupo escolhe o seu domínio (loja, biblioteca, clínica, o próprio DW...), desde que cumpra os mínimos de modelagem da seção 4.

**A nota privilegia servidores e arquitetura (8,0 dos 10,0),** com a API e o modelo de dados incluídos. A tipagem e as views valem os outros 2,0. O que a prova cobra:

1. **Cada entrypoint com a sua unidade de execução bem definida**: `_web.js` com **Controllers**, `_websocket.js` com **Events**, `_worker.js` com **Jobs**, `_command.js` com **Commands** e `_mcp.js` com **Tools**.
2. **Websocket obrigatório, com 3 Events**, e o que a Aula 10 ensinou: o websocket só distribui; o trabalho pesado vai para o worker.
3. **Dados e busca**: Postgres, **Elasticsearch** e **Redis** (cache).
4. **Observabilidade**: Prometheus e Grafana.
5. **Servidor MCP com no mínimo 3 Tools.**
6. **Docker**: tudo sobe com **um comando**; o **Vite compila dentro do Docker** e entrega o `public/` por um **volume de estáticos** que o Nginx serve; **rede de fronteira** e **rede de dados** separadas e os bancos escondidos.
7. **API com no mínimo 3 entidades, uma relação N×N e upload de imagem**, com **JWT em cookie e API Contextual** (obrigatórios).
8. **Views em React + TypeScript**, com **tipagem e generics** nas APIs e nos models, **fontes em ECMAScript** e pré-compiladas pelo **Vite**.

Não existe código novo para copiar: o repositório da aula (`src/`) é a **referência de como se faz**, e o projeto de vocês é o **exercício**. Quem acompanhou as Aulas 01 a 12 já viu cada peça funcionando uma vez; a prova é montar todas num projeto só, **cada peça no seu lugar**.

3 - Regras da Prova

3.1 - Grupos e Entrega

- **Grupo de 1 a 4 integrantes.** Todos os nomes e RAs ficam no `README.md` do repositório do grupo e no `entrega.md` do Pull Request.
- **Todo integrante precisa ter commits** no histórico do repositório do grupo. Quem não aparece no histórico tem a nota individual reduzida, e o grupo é avisado.
- **Presença, prazo, repositório novo e Pull Request**: tudo na seção 1 (leia primeiro).

3.2 - Uso de IA

A disciplina ensinou a usar IA (harness, agente, MCP), então **usar IA para programar é permitido**, sem restrição e sem precisar declarar. **A nota vem do projeto entregue**: o que sobe com `docker compose up`, o que está no repositório e o que roda. **Não há arguição nem pedido de explicação do código.**

3.3 - Padrão de Código do Curso

Valem as mesmas convenções dos exemplos de aula:

- **Sem `else` e sem `else if`**: use *early return*, `continue` ou valor padrão antes do `if`.
- **Só `const`** (nunca `var`, e `let` só se for realmente inevitável).
- Booleanos com nome `isXxx` / `setIsXxx`; handler de clique **explícito** (função com nome, sem lógica escondida no JSX).
- Nada de `any` no TypeScript.

4 - A API e o Modelo de Dados

4.1 - Domínio Livre, Mínimos Fixos

**O grupo escolhe o tema e as entidades.** O que não é negociável é o que a API precisa ter:

| Mínimo | O que exige |
| --- | --- |
| **Login** | `POST /login` confere e-mail e senha e devolve um **JWT** com expiração |
| **Usuário com `bcrypt`** | `POST /users` (cadastro público) grava a senha **com hash `bcrypt`**, nunca em texto; o login compara com `bcrypt.compare` |
| **No mínimo 3 entidades** | o usuário **conta como uma**; cada entidade tem **Model**, **migration** e **CRUD completo** |
| **No mínimo 1 relação N×N** | com **tabela pivô** (e Model da pivô) e endpoint para **associar e desassociar** |
| **No mínimo 1 relação 1×N** | chave estrangeira entre duas entidades |
| **No mínimo 1 endpoint de upload de imagem** | `multipart/form-data`, valida a extensão (`jpg`, `jpeg`, `png`, `gif`, `webp`), grava em disco (volume) e guarda o nome na entidade; e **outro endpoint que devolve a imagem** |
| **Listagem paginada** | em ao menos uma entidade: `?page=` e `?limit=`, resposta com `page`, `limit`, `total`, `next` e `data` |

Todo recurso, **menos o login e o cadastro**, exige o **cookie `auth_token`** com o JWT (seção 5.6). O formato paginado:

```json
{
    "page": 1,
    "limit": 10,
    "total": 42,
    "next": 2,
    "data": [ { "id": 1, "name": "Ana" } ]
}
```

`next` é o número da próxima página, ou `null` quando acabou. **O botão "Próxima" da view depende dele.**

**Exemplos de domínio** (só para inspirar; vale qualquer outro):

| Tema | Entidades | N×N | Upload de imagem |
| --- | --- | --- | --- |
| Faculdade (o DW) | usuário, endereço, curso | usuário ↔ curso | foto do usuário |
| Loja | usuário, produto, pedido | pedido ↔ produto | foto do produto |
| Biblioteca | usuário, livro, autor | livro ↔ autor | capa do livro |
| Clínica | usuário, médico, especialidade | médico ↔ especialidade | foto do médico |

4.2 - Ponto de Partida

O grupo pode partir da **API do semestre passado (DW)**: o projeto dos próprios integrantes (`unifaat-2026-dw-project`) ou o do professor. Ela já traz Node/Express em **ESM**, Sequelize + Postgres, JWT, Jobs com RabbitMQ e o Swagger em `/docs`, com **usuários, endereços (1×N), cursos (N×N com usuário)**, login e upload de foto de usuário. Se escolher outro tema, o grupo adapta esse esqueleto.

4.3 - O Que o Grupo Muda na API

A API do DW **não é contextual** (`PUT /users/:id` pede o id na URL) e **não tem busca, websocket, cache, métricas nem MCP**. O grupo acrescenta, **com as suas entidades no lugar de `<recurso>`**:

| Rota nova | Faz | Quem é o usuário |
| --- | --- | --- |
| `POST /users` (**sem token**) | cadastro público, com `bcrypt` | (ainda não existe) |
| `GET /me`, `PUT /me` | lê e edita o próprio perfil | vem do **token** |
| `GET/POST/PUT/DELETE /me/<recurso>` | CRUD do que **pertence ao usuário** (o dono nunca vem no corpo) | vem do **token** |
| `POST /me/<relação>`, `DELETE /me/<relação>/:id` | associa e desassocia na N×N | vem do **token** |
| `POST` e `GET` do endpoint de imagem | envia e baixa a imagem | vem do **token** (se a imagem for do usuário) |
| `GET /search/<entidade>?q=` | busca no Elasticsearch | exige token |
| `GET /metrics` | métricas para o Prometheus | só a rede interna |

Duas pegadinhas que **não vêm resolvidas**:

1. **A API não devolve a imagem.** O upload grava o arquivo em `storage/` e salva o nome no banco, mas não existe rota que entregue o arquivo. O grupo cria um **Controller** para isso. Como a rota exige o token e `<img src>` não manda cabeçalho, a view baixa a imagem com o Axios (`responseType: "blob"`) e usa `URL.createObjectURL`.
2. **A API não tem prefixo.** As rotas são `/login`, `/users`... O frontend chama a API por **`/api/`**, e o **Nginx do projeto do curso** (pasta `docker/nginx`) remove o prefixo e repassa ao Node. **O Nginx vem do projeto do curso: o grupo o copia e não é avaliado nele.**

5 - Entrypoints e Unidades de Execução

Este é o **coração da prova**. No projeto do curso, **cada entrypoint é um processo, com container próprio, e cada um tem a sua unidade de execução**. O professor vai abrir o repositório e conferir se **cada coisa está no seu lugar**.

5.1 - O Mapa

| Entrypoint | Container | Unidade de execução | Pasta | Quem chama |
| --- | --- | --- | --- | --- |
| `_web.js` | `nodeweb` | **Controller** (+ Middleware) | `app/Http/Controllers` | requisição HTTP |
| `_websocket.js` | `nodewebsocket` | **Event** | `app/Events/<Domínio>` | mensagem nomeada do navegador |
| `_worker.js --queue=x` | `nodeworker...` (um por fila) | **Job** | `app/Jobs` | mensagem na fila do RabbitMQ |
| `_command.js` | `nodecommand` (efêmero) | **Command** | `app/Commands` | o terminal |
| `_mcp.js` | `nodemcp` | **Tool** | `app/Tools` | uma IA, por MCP |

5.2 - O Que Significa "Bem Definida"

Uma unidade de execução bem definida segue **todas** estas regras (a banca confere cada uma):

- **Um arquivo, uma unidade**, criada com a **fábrica** do projeto (`createEvent`, `createJob`, `createTool`), que **valida** `name` e `handle` e devolve `{ name, handle }`.
- **O entrypoint não conhece nenhuma unidade.** Um **loader** (`loadEvents`, `loadJobs`, `loadCommands`, `loadTools`) varre a pasta. **Unidade nova = arquivo novo**, sem editar o entrypoint nem registrar em lista.
- **A unidade não conhece o entrypoint.** O Event só enxerga `socket` e `notify`; o Job só enxerga o `payload`; a Tool só enxerga os argumentos.
- **Regra de negócio em `app/Services`**, **compartilhada**: o mesmo Service atende o Controller, o Job, a Tool e o Command (por exemplo, o `ElasticService` indexa pelo Job e busca pelo Controller e pela Tool). **Regra copiada em dois lugares é erro.**
- **Unidade fina.** Controller e Event não fazem trabalho pesado: o que demora vira **Job**.
- **Nome por papel**: `XxxController`, `XxxEvent`, `XxxJob`, `XxxCommand`, `XxxTool`.
- **Um `command:` por container** no `docker-compose.yml`, com logs separados.

```js
export function createEvent({ name, handle }) {
    if (!name || typeof name !== 'string') {
        throw new Error('Event precisa receber um name válido.')
    }
    if (typeof handle !== 'function') {
        throw new Error('Event precisa receber um handle(payload, context) válido.')
    }
    return { name, handle }
}
```

5.3 - Websocket e os 3 Events (Aula 10)

**O websocket é obrigatório: não é módulo opcional.** O `_websocket.js` segura os túneis (Socket.IO) e **distribui eventos pelo RabbitMQ**: cada servidor websocket cria a sua **fila dinâmica** ligada a um **exchange fanout** e entrega a mensagem aos clientes dele. O chat da prova é o da **sala de um item do domínio**: a **sala é uma instância de uma das entidades do grupo** (um curso, uma turma, uma loja, um médico...), e **só entra quem tem relação N×N com ela**. São **3 Events, um por arquivo** em `app/Events/Chat/`:

| Event | O que faz | Grava no banco? |
| --- | --- | --- |
| `chat:join` | o usuário entra numa sala com a qual tem relação N×N; todos recebem a lista de quem está online | não |
| `chat:message` | publica a mensagem no exchange (todos veem na hora) e **dispara o `SaveMessageJob`** na fila `save-message` | **não, quem grava é o worker** |
| `chat:typing` | avisa a sala que alguém está digitando; é efêmero | não |

As regras do websocket:

- **JWT no handshake, vindo do cookie.** O navegador manda o cookie `auth_token` na abertura da conexão (`socket.handshake.headers.cookie`); a conexão só abre com token válido (`io.use(...)`), e o `userId` do token fica em `socket.data.userId`. **O cliente nunca diz quem ele é** no payload: é a API Contextual dentro do websocket.
- **Só quem tem a relação N×N entra na sala.** O Event `chat:join` confere a relação pelo Service, nunca pelo que o cliente afirma.
- **O websocket não processa pesado**: gravar mensagem, chamar API externa e indexar vão para **Job**, num worker.
- **O Event não entrega nada na tela**: só publica no exchange. Cada servidor entrega à sua conexão a cópia que chegou na fila dele.

```js
import { createEvent } from '../../../utils/event.js'

// efêmero: não grava nada, só avisa a sala; quem digita vem do token, não do payload
export default createEvent({
    name: 'chat:typing',
    handle: async (payload, { socket, notify }) => {
        const roomId = Number(payload?.roomId)
        if (!roomId) {
            return
        }
        await notify('chat:typing', { roomId, userId: socket.data.userId })
    }
})
```

5.4 - Worker, Jobs e Filas (Aulas 07 e 10)

O `_worker.js --queue=<fila>` consome **uma fila** e roda os Jobs dela. **RabbitMQ e worker são obrigatórios: não existe fila "opcional" na prova**, porque o **Elasticsearch depende deles** (o índice só é atualizado por Job). A prova exige:

- **No mínimo 2 Jobs, em 2 filas separadas, cada fila com o seu container worker**: `SaveMessageJob` (fila `save-message`, grava a mensagem do chat no Postgres) e `SyncElasticJob` (fila `sync-elastic`, indexa o usuário no Elasticsearch).
- **O `SyncElasticJob` é o único que escreve no índice do Elasticsearch.** Controller, Event e Command de criação **nunca indexam direto**: só despacham o Job, e **sem o worker no ar o índice não se atualiza** (é assim que a banca confere).
- **A API e o websocket só despacham**: o `POST` de criação da entidade indexada responde na hora e entrega o `SyncElasticJob`; o `chat:message` entrega o `SaveMessageJob`.
- **O payload do Job carrega só dados**, e o `handle` chama um **Service**.
- A prova é o `docker compose logs` de cada worker mostrando o Job rodando.

5.5 - Commands (Aula 07)

O `_command.js` roda tarefas **a pedido do terminal**, num container efêmero (`docker compose run --rm`). **No mínimo 3 Commands**, cada um por arquivo em `app/Commands/`:

- `migrate`: cria as tabelas de todas as entidades, **inclusive a pivô da N×N** e a de mensagens do chat.
- `seed`: popula dados de teste de **todas as entidades**, inclusive a N×N, com um usuário de login conhecido (senha com `bcrypt`).
- `reindex`: lê a entidade indexada do Postgres e **despacha um `SyncElasticJob` por registro** (reaproveitando o Service); quem indexa é sempre o worker.

5.6 - JWT, Cookie e API Contextual (Aulas 04 e 05)

**Cookie e API Contextual juntos são obrigatórios.** O JWT viaja **sempre em cookie**, e o servidor descobre quem você é **só por esse token**: **o cliente nunca diz quem ele é**.

- **Login**: confere a senha com `bcrypt.compare` e devolve um JWT assinado com o `JWT_SECRET` do `.env`, com **expiração** (`expiresIn`). O token é gravado no **cookie `auth_token`** (`path=/`, `SameSite=Strict`, `max-age` igual ao do JWT), pelo frontend (como na Aula 04) ou pelo servidor com `Set-Cookie`.
- **Cookie é o único lugar do token.** **Proibido** guardar o JWT em `localStorage`, `sessionStorage` ou numa variável global.
- **O navegador manda o cookie sozinho**: o cliente Axios usa `withCredentials: true`, sem montar cabeçalho `Authorization` à mão.
- **`ParseCookiesMiddleware`** lê o cabeçalho `Cookie`, e **um único `AuthMiddleware`** protege tudo, **menos `POST /login` e `POST /users`** (cadastro). Ele lê `request.cookies.auth_token`, valida, **distingue token ausente, inválido e expirado** (sempre `401`) e coloca o id do token em `request.userId`.
- **API Contextual**: nas rotas `/me`, o id do usuário **só** vem do token do cookie. **Nenhum `:id` de usuário na URL e nenhum id de dono no corpo.** Um usuário nunca lê nem altera dados de outro, porque a rota para isso **não existe**.
- **Sair**: o logout **apaga o cookie** (`max-age=0`), e todo `401` faz o mesmo e volta ao login.
- **Nada sensível sai**: as respostas de `/me` e das listagens **não incluem `password`**, e campo sensível nunca entra no Elasticsearch.
- **Controller fino**: valida, chama o **Service**, responde.

```js
export default function AuthMiddleware(request, response, next) {
    const token = request.cookies?.auth_token
    if (!token) {
        return response.status(401).json({ error: "Token ausente" })
    }
    try {
        const { id } = jwt.verify(token, process.env.JWT_SECRET)
        request.userId = id
        return next()
    } catch (error) {
        const message = (error.name === "TokenExpiredError") ? "Token expirado" : "Token inválido"
        return response.status(401).json({ error: message })
    }
}
```

```js
// antes: PUT /users/:id  (o cliente diz quem ele é)
// agora: PUT /me         (o cookie diz quem ele é)
export default async function UpdateMeController(request, response) {
    const user = await UserService.update(request.userId, request.body)
    return response.json(user)
}
```

5.7 - Servidor MCP com no Mínimo 3 Tools (Aula 12)

- **Entrypoint próprio** (`_mcp.js`) e **container próprio** (`nodemcp`), com a porta publicada, como no projeto do curso.
- **No mínimo 3 Tools**, uma por arquivo em `app/Tools/`, no padrão `createTool` (nome em `snake_case`, argumentos com `.describe()`). Exemplos (troque pelas suas entidades): `buscar_<entidade>` (reaproveita o Service da busca), `listar_<entidade>` e `ultimas_mensagens_da_sala`.
- A **`description` de cada Tool é o prompt dela**: diz **quando usar** e **quando não usar**, e a distingue das outras.
- **As Tools reaproveitam os Services** (a regra de negócio não é copiada) e **nunca devolvem `password`**.
- **Prova no README**: o `tools/list` mostrando as Tools, um `tools/call` funcionando (com `curl` ou num harness) e **uma pergunta feita à IA** que escolheu a Tool certa.

6 - Dados, Busca e Observabilidade

6.1 - Elasticsearch (Aula 07)

- **Container do Elasticsearch** na `data-network`, **sem `ports:`**, com volume nomeado.
- **Um índice** de uma entidade à escolha do grupo (por exemplo `users`, com `name` e `email`), com o `id` do Postgres como identificador do documento. **Campo sensível (como `password`) nunca entra no índice.**
- **Sincronização só por Job (RabbitMQ + worker)**: criar, editar e excluir a entidade indexada **despacha o `SyncElasticJob`** na fila `sync-elastic`, e o worker dessa fila faz o `index`/`delete` no Elasticsearch. **Escrever no índice direto no Controller não vale.** O comando `reindex` também despacha Jobs em vez de indexar sozinho.
- **`GET /search/<entidade>?q=`**, protegido pelo JWT, com `multi_match` nos campos de texto e tolerância a erro de digitação (`fuzziness`). Devolve o formato paginado.
- **`reindex`** (Command) popula o índice com o que já está no Postgres, **despachando Jobs**.

6.2 - Redis como Cache (Aula 11)

- **Cache-aside** nas listagens de **ao menos duas entidades** (`GET /<entidade>`): lê do Redis; se não achar (`MISS`), lê do Postgres e grava com **TTL**.
- **Invalidação**: todo `POST`, `PUT` e `DELETE` apaga as chaves da listagem afetada.
- **Cabeçalho `X-Cache: HIT` ou `MISS`** na resposta.
- Redis **só na `data-network`**, sem `ports:`.

6.3 - Observabilidade: Prometheus e Grafana (Aula 11)

- **`prom-client`** na API, com um **Middleware** que mede cada requisição (método, rota e status) e um **Controller** `GET /metrics`.
- **Métricas próprias**: `cache_hits_total` e `cache_misses_total` (do Redis), e `jobs_dispatched_total` (por Job). Escolher mais uma é bônus de criatividade, não de nota.
- **Prometheus** coletando (pull) pela rede interna. O `/metrics` **não pode ser alcançado pelo navegador**: só o Prometheus, pela `data-network`.
- **Grafana** com um **painel provisionado por arquivo** (versionado no repositório) com no mínimo: requisições por segundo por rota, taxa de erro (`4xx` e `5xx`) e taxa de acerto do cache.

7 - Docker e Infraestrutura

`docker compose up -d --build` precisa subir o projeto inteiro. Depois de copiar `.env.example` para `.env`, **não pode haver passo manual escondido**: migrations, seed e reindexação entram no README, com o comando exato (os Commands da seção 5.5).

- **Volume de estáticos (obrigatório).** Um **volume nomeado** (`public-volume`) guarda o `public/`: o **container do Vite escreve** o resultado do `vite build` nele e o **Nginx monta o mesmo volume** (só leitura) em `/var/www/public` e o serve. **Toda a pré-compilação acontece dentro do Docker**: nada de `npm run build` na máquina do aluno, nada de `public/` copiado à mão ou versionado. A prova: apagar o volume (`docker compose down -v`), subir de novo e a aplicação aparecer sozinha.
- **Duas redes, cada uma com um papel** (seção 7.1).
- **Containers mínimos**: Nginx (do curso), `nodeweb`, `nodewebsocket`, **dois** workers (uma fila cada), `nodemcp`, `nodecommand`, Postgres, RabbitMQ, Elasticsearch, Redis, Prometheus, Grafana e o compilador do Vite.
- **Postgres, Elasticsearch e Redis sem `ports:`**. Provar com `nc` no host: a porta **recusa**.
- **Portas publicadas permitidas**: Nginx, MCP, Grafana e o painel do RabbitMQ. Qualquer outra precisa de justificativa no README.
- **Volumes nomeados** para Postgres, Elasticsearch, RabbitMQ, Prometheus e Grafana.
- **Segredos só no `.env`** (`JWT_SECRET`, senhas). O `.env` fica no `.gitignore`; o repositório traz só o `.env.example`.

```yaml
services:
  nodevitecompiler-container:
    command: npx vite build --watch
    volumes:
      - public-volume:/app/public        # o Vite ESCREVE o build aqui
  nginx-container:
    ports:
      - "8080:80"
    volumes:
      - public-volume:/var/www/public:ro # o Nginx LÊ o mesmo volume e serve
    networks: [edge-network]
  nodeweb-container:
    command: node _web.js
    networks: [edge-network, data-network]   # ponte: recebe da fronteira, fala com os dados
  nodewebsocket-container:
    command: node _websocket.js --exchange=notifications
    networks: [edge-network, data-network]
  nodeworkersavemessage-container:
    command: node _worker.js --queue=save-message
    networks: [data-network]
  nodeworkersyncelastic-container:
    command: node _worker.js --queue=sync-elastic
    networks: [data-network]
  postgres-container:
    image: postgres:18
    # sem "ports": só a data-network alcança o banco
    networks: [data-network]

volumes:
  public-volume:
```

7.1 - Redes: Fronteira e Dados

São **duas redes separadas**, e a separação é **uma das coisas pontuadas** na prova (item 2):

- **`edge-network` é a fronteira**: a rede de tudo que o **navegador (ou uma IA) alcança**. Quem está nela pode ter porta publicada e é a **superfície de ataque** do sistema.
- **`data-network` é a rede de dados**: a rede de tudo que **guarda estado ou carrega trabalho**. **Nada dela é alcançado de fora**, só por quem está dentro.
- **Ponte**: quem precisa falar com as duas fica **nas duas** (o Node que recebe da fronteira e consulta os dados). **Um container de dados nunca entra na fronteira.**

| Container | `edge-network` | `data-network` | Porta publicada |
| --- | --- | --- | --- |
| Nginx (lê o `public-volume`) | sim | não | sim |
| Compilador do Vite (escreve o `public-volume`) | não | não | não |
| `nodeweb`, `nodewebsocket` | sim | sim (ponte) | não (o Nginx repassa) |
| `nodemcp` | sim | sim (ponte) | sim (o harness precisa) |
| `nodeworker` (cada fila), `nodecommand` | não | sim | não |
| Postgres, RabbitMQ, Elasticsearch, Redis | **não** | sim | **não** (RabbitMQ: só o painel, se justificado) |
| Prometheus | não | sim | não |
| Grafana | sim | sim (lê o Prometheus) | sim |

**Como a banca confere** (cole no README o resultado de cada um):

1. `docker network inspect` de cada rede: **a lista de containers bate com a tabela acima**.
2. Do **host**, `nc -zv localhost 5432` (e as portas do Elasticsearch e do Redis): **recusa**.
3. De dentro do Nginx, `nc -zv postgres_host 5432`: **falha** (o Nginx não está na rede de dados).
4. De dentro do `nodeweb`, o mesmo `nc`: **conecta** (ele é a ponte).

8 - O Frontend

8.1 - ECMAScript nos Arquivos-Fonte

**Os arquivos-fonte do frontend (tudo em `resources/`, o que o Vite compila) precisam ser ECMAScript moderno.** **O que o pré-compilador cospe em `public/` não importa e não é avaliado**: a banca lê o que o grupo escreveu, não o que o Vite gerou. O mesmo vale para o código Node (API, websocket, workers, MCP): **módulos ES**. O grupo precisa mostrar, de forma natural no código:

- **Módulos ES**: `import` / `export` (nomeado e *default*) nos fontes de `resources/`, e `"type": "module"` no `package.json` do Node. **Proibido** `require` e `module.exports`.
- **`async` / `await`** com `try` / `catch` nas chamadas à API, e `Promise.all` quando houver chamadas independentes.
- **Desestruturação, `spread` / `rest` e *template literals***.
- **Encadeamento opcional (`?.`) e coalescência nula (`??`)** para os campos que podem ser `null` (como a imagem).
- **`const` e funções de seta**, sem `var`.

```ts
const toggleCourse = (selectedIds: number[], courseId: number): number[] => {
    const isSelected = selectedIds.includes(courseId)
    if (isSelected) {
        return selectedIds.filter((id) => id !== courseId)
    }
    return [...selectedIds, courseId]
}
```

8.2 - Tipagem e Generics em APIs e Models (vale nota)

O frontend é **TypeScript de verdade**: **os dados que entram e saem da API são tipados de ponta a ponta**, e isso é um **item da nota** (item 9).

- `"strict": true` no `tsconfig.json` e `npx tsc --noEmit` **sem nenhum erro**. **Nada de `any`.**
- **Models**: **um tipo para cada entidade** da API (no exemplo do DW: `User`, `Address`, `Course`) em `resources/js/types/`, **com o que a API realmente devolve** (campo que pode ser `null` é `T | null`; relação carregada é um array tipado).
- **Tipos derivados, não copiados**: o corpo de criação e de edição saem do Model com *utility types* (`Omit`, `Pick`, `Partial`), nunca reescritos à mão.
- **Cada função de `resources/js/api/` tem tipo de entrada e de saída** (`Promise<User>`, `Promise<Paginated<Course>>`), sem deixar o Axios inferir `any`.
- **Generics de verdade**: o tipo `Paginated<T>`, o hook `useAxios<T>` (Aula 09) e **pelo menos mais uma peça genérica própria do grupo**, por exemplo `createCrudApi<T, TCreate>(resource)`, `usePaginated<T>` ou um componente `Table<T>`.
- **Os eventos do websocket são tipados**: duas interfaces (`ClientToServerEvents` e `ServerToClientEvents`) descrevem os 3 Events e o payload de cada um, e o `Socket` do Socket.IO as recebe como parâmetros de tipo.
- Props de todo componente tipadas; estado tipado (`useState<User | null>(null)`).

O bloco abaixo é o **exemplo do DW**; o grupo declara os tipos das suas entidades.

```ts
export type Address = { id: number; id_user: number; name: string; district: string; city: string }
export type Course = { id: number; name: string; professor: string }
export type User = {
    id: number
    name: string
    email: string
    picture: string | null
    addresses: Address[]
    courses: Course[]
}
export type UserCreate = Omit<User, "id" | "picture" | "addresses" | "courses"> & { password: string }
export type UserUpdate = Partial<Pick<User, "name" | "email">>
export type Paginated<T> = { page: number; limit: number; total: number; next: number | null; data: T[] }
```

```ts
// uma fábrica genérica: o mesmo código tipado atende qualquer entidade
export const createCrudApi = <T extends { id: number }, TCreate>(resource: string) => ({
    list: async (page: number): Promise<Paginated<T>> => {
        const { data } = await clientApi.get<Paginated<T>>(`/${resource}`, { params: { page } })
        return data
    },
    create: async (body: TCreate): Promise<T> => {
        const { data } = await clientApi.post<T>(`/${resource}`, body)
        return data
    },
    remove: async (id: number): Promise<void> => {
        await clientApi.delete(`/${resource}/${id}`)
    }
})

export const courseApi = createCrudApi<Course, Omit<Course, "id">>("courses")
```

```ts
interface ClientToServerEvents {
    "chat:join": (payload: { roomId: number }) => void
    "chat:message": (payload: { roomId: number; text: string }) => void
    "chat:typing": (payload: { roomId: number }) => void
}
const socket: Socket<ServerToClientEvents, ClientToServerEvents> = io({ withCredentials: true })
```

8.3 - Vite como Pré-Compilador

O navegador **nunca recebe `.ts` nem `.tsx`**: o **Vite pré-compila** tudo (Aulas 03 e 05). O que importa para a nota é **a configuração e os fontes**; o JavaScript gerado em `public/` não é avaliado.

- `vite.config` com `root: 'resources'`, o plugin do React e saída em `public/`, **uma entrada por view** (`login.html`, `users.html`, ...).
- **Tudo dentro do Docker.** O `vite build` roda **num container** e escreve no **`public-volume`**, que o Nginx monta e serve. Não existe build manual no host.
- **Dois modos**, cada um no seu container: `vite build` (gera o `public/` do volume) e o servidor de **HMR** para desenvolvimento.
- `public/` é **gerado**: fica no `.gitignore`, só existe no volume.

8.4 - React

- **Componentes de função** com `useState`, `useEffect` (com limpeza e cancelamento da requisição, como o `useAxios` da aula), `useRef` (foco, input de arquivo, rolagem do chat) e **ao menos um hook próprio**.
- **Formulários controlados** com validação antes de enviar.
- **Três estados visíveis** em toda tela que fala com a API: **carregando**, **erro** (mensagem legível) e **sucesso**.
- **Frontend e cookie**: o token vive **só no cookie `auth_token`** (`path=/`, `SameSite=Strict`), o Axios usa **`withCredentials: true`** (um único cliente, sem cabeçalho manual), e **`401` apaga o cookie e volta ao login**. **O mesmo cookie** abre a conexão do Socket.IO (`withCredentials: true`).
- Cada view é uma **página do Vite** (como `login.tsx`, `users.tsx` e `chat.tsx` no projeto do curso).

8.5 - As Nove Views

São **nove views**, todas obrigatórias, para qualquer tamanho de grupo e **para qualquer domínio**. Os nomes entre parênteses são o exemplo do DW.

| View | O que faz | Chamada | Conceito que aparece |
| --- | --- | --- | --- |
| **V1 - Login e cadastro** | e-mail e senha; grava o cookie `auth_token` e vai para a lista; erro no `401`; link para criar conta | `POST /login`, `POST /users` | `URLSearchParams`, cookie, `try`/`catch` |
| **V2 - Lista paginada** (diretório de usuários) | tabela paginada de uma entidade, "Anterior" / "Próxima", **selo `HIT`/`MISS`** do cache | `GET /<entidade>?page=&limit=` | `useEffect`, `Paginated<T>`, `X-Cache` |
| **V3 - Meu perfil** | formulário controlado com os dados do **próprio** usuário | `GET /me`, `PUT /me` | API Contextual, `useRef` para foco |
| **V4 - Upload de imagem** (minha foto) | escolhe o arquivo, **preview** antes de enviar, rejeita extensão inválida, envia e mostra a imagem | `POST` e `GET` do endpoint de imagem | `FormData`, `blob`, `URL.createObjectURL` |
| **V5 - Entidade do usuário** (meus endereços) | lista, cria, edita e exclui o que **pertence ao usuário** | `/me/<recurso>` (CRUD) | listas aninhadas, estado levantado |
| **V6 - Outra entidade** (cursos) | CRUD completo de uma terceira entidade | `/<entidade>` (CRUD) | reaproveitar o mesmo hook e componentes |
| **V7 - Relação N×N** (minha matrícula) | caixas de seleção para associar e desassociar; envia o array de ids | `GET /<entidade>`, `POST /me/<relação>` | `Promise.all`, `toggleCourse` (o exemplo da 8.1) |
| **V8 - Busca** | campo com **debounce** (~300 ms depois da última tecla), resultados na tela | `GET /search/<entidade>?q=` | `useEffect` com limpeza, Elasticsearch |
| **V9 - Chat da sala** | escolhe uma sala com a qual tem N×N, entra, vê quem está online, envia mensagens e vê "fulano está digitando…" | websocket: `chat:join`, `chat:message`, `chat:typing` | `useRef` (socket e rolagem), `useEffect` com limpeza (desconecta), os 3 Events |

**Regras que valem para todas as views:**

- **Sem token, sem tela.** Toda view (menos o login) confere o token e manda para o login se ele não existir ou tiver expirado.
- **Um único cliente Axios** (como o `_clientApi.ts` do curso) com `baseURL: "/api"` e `withCredentials: true`.
- **Um menu** (`Header`) comum a todas as páginas, com o botão de sair.
- **Nenhum `fetch` ou Axios solto dentro de componente de tela**: a chamada fica em `resources/js/api/`, uma função por rota.

```ts
const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setError("")
    setIsLoading(true)
    try {
        const body = new URLSearchParams({ email, password })
        const { data } = await clientApi.post<{ token: string }>("/login", body)
        document.cookie = `auth_token=${data.token}; path=/; max-age=86400; SameSite=Strict`
        window.location.href = "/users"
    } catch (err) {
        setError(getErrorMessage(err))
    }
    setIsLoading(false)
}
```

9 - O que Entregar

9.1 - Estrutura do Repositório

Segue o desenho do projeto do curso: **uma pasta por papel**, o Vite com `root: 'resources'` compilando para `public/`.

```text
projeto/
├── docker-compose.yml
├── .env.example
├── docker/                  # Dockerfiles, Nginx (do curso), prometheus, grafana
├── _web.js _websocket.js _worker.js _command.js _mcp.js    # os 5 entrypoints
├── app/
│   ├── Http/Controllers/ Http/Middlewares/    # unidade: Controller
│   ├── Events/Chat/                           # unidade: Event (3)
│   ├── Jobs/                                  # unidade: Job (2 ou mais)
│   ├── Commands/                              # unidade: Command (3 ou mais)
│   ├── Tools/                                 # unidade: Tool (3 ou mais)
│   ├── Services/                              # regra de negócio compartilhada
│   └── Models/
├── utils/                   # createEvent/Job/Tool e loadEvents/Jobs/Commands/Tools
├── resources/               # Vite: entradas .html e js/ (api, components, hooks, pages, types)
├── docs/modelo.md arquitetura.md   # diagramas (item 9.3)
└── README.md
```

9.2 - README.md

O `README.md` na raiz é a **porta de entrada da banca**. Precisa ter:

1. **Integrantes** (nome, RA e usuário do GitHub) e **quem fez o quê** (uma linha por pessoa).
2. **Como subir**: cópia do `.env`, `docker compose up -d --build`, migrations, seed e reindexação, **URL e usuário/senha de teste**.
3. **Prova de cada servidor** (comandos ou prints): logs dos dois workers, as duas abas conversando no chat, o `tools/list` e o `tools/call` do MCP, o painel do Grafana com tráfego, a porta do Postgres recusando.

9.3 - Diagramas

Em `docs/modelo.md` (Mermaid `erDiagram` ou imagem), o **diagrama das entidades**, com as **3 ou mais entidades**, a **1×N** e a **N×N com a tabela pivô** visíveis, e o campo da imagem. Em `docs/arquitetura.md` (Mermaid ou imagem), o **diagrama da arquitetura**, mostrando: **os 5 entrypoints com a unidade de execução de cada um**, **os containers de dados**, **as duas redes (fronteira e dados) com os containers de cada uma**, **portas publicadas** e **o caminho de uma mensagem do chat** (navegador → websocket → exchange → fila dinâmica → clientes, e websocket → fila `save-message` → worker → Postgres). O diagrama precisa **bater com o `docker-compose.yml`**: caixa que não existe no compose é erro.

10 - Como a Nota é Composta

A nota tem **10 itens**. Os oito primeiros são **servidores, arquitetura e API (8,0 pontos)**; os dois últimos são **frontend (2,0 pontos)**.

| # | Item | Pontos | O que a banca confere |
| --- | --- | --- | --- |
| 1 | **Docker Compose, volume de estáticos, `.env` e entrega** | 1,0 | sobe com um comando, sem passo escondido; **`public-volume` escrito pelo container do Vite e lido pelo Nginx**, build todo dentro do Docker (`down -v` e `up` recria o site); volumes nomeados, segredos só no `.env`; commits de todos, README, diagramas coerentes com o compose |
| 2 | **Redes: fronteira e dados** | 1,0 | `edge-network` e `data-network` separadas, containers nas redes certas (tabela da 7.1), Node como ponte, Postgres/RabbitMQ/Elasticsearch/Redis só na rede de dados e sem `ports:`, os 4 testes da 7.1 |
| 3 | **Unidades de execução e entrypoints** | 1,5 | 5 entrypoints, fábricas e loaders, unidade nova = arquivo novo, nome por papel, Services compartilhados, unidade fina |
| 4 | **Websocket, Events, Worker e Jobs** | 1,5 | `chat:join`, `chat:message`, `chat:typing`, JWT do cookie no handshake, só quem tem a N×N entra, exchange e fila dinâmica, nada pesado no Event; 2 ou mais Jobs em 2 filas, um container por fila, logs como prova |
| 5 | **Elasticsearch e Redis** | 1,0 | índice sem campo sensível, sync por Job, `/search/<entidade>`, `reindex`; cache-aside com TTL, invalidação e `X-Cache` |
| 6 | **Servidor MCP (mínimo 3 Tools)** | 0,5 | `_mcp.js` e container próprios, Tools com `description` boa, Services reaproveitados, prova no README |
| 7 | **Observabilidade** | 0,5 | `prom-client`, middleware de métricas, `/metrics` fechado ao navegador, Prometheus, painel do Grafana provisionado |
| 8 | **API, modelo de dados, cookie e API Contextual** | 1,0 | 3 ou mais entidades com Model, migration e CRUD, N×N com pivô, 1×N, `bcrypt`, upload de imagem validado e rota que devolve a imagem, paginação; JWT no cookie `auth_token`, `AuthMiddleware` único, rotas `/me` sem id do cliente |
| 9 | **Tipagem e generics (APIs e models)** | 1,0 | `strict`, `tsc` sem erro, sem `any`, um tipo por entidade, tipos derivados com `Omit`/`Pick`/`Partial`, funções de API com entrada e saída tipadas, `Paginated<T>`, `useAxios<T>`, uma peça genérica própria, eventos do websocket tipados |
| 10 | **Views React e fontes ECMAScript** | 1,0 | as 9 views, 3 estados em cada tela, `withCredentials`, `401` volta ao login, fontes de `resources/` em ESM com os recursos da 8.1 e sem `else`, Vite configurado (`vite build`) |
| | **Total** | **10,0** | |

**A nota é do projeto entregue**, conferida rodando e lendo o repositório. A nota individual parte da nota do grupo e pode cair para quem não tem commits.

**O que zera um item:**

- projeto que **não sobe** com `docker compose up` (o item 1 zera e os itens 2 a 7 ficam limitados ao que o professor conseguir demonstrar);
- **container de dados (Postgres, RabbitMQ, Elasticsearch, Redis) na `edge-network`** ou com porta publicada no host (item 2);
- regra de negócio **dentro** do Controller, do Event ou da Tool, em vez de num Service (item 3);
- **Event que grava no banco ou chama API externa** direto, sem Job (item 4);
- **Controller ou Command que indexa no Elasticsearch direto**, sem passar pela fila e pelo worker (item 4);
- conexão websocket aceita **sem JWT**, ou `chat:*` que confia no `userId` enviado pelo cliente (item 4);
- rota `/me` que aceita **id vindo do cliente** (item 8);
- JWT guardado em **`localStorage` ou `sessionStorage`** em vez de cookie (item 8);
- `any` espalhado ou `tsc --noEmit` com erros (o item 9 fica limitado à metade);
- `require` ou `module.exports` nos fontes (item 10);
- senha gravada **sem `bcrypt`** (item 8);
- segredo (`JWT_SECRET`, senha) **dentro do repositório** (item 1);
- build do Vite feito **fora do Docker**, ou `public/` copiado à mão ou versionado em vez de vir do volume (item 1).

11 - Roteiro de Trabalho Sugerido

Quem começa pela tela bonita e deixa o Docker para o último dia costuma entregar nada. A ordem que dá certo:

1. **Escolher o domínio e desenhar o modelo** (3 entidades, a N×N, a imagem) em `docs/modelo.md`. Depois, **subir a API** no Docker, com Nginx (do curso), Postgres e o `.env`. Testar `POST /login` com `curl`.
2. **Reorganizar em entrypoints**: `_web.js`, `_command.js` (migrate e seed) e as fábricas e loaders de `utils/`. É a base de tudo.
3. **Cookie e API contextual**: `ParseCookiesMiddleware`, `AuthMiddleware` único, `GET /me`, `PUT /me`. Testar com `curl --cookie auth_token=<jwt>`.
4. **Vite compilando dentro do Docker** para o `public-volume` (o Nginx servindo o volume), **tipos dos models**, cliente Axios (`withCredentials`) e **V1 (login)**.
5. **V2 a V7**: com o padrão da V2 e da V3 sólido, as outras saem do mesmo molde. O CRUD das entidades e a N×N já têm de estar na API.
6. **RabbitMQ, worker e Jobs**: `SyncElasticJob` com o **Elasticsearch**, `/search/<entidade>`, `reindex` e a **V8**.
7. **Redis**: cache-aside, invalidação e o selo da V2.
8. **Websocket**: `_websocket.js`, os 3 Events, `SaveMessageJob` e a **V9**.
9. **MCP**: `_mcp.js`, container e as 3 Tools, reaproveitando os Services.
10. **Prometheus e Grafana**, depois **conferir as redes** (os 4 testes da 7.1), **README e diagrama**, escritos com tudo rodando, não de memória.

**Divisão em grupo:** divida **por entrypoint, não por tela**. Uma pessoa cuida de `_web.js` e do JWT; outra de `_websocket.js`, Events e V9; outra de `_worker.js`, Elasticsearch e Redis; outra do Docker, observabilidade e MCP. As views se dividem entre quem terminar primeiro. Combine a **interface entre as partes** (payload do Job, nome e payload dos Events) logo no primeiro dia.

12 - Mapa: do Que a Prova Cobra às Aulas

| Aula | Tema | Onde cai na prova |
| --- | --- | --- |
| 03 | Vite, forms, listeners, Axios | pré-compilação para `public/`, formulários, cliente Axios |
| 04 | Navegador, cookies, JWT, CORS | JWT no cookie `auth_token`, `withCredentials`, proxy `/api/` |
| 05 | TypeScript, generics, API Contextual | tipos das entidades, `Paginated<T>`, rotas `/me` |
| 07 | Views, Elasticsearch, Commands | busca, `reindex`, `migrate`, `seed` |
| 08 | React: estados | `useState`, formulários controlados |
| 09 | React: refs e efeitos | `useEffect` com limpeza, `useRef`, hook próprio, debounce |
| 10 | Mensageria e websockets | Jobs e filas, os 3 Events, exchange e fila dinâmica |
| 11 | Cache e observabilidade, dois networks | Redis, Prometheus, Grafana, rede de fronteira (`edge-network`) e rede de dados (`data-network`) |
| 12 | IA e Servidor MCP | `_mcp.js` com 3 Tools |
