import { Router } from 'express'
import db from '../db.js'
import { somenteAdmin } from '../middlewares/auth.js'

const router = Router()

// Todo usuário logado consulta as mesas; só o admin altera
router.get('/', async (req, res) => {
  const [mesas] = await db.query('select * from mesas order by numero')
  res.json(mesas)
})

router.post('/', somenteAdmin, async (req, res) => {
  const { numero, capacidade, status } = req.body

  try {
    const [resultado] = await db.query(
      'insert into mesas (numero, capacidade, status) values (?, ?, ?)',
      [numero, capacidade, status],
    )

    res.status(201).json({ id_mesa: resultado.insertId })
  } catch (erro) {
    tratarNumeroRepetido(erro, res)
  }
})

router.put('/:id', somenteAdmin, async (req, res) => {
  const { numero, capacidade, status } = req.body

  try {
    await db.query(
      'update mesas set numero = ?, capacidade = ?, status = ? where id_mesa = ?',
      [numero, capacidade, status, req.params.id],
    )

    res.status(204).end()
  } catch (erro) {
    tratarNumeroRepetido(erro, res)
  }
})

router.delete('/:id', somenteAdmin, async (req, res) => {
  try {
    await db.query('delete from mesas where id_mesa = ?', [req.params.id])
  } catch (erro) {
    // a mesa já tem pedidos (chave estrangeira)
    if (erro.code === 'ER_ROW_IS_REFERENCED_2') {
      return res.status(409).json({ erro: 'Esta mesa já tem pedidos e não pode ser excluída.' })
    }

    throw erro
  }

  res.status(204).end()
})

// o número da mesa é unique no banco
function tratarNumeroRepetido(erro, res) {
  if (erro.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ erro: 'Já existe uma mesa com esse número.' })
  }

  throw erro
}

export default router
