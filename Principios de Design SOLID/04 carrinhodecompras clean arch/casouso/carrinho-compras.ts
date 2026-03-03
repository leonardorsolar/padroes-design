import  { ItemCarrinho } from '../entidades/interface/item-carrinho'

type StatusPedido = 'aberto' | 'fechado'

export class CarrinhoCompras {
    public readonly itens : ItemCarrinho[] = []
    private _statusPedido: StatusPedido = 'aberto'
    

    adicicionarItem (produto: ItemCarrinho): void {
        console.log(produto)
        this.itens.push(produto)
    }

    removerItem(index: number): void {
        this.itens.splice(index,1)
    }

    get statusPedido(): StatusPedido {
        return this._statusPedido
    }

    total(): number {
        return this.itens.reduce((soma, valor) => soma + valor.preco, 0)
        
    }

    fecharCarrinho(): void {
        console.log(this.itens.length)
        if(this.carrinhoVazio()){
            console.log('o carrinho está vazio')
            return 
        }
        
        this._statusPedido = 'fechado'
        this.messagem(`Seu pedido total de ${this.total()} foi recebido`)
        this.salvarPedido()
        this.clear()
    }

    carrinhoVazio(): boolean {
        return this.itens.length === 0
    }

    salvarPedido(): void {
        console.log('Pedido salvo com sucesso')
    }

    messagem(msg: string): void {
        console.log('Mensagem enviada:', msg)
    }

    clear(): void {
        console.log('Carrinho de compras limpo')
        this.itens.length = 0
    }

}