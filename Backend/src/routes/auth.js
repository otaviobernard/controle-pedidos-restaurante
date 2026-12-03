import { Router } from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import db from '../db.js'
import { autenticar } from '../middlewares/auth.js'

const router = Router()

function gerarToken(id_usuario) {
  return jwt.sign({ id_usuario }, process.env.JWT_SECRET, { expiresIn: '1d' })
}

// Todo cadastro entra como 'usuario': o perfil nunca vem do formulário
router.post('/cadastrar', async (req, res) => {
  const { nome, email, senha } = req.body

  if (!nome?.trim() || !email?.trim() || !senha || senha.length < 6) {
    return res.status(400).json({ erro: 'Informe nome, e-mail e uma senha de pelo menos 6 caracteres.' })
  }

  // usuário e perfil são gravados juntos: ou os dois, ou nenhum
  const conexao = await db.getConnection()

  try {
    await conexao.beginTransaction()

    const [usuario] = await conexao.query(
      'insert into usuarios (email, senha_hash) values (?, ?)',
      [email.trim(), await bcrypt.hash(senha, 10)],
    )

    await conexao.query(
      'insert into perfis (user_id, nome) values (?, ?)',
      [usuario.insertId, nome.trim()],
    )

    await conexao.commit()
    res.status(201).json({ token: gerarToken(usuario.insertId) })
  } catch (erro) {
    await conexao.rollback()

    if (erro.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ erro: 'Este e-mail já está cadastrado.' })
    }

    throw erro
  } finally {
    conexao.release()
  }
})

router.post('/entrar', async (req, res) => {
  const { email, senha } = req.body

  const [[usuario]] = await db.query(
    'select id_usuario, senha_hash from usuarios where email = ?',
    [email],
  )

  if (!usuario || !(await bcrypt.compare(String(senha), usuario.senha_hash))) {
    return res.status(401).json({ erro: 'E-mail ou senha inválidos.' })
  }

  res.json({ token: gerarToken(usuario.id_usuario) })
})

// Perfil de quem está logado (descoberto pelo token)
router.get('/perfil', autenticar, async (req, res) => {
  const [[perfil]] = await db.query(
    `select p.id_perfil, p.user_id, p.nome, p.perfil, p.created_at, u.email
     from perfis p
     join usuarios u on u.id_usuario = p.user_id
     where p.user_id = ?`,
    [req.usuario.user_id],
  )

  res.json(perfil)
})

export default router
