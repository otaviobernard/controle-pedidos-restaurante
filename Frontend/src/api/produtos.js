import { requisicao } from './requisicao'

export function listarProdutos() {
  return requisicao('/produtos')
}

// com id_produto atualiza; sem, cria um novo
export function salvarProduto({ id_produto, ...produto }) {
  return id_produto
    ? requisicao(`/produtos/${id_produto}`, { method: 'PUT', body: produto })
    : requisicao('/produtos', { method: 'POST', body: produto })
}

export function excluirProduto(id_produto) {
  return requisicao(`/produtos/${id_produto}`, { method: 'DELETE' })
}
