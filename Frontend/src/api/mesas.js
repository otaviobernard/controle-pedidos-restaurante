import { requisicao } from './requisicao'

export function listarMesas() {
  return requisicao('/mesas')
}

// com id_mesa atualiza; sem, cria uma nova
export function salvarMesa({ id_mesa, ...mesa }) {
  return id_mesa
    ? requisicao(`/mesas/${id_mesa}`, { method: 'PUT', body: mesa })
    : requisicao('/mesas', { method: 'POST', body: mesa })
}

export function excluirMesa(id_mesa) {
  return requisicao(`/mesas/${id_mesa}`, { method: 'DELETE' })
}
