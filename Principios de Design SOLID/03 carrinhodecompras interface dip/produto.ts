import { ItemCarrinho } from "./item-carrinho"

export class Produto implements ItemCarrinho {
    public readonly nome: string
    public readonly preco: number

    constructor( nome: string, preco: number){
        this.nome = nome
        this.preco = preco
    }
}
