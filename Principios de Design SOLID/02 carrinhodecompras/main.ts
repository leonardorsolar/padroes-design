import { CarrinhoCompras } from './carrinho-compras';
import { Produto } from './produto';

const produto01 = new Produto('caderno', 10)
const produto02 = new Produto('Livro', 55)
console.log(produto01)
const carrinho = new CarrinhoCompras()
console.log(carrinho)
carrinho.adicicionarItem(produto01)
carrinho.adicicionarItem(produto02)
console.log('--------------------')
console.log(carrinho.statusPedido)
carrinho.fecharCarrinho()
console.log(carrinho.statusPedido)