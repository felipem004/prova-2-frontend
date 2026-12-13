# Prova 2 - Projeto em Grupo

**Entrega da Prova 2 · Frontend · UNIFAAT 2026.2 · Prof. Luan Lourenço**

Este arquivo é a regra de entrega da prova. Link deste arquivo (por extenso):
https://github.com/luan-tavares/unifaat-2026-frontend/tree/main/aulas/prova-2

O que o projeto precisa ter está no `briefing.md` (e no `briefing/index.html`)
desta mesma pasta. **Este arquivo só explica COMO ENTREGAR.**

## ⏰ Prazo de entrega

# 15/12/2026 às 23:59:59.999

- ✅ Vale o **último commit do repositório do grupo feito antes** desse horário
- ✅ O **Pull Request** também precisa estar **aberto antes** desse horário
- ❌ Commit depois do prazo **não conta**. Pull Request depois do prazo **vale ZERO**

## 📍 Presença obrigatória em 14/12/2026

# 14/12/2026 · aula oficial · assinar a lista

**Apesar de a entrega ser até 15/12, a presença é OBRIGATÓRIA no dia 14/12**
(dia de aula oficial): **cada integrante assina a lista de presença,
pessoalmente.**

- ✅ **Todos** os integrantes do grupo, **um por um**, assinam a lista
- ❌ **Quem NÃO vier no dia 14/12 tem a nota ZERADA.** Não importa se o grupo entregou o projeto, não importa o motivo
- ✅ A regra é **individual**: o grupo que entregou continua valendo para quem veio; só **quem faltou** zera

---

# 🚨 LEIA ISTO PRIMEIRO

**Esta entrega é DIFERENTE dos TFs.** Nos TFs vocês fazem *fork* do meu
repositório e trabalham dentro dele. **Na prova NÃO.** Leia as 3 regras abaixo
antes de fazer qualquer coisa. É aqui que todo mundo erra.

### 1. O projeto vai num repositório NOVO, criado por vocês

- ✅ O grupo cria **UM repositório NOVO e VAZIO** no GitHub (botão **New repository**)
- ❌ **NÃO é fork** do meu repositório. **NÃO é fork** do repositório do TF. **NÃO é fork** de nada
- ❌ **NÃO** trabalhem dentro da pasta do repositório da aula
- ✅ Pode **copiar arquivos** do projeto do curso para o repositório novo (copiar é permitido, *fork* não)
- ✅ **UM repositório por GRUPO** (não um por pessoa)

### 2. A entrega é um Pull Request no MEU repositório, mas o PR NÃO leva o projeto

- ✅ O PR é aberto no **repositório do professor** (`luan-tavares/unifaat-2026-frontend`), **como nos TFs**
- ✅ O PR leva **só um arquivo**: o `entrega.md`, com o **LINK do repositório novo do grupo**, o **nome** e o **RA** de cada integrante
- ❌ **NÃO coloquem o projeto dentro do PR.** O PR é só o "recibo" da entrega
- ✅ **UM Pull Request por GRUPO**, aberto pelo **integrante 1**
- ✅ **Se o grupo repetir o PR** (abrir outro), **vale o ÚLTIMO**

> **O link que vai no `entrega.md` é o link do OUTRO repositório (o do grupo),
> mesmo o Pull Request sendo aberto no meu repositório de aula.**
> Link do repositório do professor no `entrega.md` = entrega **inválida**.

### 3. O README do repositório do grupo precisa estar CERTINHO

- ✅ Eu vou clonar **só o seu repositório** e seguir **só o seu README**
- ✅ Se eu seguir o README e **não subir**, o projeto **não sobe** e a nota cai (veja o briefing, item 1)
- ❌ Não existe "no meu computador funciona". Vale o que o README manda fazer

---

## Dois repositórios, duas funções

| | Repositório DO GRUPO | Repositório DO PROFESSOR |
| --- | --- | --- |
| **Quem cria** | o grupo (**novo**, vazio, **não é fork**) | já existe: `luan-tavares/unifaat-2026-frontend` |
| **O que tem dentro** | **o projeto inteiro** + o `README.md` | só o diretório `RA-prova-2/` com o `entrega.md` |
| **Para que serve** | é **o que será corrigido** | é só o **recibo** da entrega (o PR) |
| **Quem mexe** | **todos** os integrantes (com commits) | só o **integrante 1**, uma vez |
| **O PR vai para** | (não tem PR aqui) | aqui, no `main` |

## Como entregar, passo a passo

### Parte 1 · O repositório do grupo (todos)

1. **Um** integrante cria o repositório **novo e vazio** no GitHub (sugestão de nome: `prova-2-frontend-TEMA`). **Sem fork.**
2. O repositório **TEM de ser PÚBLICO**. Repositório **privado**, ou que eu não consigo abrir, **vale ZERO**
3. O dono **adiciona os outros integrantes** como colaboradores
4. O projeto vai para esse repositório, com **commits de todos** os integrantes
5. **Não commitar** `.env`, `node_modules` nem o `public/` gerado (só o `.env.example`)
6. O `README.md` na **raiz** do repositório segue o **template** da seção "README do repositório do grupo", abaixo

