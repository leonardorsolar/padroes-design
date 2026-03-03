import { Product } from '../entities/product';
// principio da responsabilidade unica: 
//cada uma de minhas classes tem so uma responsabilidade

export class ShoppingCarts {
    private readonly _items: Product[] = []
    //private _orderStatus: 'open' | 'close' = 'open'
    

    addItem (item: Product): void {
        this._items.push(item)
    }

    removeItem (index: number): void {
        this._items.splice(index,1)
    }

    get items():Readonly<Product[]> {
        return this._items
    }


    total(): number {
        return this._items.reduce((soma, valor) => soma + valor.price, 0)
        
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



