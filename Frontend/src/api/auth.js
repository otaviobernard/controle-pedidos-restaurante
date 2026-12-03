import { requisicao } from './requisicao'

// a API devolve um token (JWT); ele fica salvo no navegador e vai em toda chamada
export async function entrar({ email, senha }) {
  const { token } = await requisicao('/auth/entrar', {
    method: 'POST',
    body: { email, senha },
  })

  localStorage.setItem('token', token)
  return token
}

// todo cadastro entra como 'usuario': quem decide o perfil é a API
export async function cadastrar({ nome, email, senha }) {
  const { token } = await requisicao('/auth/cadastrar', {
    method: 'POST',
    body: { nome, email, senha },
  })

  localStorage.setItem('token', token)
  return token
}

export function sair() {
  localStorage.removeItem('token')
}
