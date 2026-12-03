import jwt from 'jsonwebtoken'
import db from '../db.js'

// Exige login: confere o token e busca o perfil atual no banco
// (assim, quem for promovido a admin já vale na próxima requisição)
export async function autenticar(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1]
  let dados

  try {
    dados = jwt.verify(token, process.env.JWT_SECRET)
  } catch {
    return res.status(401).json({ erro: 'Sessão expirada. Entre novamente.' })
  }

  const [[perfil]] = await db.query(
    'select user_id, perfil from perfis where user_id = ?',
    [dados.id_usuario],
  )

  if (!perfil) {
    return res.status(401).json({ erro: 'Sessão expirada. Entre novamente.' })
  }

  req.usuario = perfil
  next()
}

// Exige perfil admin (usar sempre depois de autenticar)
export function somenteAdmin(req, res, next) {
  if (req.usuario.perfil !== 'admin') {
    return res.status(403).json({ erro: 'Apenas o administrador pode fazer isso.' })
  }

  next()
}
