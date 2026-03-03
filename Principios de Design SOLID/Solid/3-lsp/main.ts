//Princípio de Substituição de Liskov (Liskov Substitution Principle).
// O Princípio de Substituição de Liskov diz que objetos podem ser substituídos 
// por seus subtipos sem que isso afete a execução correta do programa.
// subtipos precisam ser subistituiveis pelos seus tipos base (subtipos)
// simples: se um programa espera animal, algo do tipo Cachorro(que herdar do animal) deve servir  como qualuqer outro animal
// O objetivo é ter certeza de que novas classes derivadas estão estendendo das classes base mas sem alterar o seu comportamento.
// Por que o princípio de LisKov é importante ?
// Porque sem aplicar o princípio de Liskov a hierarquia de classes seria uma bagunça e os testes de unidade para a superclasse nunca teriam sucesso para a subclasse.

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
