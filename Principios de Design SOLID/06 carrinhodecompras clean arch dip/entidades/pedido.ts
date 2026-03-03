//import { Carrinho } from "../casouso/carrinho-compras"
import { ProtocoloPedido } from "./interface/protocolo-pedido"

export class Pedido {
    private _statusPedido: StatusPedido = 'aberto'

    //  preciso inserir a classe carrinho para tudo funcionar
    // estou injetando depencia nesta classe para ela delegar serviços
    constructor(private readonly carrinho: ProtocoloPedido) {}

    get statusPedido(): StatusPedido {
        return this._statusPedido
    }

    fecharPedido(): void {
        console.log(this.carrinho.itens.length)
        if(this.carrinhoVazio()){
            console.log('o carrinho está vazio')
            return 
        }
        
        this._statusPedido = 'fechado'
        this.messagem(`Seu pedido total de ${this.carrinho.total()} foi recebido`)
        this.salvarPedido()
        this.carrinho.clear()
    }

    carrinhoVazio(): boolean {
        return this.carrinho.itens.length === 0
    }

    salvarPedido(): void {
        console.log('Pedido salvo com sucesso')
    }

    messagem(msg: string): void {
        console.log('Mensagem enviada:', msg)
    }
}