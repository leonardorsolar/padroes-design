import { OrderStatus } from './oder-status';
import { ShopingCart } from './shopping-cart';

export class Order {
    private _orderStatus: OrderStatus = 'open'

    constructor(private readonly cart: ShopingCart){}

    get orderStatus(): OrderStatus {
        return this._orderStatus
    }

    checkout(): void {
        if(this.cart.isEmpty()){
            console.log( 'não tem nada no carrinho')
        }
        this._orderStatus = 'close'
        this.SendMessage(`O valor do seu carrinho é ${this.cart.total()}`)
        this.saveOrder()
        this.cart.clear()
    }


    // o carrinho de compras tem que enviar mensagem
    SendMessage(msg: string): void {
        console.log('Seu pedido:', msg)
    }

    // o carrinho de compras tem que salvar a ordem
    saveOrder(): void {
        console.log('Pedido salvo com sucesso')
    }
}