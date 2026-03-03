//import { Carrinho } from "../casouso/carrinho-compras"
import { Mensagem } from "../infraestrutura/servico/messagem"
import { Persistencia } from "../infraestrutura/servico/persistencia"
import { ProtocoloPedido } from "./interface/protocolo-pedido"

export class Pedido {
    private _statusPedido: StatusPedido = 'aberto'

    //  preciso inserir a classe carrinho para tudo funcionar
    // estou injetando depencia nesta classe para ela delegar serviços
    constructor(
        private readonly carrinho: ProtocoloPedido,
        private readonly mensagem: Mensagem,
        private readonly persistencia: Persistencia
        ) {}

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
        this.mensagem.enviarMessagem(`Seu pedido total de ${this.carrinho.total()} foi recebido`)
        this.persistencia.salvarPedido()
        this.carrinho.clear()
    }

    carrinhoVazio(): boolean {
        return this.carrinho.itens.length === 0
    }

}