import { Router } from 'express'
import db from '../db.js'
import { somenteAdmin } from '../middlewares/auth.js'

const router = Router()

// O admin vê todos os pedidos; o usuário comum, só os dele
router.get('/', async (req, res) => {
  const filtro = req.usuario.perfil === 'admin' ? '' : 'where p.user_id = ?'

  const [pedidos] = await db.query(
    `select p.*, m.numero as mesa_numero, pf.nome as usuario_nome
     from pedidos p
     join mesas m on m.id_mesa = p.id_mesa
     join perfis pf on pf.user_id = p.user_id
     ${filtro}
     order by p.data_pedido desc, p.id_pedido desc`,
    [req.usuario.user_id],
  )

  const [itens] = await db.query(
    `select i.*, pr.nome as produto_nome
     from itens_pedidos i
     join produtos pr on pr.id_produto = i.id_produto
     join pedidos p on p.id_pedido = i.id_pedido
     ${filtro}`,
    [req.usuario.user_id],
  )

  res.json(pedidos.map((pedido) => ({
    ...pedido,
    itens: itens.filter((item) => item.id_pedido === pedido.id_pedido),
  })))
})

// Qualquer usuário logado faz pedido. Da tela vêm só a mesa, os produtos e as quantidades:
// o dono sai do token, o preço sai do cadastro do produto e o total é calculado pelo banco
router.post('/', async (req, res) => {
  const { id_mesa, itens } = req.body

  if (!Array.isArray(itens) || itens.length === 0) {
    return res.status(400).json({ erro: 'Escolha pelo menos um produto.' })
  }

  // pedido e itens são gravados juntos: ou tudo, ou nada
  const conexao = await db.getConnection()

  try {
    await conexao.beginTransaction()

    const [pedido] = await conexao.query(
      'insert into pedidos (id_mesa, user_id) values (?, ?)',
      [id_mesa, req.usuario.user_id],
    )

    for (const item of itens) {
      const [inserido] = await conexao.query(
        `insert into itens_pedidos (id_pedido, id_produto, quantidade, preco_unitario)
         select ?, id_produto, ?, preco from produtos where id_produto = ? and ativo`,
        [pedido.insertId, item.quantidade, item.id_produto],
      )

      if (inserido.affectedRows === 0) {
        await conexao.rollback()
        return res.status(400).json({ erro: 'Um dos produtos não está mais disponível.' })
      }
    }

    await conexao.query(
      `update pedidos
       set valor_total = (select sum(quantidade * preco_unitario) from itens_pedidos where id_pedido = ?)
       where id_pedido = ?`,
      [pedido.insertId, pedido.insertId],
    )

    await conexao.commit()
    res.status(201).json({ id_pedido: pedido.insertId })
  } catch (erro) {
    await conexao.rollback()
    throw erro
  } finally {
    conexao.release()
  }
})

router.patch('/:id/status', somenteAdmin, async (req, res) => {
  await db.query(
    'update pedidos set status = ? where id_pedido = ?',
    [req.body.status, req.params.id],
  )

  res.status(204).end()
})

// os itens saem junto (on delete cascade)
router.delete('/:id', somenteAdmin, async (req, res) => {
  await db.query('delete from pedidos where id_pedido = ?', [req.params.id])
  res.status(204).end()
})

export default router
