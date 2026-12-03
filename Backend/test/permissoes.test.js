// Confere as permissões direto na API, sem passar pela tela.
// Rode com o MySQL e a API no ar: npm test (as contas de teste são apagadas no final)
import { after, test } from 'node:test'
import assert from 'node:assert/strict'
import db from '../src/db.js'

const API = `http://localhost:${process.env.PORT || 3001}`
const sufixo = Date.now()

async function chamar(caminho, { token, method = 'GET', body } = {}) {
  const resposta = await fetch(API + caminho, {
    method,
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    body: body && JSON.stringify(body),
  })

  return { status: resposta.status, dados: await resposta.json().catch(() => null) }
}

async function criarConta(nome, extras = {}) {
  const { dados } = await chamar('/auth/cadastrar', {
    method: 'POST',
    body: { nome, email: `teste-${nome}-${sufixo}@teste.com`, senha: '123456', ...extras },
  })

  return dados.token
}

after(async () => {
  await db.query('delete from usuarios where email like ?', [`teste-%-${sufixo}@teste.com`])
  await db.end()
})

test('usuário comum não passa do que o perfil permite', async () => {
  const ana = await criarConta('ana', { perfil: 'admin' }) // tenta virar admin no cadastro
  const bia = await criarConta('bia')

  assert.equal((await chamar('/auth/perfil', { token: ana })).dados.perfil, 'usuario')
  assert.equal((await chamar('/pedidos')).status, 401)

  const novoProduto = { nome: 'Grátis', preco: 0, ativo: true }
  assert.equal((await chamar('/produtos', { token: ana, method: 'POST', body: novoProduto })).status, 403)

  const mesa = { numero: 99, capacidade: 2, status: 'livre' }
  assert.equal((await chamar('/mesas/1', { token: ana, method: 'PUT', body: mesa })).status, 403)

  // o preço e o total mandados pela tela são ignorados
  const { dados: produtos } = await chamar('/produtos', { token: ana })
  const { dados: mesas } = await chamar('/mesas', { token: ana })
  const produto = produtos.find((item) => item.ativo)

  const pedido = await chamar('/pedidos', {
    token: ana,
    method: 'POST',
    body: {
      id_mesa: mesas[0].id_mesa,
      valor_total: 0.01,
      itens: [{ id_produto: produto.id_produto, quantidade: 2, preco_unitario: 0.01 }],
    },
  })
  assert.equal(pedido.status, 201)

  const { dados: pedidosDaAna } = await chamar('/pedidos', { token: ana })
  assert.equal(pedidosDaAna.length, 1)
  assert.equal(pedidosDaAna[0].valor_total, (2 * produto.preco).toFixed(2))

  const id = pedido.dados.id_pedido
  assert.equal((await chamar(`/pedidos/${id}/status`, { token: ana, method: 'PATCH', body: { status: 'entregue' } })).status, 403)
  assert.equal((await chamar(`/pedidos/${id}`, { token: ana, method: 'DELETE' })).status, 403)

  // outro usuário não enxerga o pedido da Ana
  assert.equal((await chamar('/pedidos', { token: bia })).dados.length, 0)
})
