import express from 'express'
import cors from 'cors'
import { criarBancoSeNaoExistir } from './db.js'
import { autenticar } from './middlewares/auth.js'
import authRoutes from './routes/auth.js'
import mesasRoutes from './routes/mesas.js'
import pedidosRoutes from './routes/pedidos.js'
import produtosRoutes from './routes/produtos.js'

const app = express()

app.use(cors()) // libera o frontend (outra porta) para chamar a API
app.use(express.json())

app.use('/auth', authRoutes)
app.use('/produtos', autenticar, produtosRoutes)
app.use('/mesas', autenticar, mesasRoutes)
app.use('/pedidos', autenticar, pedidosRoutes)

// Dado que o banco recusou: campo vazio, valor fora da regra, mesa inexistente...
const recusadosPeloBanco = [
  'ER_BAD_NULL_ERROR',
  'ER_CHECK_CONSTRAINT_VIOLATED',
  'ER_DATA_TOO_LONG',
  'ER_NO_REFERENCED_ROW_2',
  'ER_TRUNCATED_WRONG_VALUE_FOR_FIELD',
  'ER_WARN_DATA_OUT_OF_RANGE',
  'WARN_DATA_TRUNCATED',
]

app.use((erro, req, res, next) => {
  if (recusadosPeloBanco.includes(erro.code)) {
    return res.status(400).json({ erro: 'Dados inválidos. Confira os campos e tente de novo.' })
  }

  console.error(erro)
  res.status(500).json({ erro: 'Erro no servidor.' })
})

await criarBancoSeNaoExistir()

const porta = process.env.PORT || 3001

app.listen(porta, () => {
  console.log(`API rodando em http://localhost:${porta}`)
})
