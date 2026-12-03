import { readFile } from 'node:fs/promises'
import mysql from 'mysql2/promise'

const config = {
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  // login padrão do MySQL 8 sem TLS: ok com o banco no mesmo computador ou na rede interna do Railway
  allowPublicKeyRetrieval: true,
}

// conjunto de conexões com o MySQL, reaproveitado por todas as rotas
const db = mysql.createPool({ ...config, database: process.env.DB_NAME })

// Servidor novo, sem o banco ainda: roda o database.sql (tabelas e dados iniciais)
export async function criarBancoSeNaoExistir() {
  const conexao = await mysql.createConnection({ ...config, multipleStatements: true })

  try {
    const [bancos] = await conexao.query('show databases like ?', [process.env.DB_NAME])

    if (bancos.length === 0) {
      await conexao.query(await readFile(new URL('../database.sql', import.meta.url), 'utf8'))
      console.log('Banco criado a partir do database.sql')
    }
  } finally {
    await conexao.end()
  }
}

export default db
