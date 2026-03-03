import { Carrinho } from './casouso/carrinho-compras';
import { Pedido } from './entidades/pedido';
import { Produto } from './entidades/produto';

const produto01 = new Produto('caderno', 10)
const produto02 = new Produto('Livro', 55)
console.log(produto01)
console.log(produto02)
const carrinho = new Carrinho()
console.log(carrinho)
carrinho.adicicionarItem(produto01)
carrinho.adicicionarItem(produto02)
console.log(carrinho)
console.log('--------------------')
const pedido= new Pedido(carrinho)
console.log(pedido.statusPedido)
pedido.fecharPedido()
console.log(pedido.statusPedido)