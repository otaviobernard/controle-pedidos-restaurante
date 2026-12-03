import { requisicao } from './requisicao'

// a API já devolve cada pedido com a mesa, quem pediu e os itens
export function listarPedidos() {
  return requisicao('/pedidos')
}

// vai só o produto e a quantidade: o preço e o total quem calcula é a API
export function criarPedido({ id_mesa, itens }) {
  return requisicao('/pedidos', {
    method: 'POST',
    body: {
      id_mesa,
      itens: itens.map(({ id_produto, quantidade }) => ({ id_produto, quantidade })),
    },
  })
}

export function atualizarStatus({ id_pedido, status }) {
  return requisicao(`/pedidos/${id_pedido}/status`, {
    method: 'PATCH',
    body: { status },
  })
}

export function excluirPedido(id_pedido) {
  return requisicao(`/pedidos/${id_pedido}`, { method: 'DELETE' })
}
