import { Router } from 'express'
import db from '../db.js'
import { somenteAdmin } from '../middlewares/auth.js'

const router = Router()

// Todo usuário logado consulta o cardápio; só o admin altera
router.get('/', async (req, res) => {
  const [produtos] = await db.query('select * from produtos order by nome')

  // o MySQL guarda boolean como 0/1
  res.json(produtos.map((produto) => ({ ...produto, ativo: Boolean(produto.ativo) })))
})

router.post('/', somenteAdmin, async (req, res) => {
  const { nome, descricao, preco, ativo } = req.body

  const [resultado] = await db.query(
    'insert into produtos (nome, descricao, preco, ativo) values (?, ?, ?, ?)',
    [nome, descricao || null, preco, ativo],
  )

  res.status(201).json({ id_produto: resultado.insertId })
})

router.put('/:id', somenteAdmin, async (req, res) => {
  const { nome, descricao, preco, ativo } = req.body

  await db.query(
    'update produtos set nome = ?, descricao = ?, preco = ?, ativo = ? where id_produto = ?',
    [nome, descricao || null, preco, ativo, req.params.id],
  )

  res.status(204).end()
})

router.delete('/:id', somenteAdmin, async (req, res) => {
  try {
    await db.query('delete from produtos where id_produto = ?', [req.params.id])
  } catch (erro) {
    // o produto já aparece em algum pedido (chave estrangeira)
    if (erro.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(409).json({ erro: 'Este produto já está em pedidos. Desmarque "Disponível no cardápio" em vez de excluir.' })
    }

    throw erro
  }

  res.status(204).end()
})

export default router
