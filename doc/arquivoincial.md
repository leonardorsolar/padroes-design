Analisando seu código da `CarrinhoComprasUsecase`, vemos que ele **viola o Princípio da Responsabilidade Única (SRP)**, pois:

-   Ele **gerencia itens no carrinho**,
-   **Calcula o total**,
-   **Controla o status do pedido**,
-   **Salva o pedido** (persistência),
-   **Envia mensagens** (notificação),
-   E ainda **limpa o carrinho**.

Essas ações pertencem a **responsabilidades distintas**, o que torna o código difícil de manter, testar e estender.

---

### ✅ Qual padrão aplicar para resolver isso?

Para **desacoplar `salvarPedido()` e `mensagem()`**, e seguir o **SRP**, recomendamos usar:

---

### 🔸 1. **Observer (para notificação)**

Crie uma interface de **observador de eventos do pedido**. Exemplo:

```ts
interface PedidoObserver {
    notificar(pedido: ItensCarrinho[], total: number): void
}
```

E no `CarrinhoComprasUsecase`, você adiciona um array de observadores:

```ts
private observers: PedidoObserver[] = []

adicionarObserver(observer: PedidoObserver): void {
  this.observers.push(observer)
}
```

Na função `fecharCarrinho()`, chame os observers:

```ts
this.observers.forEach((o) => o.notificar(this.itens, this.total()))
```

---

### 🔸 2. **Repository (para persistência)**

Crie uma interface `PedidoRepository` com o método `salvar()`:

```ts
interface PedidoRepository {
    salvar(itens: ItensCarrinho[], total: number): void
}
```

E injete isso no construtor:

```ts
constructor(private readonly repo: PedidoRepository) {}
```

Agora, `salvarPedido()` simplesmente chama o repositório:

```ts
salvarPedido(): void {
  this.repo.salvar(this.itens, this.total())
}
```

---

### 🔸 3. **DTO (para clareza e transferência de dados)**

Crie um `PedidoDTO` para transferir os dados do carrinho:

```ts
type PedidoDTO = {
    itens: ItensCarrinho[]
    total: number
}
```

Isso deixa explícito o que é enviado para `repo` ou `observer`.

---

### 🔸 4. **Aplicando no método `fecharCarrinho()`**

Reescrevendo com SRP respeitado:

```ts
fecharCarrinho(): void {
  if (this.carrinhoVazio()) {
    console.log("O carrinho está vazio")
    return
  }

  this._statusPedido = "fechado"
  const pedido: PedidoDTO = { itens: this.itens, total: this.total() }

  this.repo.salvar(pedido.itens, pedido.total)
  this.observers.forEach(o => o.notificar(pedido.itens, pedido.total))
  this.clear()
}
```

---

### ✅ Resultado

Agora:

-   `CarrinhoComprasUsecase` só **gerencia o carrinho e fluxo do pedido**;
-   `salvarPedido()` foi movido para o **Repository**;
-   `mensagem()` foi transformada em **Observer**.

Você pode facilmente:

-   Testar sem gravar no banco.
-   Usar diferentes tipos de observadores (ex: e-mail, SMS, log, Kafka).
-   Substituir o banco de dados com um `Adapter` que implementa `PedidoRepository`.

Se quiser, posso te mostrar esse refatorado completo com os arquivos organizados. Deseja?
