// 1. SRP - Single Responsibility Principle (Princípio da responsabilidade única)
//cada uma de minhas classes tem uma só responsabilidade
// o que é responsabilidade: 
// ex.: mensageria, persistncia (salvar em algum lugar), 
// ex.: regra de negócio, validação, 
// essa classe está fazendo uma coisa? 
// as pessoas podem me pedir alterações na classe gerando responsabilidades
// responsabiliddaes: 
// quais poderiam virar uma classe?

type CardsItem = { name: string, price: number}
type OrderStatus = 'open' | 'close'

export class ShoppingCarts {

    private readonly _items: CardsItem[] = []
    private  _orderStatus: OrderStatus = 'open'

    // o carrinho de compras tem que ter itens
    get items():Readonly<CardsItem[]> {
        return this._items
    }

    // o carrinho de compras tem que ter status do pedido?
    get orderStatus(): OrderStatus {
        return this._orderStatus
    }

    // o carrinho de compras tem que ter um metodo para adiconar itens
    addItem(item: CardsItem): void {
        this._items.push(item)
    }

    // o carrinho de compras tem que rewmover itens
    removeItem(index: number): void {
        this._items.splice(index, 1)
    }

    // o carrinho de compras tem que ter um total?
    total(): number {
        return this._items.reduce((soma, valor) => soma + valor.price, 0)
    }

    // o carrinho de compras tem que ter checkout (finalizar o pedido)
    checkout(): void {
        if(this.isEmpty()){
            console.log('o carrinho está vazio')
            return
        }

        this._orderStatus = 'close'
        this.SendMessage(`Seu pedido é no valor de: ${this.total()} reais`)
        this.saveOrder()
        this.clear()


    }

// o carrinho de compras tem que ter uma validação do carrinho?
    isEmpty(): boolean {
        return this._items.length === 0
    }

    // o carrinho de compras tem que enviar mensagem
    SendMessage(msg: string): void {
        console.log('Seu pedido:', msg)
    }

    // o carrinho de compras tem que salvar a ordem
    saveOrder(): void {
        console.log('Pedido salvo com sucesso')
    }

    // o carrinho de compras tem que limpar o carrinho?
    clear(): void {
        this._items.length = 0
    }


}

const shoppingCards = new ShoppingCarts()
shoppingCards.addItem({name: 'camisa', price: 55})
shoppingCards.addItem({name: 'livro', price: 22})
console.log(shoppingCards.orderStatus)
console.log(shoppingCards.items)
shoppingCards.checkout()
console.log(shoppingCards.orderStatus)
console.log(shoppingCards.items)

// Entities
// interface = contratos 
// o produto (product) já pode fazer inversao de dependência

// Entities: parte do programa que gera dinheiro
//order : depender de classes concretas
// depende da classe carrinho (acoplado) e precisaria depender de uma abstração carrinho de compra
// estou injetando depencia nesta classe para ela delegar serviços
    // injetar dependencia = injetar um carrinho de compras ( atraves do construct)
    // a order não tem responsabilidade de enviar msg, precisa enviar uma mensagem - delegar para outra classe Messaging -- vou injetar uma dependencia na order-
    // a order vai enviar uma mensagem mas não responsavel por enviar a mensagem 
    // a outra classe que vai enviar, a order delegou
    // interessante tudo ser abstração para não depender 

// main
// codigo sujo: importar as dependencias, instancia, injeta ass dependencias, inicia o programa

//use case: 

//services: infra estrutura, persistencia, messagem, serviços externos


// SRP - Single Responsibility Principle (Princípio da responsabilidade única)
// código limpo: uma classe é coesa quando utiliza seus atributos dentro do seus métodos