```sh
# no seu computador, numa pasta QUALQUER (NÃO dentro do repositório da aula)
mkdir prova-2-frontend-loja
cd prova-2-frontend-loja
git init
git branch -M main

# copie os arquivos do projeto para cá, depois:
git add -A
git commit -m "Prova 2"

# o repositório NOVO e VAZIO que vocês criaram no GitHub (não é fork)
git remote add origin git@github.com:SEU-USUARIO/prova-2-frontend-loja.git
git push -u origin main
```

### Parte 2 · O Pull Request (só o integrante 1)

O Pull Request precisa de um fork **do repositório do professor**. Esse fork é
**só para abrir o PR**: nele **só existe o `entrega.md`**, nada do projeto.

A branch **tem que se chamar `RA-prova-2`**: o RA do **integrante 1**,
`-prova-2`. Exemplo para o RA `1234567`: `1234567-prova-2`.

**Sem a branch com esse nome, a entrega vale ZERO.**

1. Fazer o **fork** do repositório do professor e clonar o **seu fork**
   (veja a documentação "Fluxo Git do aluno"). **Em outra pasta**, longe do projeto do grupo
2. Atualizar o `main` e criar a branch da prova:

```sh
git switch main
git pull --ff-only upstream main
git switch -c 1234567-prova-2
```

3. Na **raiz do repositório**, criar um diretório com **exatamente o mesmo nome
   da branch**, só com o `entrega.md`:

```text
1234567-prova-2/
└── entrega.md
```

4. Criar o `entrega.md` com o **link do repositório do grupo** e o **nome e RA
   de cada integrante** (template e exemplo logo abaixo)
5. Commitar e enviar para o **seu fork**:

```sh
git add 1234567-prova-2
git commit -m "Prova 2"
git push -u origin 1234567-prova-2
```

6. Abrir o **Pull Request no repositório do professor**
   (`luan-tavares/unifaat-2026-frontend`). O PR **nasce no repositório do
   professor** (o *base*) e traz a sua branch do **seu fork** (o *head*).

   **Pelo navegador** (troque `SEU-USUARIO` pelo seu usuário do GitHub):

```text
https://github.com/luan-tavares/unifaat-2026-frontend/compare/main...SEU-USUARIO:1234567-prova-2?expand=1
```

   **Ou pelo terminal** (GitHub CLI):

```sh
gh pr create \
  --repo luan-tavares/unifaat-2026-frontend \
  --base main \
  --head SEU-USUARIO:1234567-prova-2 \
  --title "PROVA-2 · 1234567 · Maria da Silva" \
  --body-file 1234567-prova-2/entrega.md
```

   - **Título do PR:** `PROVA-2 · RA do integrante 1 · Nome do integrante 1`
   - **Descrição:** o conteúdo do seu `entrega.md`
   - **Conferir:** a página do PR mostra `luan-tavares:main ← SEU-USUARIO:1234567-prova-2`

O PR nunca será mergeado: o professor o fecha depois de corrigir. **Não há formulário.**

---

## entrega.md · template

Copie, preencha e apague as linhas dos integrantes que **não existem** (grupo
de 1 pessoa usa só o "Integrante 1"; de 2 pessoas, até o "Integrante 2"...).
O link é o do **repositório do grupo**, **por extenso**, e **não** o do repositório do professor.

```text
Repositório: https://github.com/USUARIO/NOME-DO-REPOSITORIO

Integrante 1
Nome: NOME COMPLETO
RA: 0000000

Integrante 2
Nome: NOME COMPLETO
RA: 0000000

Integrante 3
Nome: NOME COMPLETO
RA: 0000000

Integrante 4
Nome: NOME COMPLETO
RA: 0000000
```

## entrega.md · exemplo preenchido (grupo de 3)

```text
Repositório: https://github.com/maria-silva/prova-2-frontend-loja

Integrante 1
Nome: Maria da Silva
RA: 1234567

Integrante 2
Nome: João Souza
RA: 7654321

Integrante 3
Nome: Ana Pereira
RA: 2468013
```

Neste exemplo a Maria (integrante 1) é quem abre o PR: branch `1234567-prova-2`,
diretório `1234567-prova-2/entrega.md` e título `PROVA-2 · 1234567 · Maria da Silva`.
O link **não** é `github.com/luan-tavares/...`: é o repositório **novo** do grupo.

---

## README do repositório do grupo · template

Este é o `README.md` da **raiz do repositório do grupo** (**não** o do PR).
Eu vou segui-lo **do zero**, numa máquina limpa. Copie, preencha e **teste
seguindo o próprio README** antes de entregar.

````md
# Prova 2 · Frontend · UNIFAAT 2026.2

## Grupo

| Integrante | Nome | RA | GitHub | O que fez |
| --- | --- | --- | --- | --- |
| 1 | NOME COMPLETO | 0000000 | https://github.com/USUARIO | uma linha |
| 2 | NOME COMPLETO | 0000000 | https://github.com/USUARIO | uma linha |

