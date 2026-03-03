type CartItem = { name: string, price: number}
type OrderStatus = 'open' | 'close'

export class ShoppingCartsLegacy {
    private readonly _items: CartItem[] = []
    //private _orderStatus: 'open' | 'close' = 'open'
    private _orderStatus: OrderStatus = 'open'

    addItem (item: CartItem): void {
        this._items.push(item)
    }

    removeItem (index: number): void {
        this._items.splice(index,1)
    }

    get items():Readonly<CartItem[]> {
        return this._items
    }

    get orderStatus(): OrderStatus {
        return this._orderStatus
    }

    total(): number {
        return this._items.reduce((soma, valor) => soma + valor.price, 0)
        
    }

    checkout(): void {
        console.log(this._items.length)
        if(this.isEmpty()){
        console.log('Seu carrinho está vazio')
        return
        }

        this._orderStatus = 'close'
        //this.sendMessage('Seu pedido foi recebido')
        this.sendMessage(`Seu pedido total de ${this.total()} foi recebido`)
        this.saveOrder()
        this.clear()
    }

    isEmpty(): boolean {
        return this._items.length === 0
    }

    sendMessage(msg: string): void {
        console.log('Mensagem enviada:', msg)
    }

    saveOrder(): void {
        console.log('Pedido salvo com sucesso')
    }

    clear(): void {
        console.log('Carrinho de compras limpo')
        this._items.length = 0
    }

}

const p = new ShoppingCartsLegacy()
console.log(p)
p.clear()
p.checkout()
console.log('-------------')
p.addItem({ name:'caderno', price: 55})
p.addItem({ name:'lapis', price: 1})
//console.log(p)
console.log(p.items)
//console.log(p.items[0])
console.log(p.total())
console.log(p.orderStatus)
p.checkout()
console.log(p.orderStatus)
console.log('-------------')

console.log(p.items)
console.log(p.total())

