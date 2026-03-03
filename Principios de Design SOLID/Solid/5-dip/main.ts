// Dependency Inversion Principle (DIP)
// O Princípio de Inversão de Dependência possui duas definições: (1) módulos de alto nível não devem depender de módulos de baixo nível e ambos devem depender de abstrações; e (2) abstrações não devem depender de detalhes, mas detalhes devem depender de abstrações. 
// dependencia: a classe x (alto nível) depende de outras classes (Y - baixo nivel) para realizar as sua funções
// a x não sabe fazer as tarefas de Y
// classe de alto nível são classes que gerencia as classe de baixam nivel
// classe de baixo nível são classes que executam as tarefas (detalhes)
import { IndividualCustomer } from './classes/customer';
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

const order = new Order(shoppingCarts, messagin, persistency, individualCustomer)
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
