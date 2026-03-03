import { Product } from './product';
import { Order } from './order';
import { ShopingCart } from "./shopping-cart"

const shopingCart = new ShopingCart()
const order = new Order(shopingCart)

shopingCart.addItem( new Product('caderno', 55 ))
shopingCart.addItem({name:'livro', price:55})
console.log(shopingCart.items)
console.log(shopingCart.total())
order.checkout()
console.log(shopingCart.items)