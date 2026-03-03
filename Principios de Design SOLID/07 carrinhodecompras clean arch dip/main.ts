import { Carrinho } from './aplicacao/carrinho-compras';
import { Pedido } from './dominio/pedido';
import { Produto } from './dominio/produto';
import { Mensagem } from './infraestrutura/servico/messagem';
import { Persistencia } from './infraestrutura/servico/persistencia';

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
const mensagem = new Mensagem()
const persistencia = new Persistencia()
const pedido= new Pedido(carrinho, mensagem, persistencia)
console.log(pedido.statusPedido)
pedido.fecharPedido()
console.log(pedido.statusPedido)