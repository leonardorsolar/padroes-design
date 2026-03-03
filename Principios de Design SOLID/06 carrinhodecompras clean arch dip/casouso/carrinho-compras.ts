import  { ItemCarrinho } from '../entidades/interface/item-carrinho'
import { ProtocoloPedido } from '../entidades/interface/protocolo-pedido'

export class Carrinho implements ProtocoloPedido {
    public readonly itens : ItemCarrinho[] = []
    
    adicicionarItem (produto: ItemCarrinho): void {
        console.log(produto)
        this.itens.push(produto)
    }

    removerItem(index: number): void {
        this.itens.splice(index,1)
    }

    total(): number {
        return this.itens.reduce((soma, valor) => soma + valor.preco, 0)
        
    }

    clear(): void {
        console.log('Carrinho de compras limpo')
        this.itens.length = 0
    }

}