## Tema

Uma frase sobre o domínio. Entidades: A, B, C. Relação N×N: A ↔ B. Imagem: campo X da entidade Y.

## Como rodar (do zero)

```sh
git clone https://github.com/USUARIO/NOME-DO-REPOSITORIO.git
cd NOME-DO-REPOSITORIO
cp .env.example .env
docker compose up -d --build
docker compose run --rm nodecommand-container node _command.js migrate
docker compose run --rm nodecommand-container node _command.js seed
docker compose run --rm nodecommand-container node _command.js reindex
```

Variáveis do `.env` que **precisam ser preenchidas**: liste aqui (ou escreva "nenhuma").

## Endereços

| O que | URL |
| --- | --- |
| Aplicação (Nginx) | http://localhost:8080 |
| Grafana | http://localhost:3002 (usuário `admin`, senha `...`) |
| Painel do RabbitMQ | http://localhost:15672 (usuário `...`, senha `...`) |
| Servidor MCP | http://localhost:3003/mcp |

## Usuário de teste

E-mail: `teste@exemplo.com` · Senha: `123456`

## Como provar cada servidor

| Item | Comando ou clique | Resultado esperado |
| --- | --- | --- |
| Redes (fronteira e dados) | `docker network inspect ...` | lista de containers de cada rede |
| Banco escondido | `nc -zv localhost 5432` | recusa |
| Volume de estáticos | `docker compose down -v && docker compose up -d --build` | o site volta sozinho |
| Fila e worker | `docker compose logs nodeworkersyncelastic-container` | o `SyncElasticJob` rodando |
| Websocket | duas abas logadas na mesma sala | mensagem e "digitando…" nas duas |
| Elasticsearch | tela de busca ou `curl` com o cookie | resultados |
| Cache Redis | `curl -i` na listagem duas vezes | `X-Cache: MISS` e depois `HIT` |
| MCP | `curl` do `tools/list` | as 3 Tools ou mais |
| Observabilidade | painel do Grafana | gráficos com tráfego |

## Diagramas

- Modelo de dados: [docs/modelo.md](docs/modelo.md)
- Arquitetura: [docs/arquitetura.md](docs/arquitetura.md)

## O que não ficou pronto

Liste com sinceridade (ou escreva "nada").
````

---

## Como conferir antes de entregar

Faça este teste **numa pasta nova**, como se fosse a máquina do professor:

- O repositório do grupo abre **sem estar logado** no GitHub (repositório **público**)
- Clonar o repositório do grupo **numa pasta vazia** e seguir **só o README**, linha por linha
- `docker compose up -d --build` sobe tudo, sem container em *restarting*
- O site abre em `http://localhost:8080` e o login do **usuário de teste** funciona
- `docker compose down -v` seguido de `docker compose up -d --build` **recria o site** (o volume de estáticos)
- Todos os integrantes aparecem no histórico de commits do repositório do grupo
- Não há `.env` no repositório, só o `.env.example`
- No Pull Request: a branch se chama `RA-prova-2` (RA do integrante 1), o diretório tem o mesmo nome e o `entrega.md` tem o link do **repositório do grupo**
- A página do PR mostra `luan-tavares:main ← SEU-USUARIO:RA-prova-2`
- O PR foi aberto **antes de 15/12/2026 às 23:59:59.999**
- **Todos** os integrantes estão avisados de que **precisam estar em sala no dia 14/12/2026** para assinar a lista

## O que zera a entrega

- ❌ **Faltar à aula de 14/12/2026** e não assinar a lista de presença (zera **a pessoa** que faltou)
- ❌ O projeto foi feito num **fork** do repositório do professor (ou do TF) em vez de num repositório **novo**
- ❌ O `entrega.md` traz o link do repositório do professor, e não o do grupo
- ❌ O projeto inteiro foi colocado **dentro do PR**
- ❌ A branch do PR não se chama `RA-prova-2`
- ❌ O PR foi aberto **fora do prazo** (depois de 15/12/2026 às 23:59:59.999)
- ❌ O repositório do grupo é **privado** (tem de ser **público**)
- ❌ O README do repositório do grupo não existe ou **não leva o projeto a subir**
- ❌ Um PR por pessoa em vez de um por grupo (se o grupo repetir o PR, **vale o último**)

## Regras gerais

- ✅ **Um repositório novo por grupo** (1 a 4 integrantes), **não é fork**
- ✅ **Um Pull Request por grupo**, aberto pelo integrante 1 **no repositório do professor**, só com o `entrega.md`
- ✅ O `entrega.md` tem o **link do repositório do grupo**, o nome e o RA de cada integrante
- ✅ O `README.md` do repositório do grupo está certinho para o professor rodar
- ✅ **Presença de todos em 14/12/2026**, assinando a lista (quem faltar zera)
- ❌ Não commitar `.env`, `node_modules` nem o `public/` gerado
- ❌ Não commitar no `main` do repositório do professor, nem fazer merge do PR
