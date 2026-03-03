import { OrderStatus } from "./interface/order-status"
import { CustomerOrder } from './interface/customer-protocol';
import { ShoppingCartProtocol } from './interface/shopping-cart-protocol';
import { MessagingProtocol } from './interface/messaging-protocol';
import { PersistencyProtocol } from "./interface/persistency-protocol";


export class Order {
    private _orderStatus: OrderStatus = 'open'

    // estou injetando depencia nesta classe para ela delegar serviços
    // injetar dependencia = um carrinho de compras
    //  preciso enviar uma mensagem - delegara para classe Messaging -- vou injetar uma dependencia -
    // a order vai enviar uma mensagem mas não responsavel por enviar a mensagem 
    // a outra classe que vai enviar, a order delegou
    constructor(
        private readonly cart: ShoppingCartProtocol,
        private readonly messaging: MessagingProtocol,
        private readonly persistency: PersistencyProtocol,
        private readonly customer: CustomerOrder) {}
        // interessante tudo ser abstração para não depender 

    get orderStatus(): OrderStatus {
        return this._orderStatus
    }

    checkout(): void {
        if(this.cart.isEmpty()){
        console.log('Seu carrinho está vazio')
        return
        }

        this._orderStatus = 'close'
        //this.sendMessage('Seu pedido foi recebido')
        this.messaging.sendMessage(`Seu pedido total de ${this.cart.totalWithDicount()} foi recebido`)
        this.persistency.saveOrder()
        this.cart.clear()

        console.group(
            'o cliente é',
            this.customer.getName(),
            this.customer.getIDN()
        )
    }


}