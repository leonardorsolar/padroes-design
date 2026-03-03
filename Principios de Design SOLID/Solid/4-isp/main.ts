import { IndividualCustomer } from './classes/customer';
//Princípio da segregação da interface
// os clientes não devem ser forçados a depender de interfaces, types ou membros abstradas que não utilizam

import { Product } from './classes/product';
import { Persistency } from './infraestrutct/services/persistency';
import { Messaging } from './infraestrutct/services/messaging';
import { Order } from './classes/order';
import { ShoppingCarts } from "./usecase/shopping-cards"
import { FifthyWithDiscount } from './classes/discount';

const fifthyWithDiscount = new FifthyWithDiscount()
const shoppingCarts = new ShoppingCarts(fifthyWithDiscount)
// precisamos injetar as dependências
const messagin = new Messaging()
const persistency = new Persistency()
const individualCustomer = new IndividualCustomer('leo', 'solar', '1111')

const order = new Order(shoppingCarts, messagin, persistency, IndividualCustomer)
console.log('-------------')
shoppingCarts.addItem(new Product('caderno', 55.50))
shoppingCarts.addItem(new Product('lapis', 1.50))
// p.addItem({ name:'caderno', price: 55})
// p.addItem({ name:'lapis', price: 1})
console.log(shoppingCarts.items)
console.log(shoppingCarts.total())
console.log(shoppingCarts.totalWithDicount())
console.log(order.orderStatus)
order.checkout()
console.log('-------------')
console.log(order.orderStatus)
