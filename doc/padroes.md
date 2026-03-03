## 🎯 Objetivo

Criar um sistema simples com:

-   📦 Produto
-   🧾 Pedido (Carrinho de Compras)

Usando os padrões de projeto:

| Padrão     | Finalidade                                                  |
| ---------- | ----------------------------------------------------------- |
| Factory    | Criar objetos com SRP e injeções prontas                    |
| Router     | Separar rotas da lógica                                     |
| Controller | Receber requisições HTTP e delegar a lógica                 |
| DTO        | Estruturar os dados de entrada e saída                      |
| UseCase    | Aplicar a lógica de negócio da aplicação                    |
| Observer   | Notificar ações externas ao UseCase (ex: e-mail, log, fila) |
| Repository | Acesso a dados com persistência desacoplada                 |
| Adapter    | Implementa o Repository para um banco específico            |
| Singleton  | Instanciar uma única vez banco ou serviços compartilhados   |
| Strategy   | Calcular frete com comportamento flexível                   |

---

## 🧱 Organização em pacotes (arquitetura simples)

```
src/
├── controllers/              ← Express Controllers
│   └── PedidoController.ts
├── usecases/
│   └── CriarPedidoUseCase.ts
├── dto/
│   └── CriarPedidoDTO.ts
├── entities/
│   ├── Pedido.ts
│   └── Produto.ts
├── observers/
│   └── NotificadorObserver.ts
├── strategies/
│   └── FreteStrategy.ts
├── repository/
│   └── PedidoRepository.ts
├── adapters/
│   └── MySQLPedidoAdapter.ts
├── singleton/
│   └── DatabaseSingleton.ts
├── factory/
│   └── AppFactory.ts
├── routes/
│   └── pedido.routes.ts
└── index.ts                  ← Inicia o Express
```

---

## 🔄 Fluxo de Execução Explicado (sem Facade, sem Command)

1. O **usuário** faz um `POST /pedido` com `idProduto` e `quantidade`
2. A **Controller**:

    - Recebe os dados
    - Cria um **DTO**
    - Envia para o **UseCase**

3. O **UseCase**:

    - Usa a **Factory** para criar o `Pedido`
    - Usa o **Repository** (implementado por um **Adapter**) para salvar
    - Usa uma **Strategy** para calcular o frete
    - Chama **Observers** para enviar notificações

4. O banco de dados é gerenciado por um **Singleton**
5. O **Adapter** acessa o banco de dados real
6. A resposta volta para o controller em formato de **DTO**

---

## ✍️ Mini Explicação dos Padrões (didático)

| Padrão     | Explicação Simples                                                 |
| ---------- | ------------------------------------------------------------------ |
| Controller | Recebe requisições e chama o UseCase                               |
| DTO        | Dados tipados e validados, sem lógica                              |
| UseCase    | Onde fica a regra de negócio (ex: fechar carrinho, calcular total) |
| Factory    | Cria objetos com dependências prontas                              |
| Observer   | Escuta eventos e age (ex: manda e-mail quando pedido é criado)     |
| Strategy   | Troca o cálculo de frete conforme regra                            |
| Repository | Interface para acesso ao banco                                     |
| Adapter    | Implementação real da persistência (ex: Mongo, SQL)                |
| Singleton  | Garante uma única instância do banco ou serviços                   |

---

## 🧠 Vantagens para Iniciantes

✅ **Responsabilidades separadas**
✅ **Código testável e modular**
✅ **Fácil de evoluir** (mudar banco, lógica ou notificações)
✅ **Conceitos práticos de arquitetura limpa aplicados**

---

## ✅ Pronto para começar?

Posso gerar o sistema em partes com explicações, por exemplo:

1. `PedidoController.ts`
2. `CriarPedidoDTO.ts`
3. `CriarPedidoUseCase.ts`
4. Observers, Factory, Strategy, Repository, etc.
