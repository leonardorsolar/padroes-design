import { ItemCarrinho } from "./item-carrinho"

export interface ProtocoloPedido {
    readonly itens : ItemCarrinho[]

    adicicionarItem (produto: ItemCarrinho): void 
    removerItem(index: number): void
    total(): number
    clear(): void 

}