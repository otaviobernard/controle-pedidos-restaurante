import mysql from 'mysql2/promise'

// conjunto de conexões com o MySQL, reaproveitado por todas as rotas
const db = mysql.createPool({
  host: process.env.DB_HOST,
  port: process.env.DB_PORT,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  // login padrão do MySQL 8 sem TLS: aceitável com o banco na mesma máquina; em servidor remoto, use ssl
  allowPublicKeyRetrieval: true,
})

export default db
