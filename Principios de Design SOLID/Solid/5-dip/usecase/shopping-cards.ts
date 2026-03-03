import { Discount } from '../classes/discount';
import { CardItem } from '../classes/interface/card-item';
import { ShoppingCartProtocol } from '../classes/interface/shopping-cart-protocol';
// principio da responsabilidade unica: 
//cada uma de minhas classes tem so uma responsabilidade

export class ShoppingCarts implements ShoppingCartProtocol{
    private readonly _items: CardItem[] = []
    //private _orderStatus: 'open' | 'close' = 'open'
    
    constructor(private readonly discount: Discount){}

    addItem (item: CardItem): void {
        this._items.push(item)
    }

    removeItem (index: number): void {
        this._items.splice(index,1)
    }

    get items():Readonly<CardItem[]> {
        return this._items
    }

    total(): number {
        return +this._items.reduce((soma, valor) => soma + valor.price, 0).toFixed(2)
    }

    // totalWithDicount(): number {
    //     return this.total() - this.total() * 0.1
    // }

    totalWithDicount(): number {
        return this.discount.calculate(this.total())
    }

    
    // suspeito é a validação
    isEmpty(): boolean {
        return this._items.length === 0
    }

    clear(): void {
        console.log('Carrinho de compras limpo')
        this._items.length = 0
    }

}



