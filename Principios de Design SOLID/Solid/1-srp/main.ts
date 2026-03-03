import { Product } from './entities/product';
import { Persistency } from './infraestrutct/services/persistency';
import { Messaging } from './infraestrutct/services/messaging';
import { Order } from './entities/order';
import { ShoppingCarts } from "./usecase/shopping-cards"

const shoppingCarts = new ShoppingCarts()
// precisamos injetar as dependências
const messagin = new Messaging()
const persistency = new Persistency()
const order = new Order(shoppingCarts, messagin, persistency)
console.log('-------------')
shoppingCarts.addItem(new Product('caderno',55))
shoppingCarts.addItem(new Product('lapis', 1))
// p.addItem({ name:'caderno', price: 55})
// p.addItem({ name:'lapis', price: 1})
console.log(shoppingCarts.items)
console.log(shoppingCarts.total())
console.log(order.orderStatus)
order.checkout()
console.log('-------------')
console.log(order.orderStatus)
