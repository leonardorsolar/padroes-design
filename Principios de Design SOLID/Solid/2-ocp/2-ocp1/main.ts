//2. OCP - OpenClosed Principle (Princípio do abertofechado)
// entidades. classe, módulos, funções 
// Entidades devem estar aberto para extensões mas fechadas para modificações
// maneiras: passagem por parâmetros, herança, composição (injecao de dependencias)
// usando padrão de projetos: stratect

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
const order = new Order(shoppingCarts, messagin, persistency)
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
