// 1. SRP - Single Responsibility Principle (Princípio da responsabilidade única)
//cada uma de minhas classes tem uma só responsabilidade
// código limpo: uma classe é coesa quando utiliza seus atributos dentro do seus métodos

import { Product } from "./product"


export class ShopingCart {
    private readonly _items: Product[] =[]
    
    get items(): Readonly<Product[]>{
        return this._items
    }

    addItem(item: Product): void {
        this._items.push(item)
    }

    removeItem(index: number): void {
        this._items.splice(index, 1)
    }

    total(): number {
        return this._items.reduce((sum, value) => sum + value.price, 0)
    }

    // suspeito é a validação
    isEmpty(): boolean {
        return this._items.length === 0
    }

    // o carrinho de compras tem que limpar o carrinho?
    clear(): void {
        this._items.length = 0
    }

}


