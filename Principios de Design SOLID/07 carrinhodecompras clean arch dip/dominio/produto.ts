import { ItemCarrinho } from "./interface/item-carrinho"

export class Produto implements ItemCarrinho {

    constructor( public readonly nome: string, public readonly preco: number){}
    
}
