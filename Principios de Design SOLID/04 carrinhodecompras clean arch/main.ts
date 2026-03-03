import { CarrinhoCompras } from './casouso/carrinho-compras';
import { Produto } from './entidades/produto';

const produto01 = new Produto('caderno', 10)
const produto02 = new Produto('Livro', 55)
console.log(produto01)
console.log(produto02)
const carrinho = new CarrinhoCompras()
console.log(carrinho)
carrinho.adicicionarItem(produto01)
carrinho.adicicionarItem(produto02)
console.log('--------------------')
console.log(carrinho.statusPedido)
carrinho.fecharCarrinho()
console.log(carrinho.statusPedido)