import { requisicao } from './requisicao'

// perfil de quem está logado: a API descobre quem é pelo token
export function buscarPerfil() {
  return requisicao('/auth/perfil')
}
