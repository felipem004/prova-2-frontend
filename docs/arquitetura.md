# Arquitetura — Biblioteca

```mermaid
flowchart TD
    subgraph edge["edge-network (fronteira)"]
        nginx["Nginx :8080\n(estáticos do public-volume)"]
        nodeweb["nodeweb\n(_web.js + Controllers)"]
        nodews["nodewebsocket\n(_websocket.js + Events)"]
        nodemcp["nodemcp :3003\n(_mcp.js + Tools)"]
        grafana["Grafana :3002"]
    end

    subgraph data["data-network (dados)"]
        nodeweb
        nodews
        nodemcp
        grafana
        worker1["nodeworker-syncelastic\n(fila sync-elastic)"]
        worker2["nodeworker-savemessage\n(fila save-message)"]
        cmd["nodecommand (efêmero)"]
        pg["Postgres"]
        rabbit["RabbitMQ (painel :15672)"]
        elastic["Elasticsearch"]
        redis["Redis"]
        prometheus["Prometheus"]
    end

    subgraph compiler["sem rede"]
        vite["nodevitecompiler\n(vite build --watch)"]
    end

    vite -- "escreve" --> vol["public-volume"]
    nginx -- "lê :ro" --> vol

    browser["Navegador"] --> nginx
    nginx -->|"/api/*"| nodeweb
    nginx -->|"/socket.io/*"| nodews

    nodeweb --> pg
    nodeweb --> elastic
    nodeweb --> redis
    nodeweb -->|"dispatch Job"| rabbit

    nodews -->|"exchange fanout"| rabbit
    nodews -->|"dispatch SaveMessageJob"| rabbit

    rabbit --> worker1
    rabbit --> worker2

    worker1 -->|"sync"| elastic
    worker2 -->|"grava"| pg

    prometheus -->|"pull /metrics"| nodeweb
    grafana --> prometheus

    nodemcp --> pg
    nodemcp --> elastic
```

## Fluxo do chat

```
Navegador → Nginx → nodewebsocket
  → handshake: JWT validado em io.use (cookie auth_token)
  → chat:join → ChatJoinEvent → confere livro na estante → notify(exchange)
  → chat:message → ChatMessageEvent → notify(exchange) → dispatch(SaveMessageJob)
                                                         ↓
                                               nodeworker-savemessage
                                                         ↓
                                                 MessageModel.create
  → chat:typing → ChatTypingEvent → notify(exchange) [efêmero]

exchange fanout → fila dinâmica de cada instância websocket → io.emit
```

## Redes: o que pode e o que não pode

| Container | edge-network | data-network | Porta publicada |
|---|---|---|---|
| Nginx | ✅ | ❌ | 8080 |
| Vite compiler | ❌ | ❌ | ❌ |
| nodeweb | ✅ | ✅ (ponte) | ❌ |
| nodewebsocket | ✅ | ✅ (ponte) | ❌ |
| nodemcp | ✅ | ✅ (ponte) | 3003 |
| nodeworker-* | ❌ | ✅ | ❌ |
| nodecommand | ❌ | ✅ | ❌ |
| Postgres | ❌ | ✅ | ❌ |
| RabbitMQ | ❌ | ✅ | 15672 (painel) |
| Elasticsearch | ❌ | ✅ | ❌ |
| Redis | ❌ | ✅ | ❌ |
| Prometheus | ❌ | ✅ | ❌ |
| Grafana | ✅ | ✅ (ponte) | 3002 |
