const URL_API = import.meta.env.VITE_API_URL || 'http://localhost:3001'

// Toda chamada à API passa por aqui: manda o token do login e
// transforma a resposta de erro da API em uma mensagem para a tela
export async function requisicao(caminho, { method = 'GET', body } = {}) {
  let resposta

  try {
    resposta = await fetch(URL_API + caminho, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${localStorage.getItem('token')}`,
      },
      body: body && JSON.stringify(body),
    })
  } catch {
    throw new Error('Não foi possível falar com a API. Ela está rodando?')
  }

  // respostas 204 (sem conteúdo) não têm corpo
  const dados = await resposta.json().catch(() => null)

  // token vencido ou inválido: o próximo carregamento volta para o login
  if (resposta.status === 401) {
    localStorage.removeItem('token')
  }

  if (!resposta.ok) {
    throw new Error(dados?.erro ?? 'Erro inesperado na API.')
  }

  return dados
}
