import { useContext } from 'react'
import UsuarioContext from '../context/UsuarioContext'

function Header() {
  const usuario = useContext(UsuarioContext)

  return (
    <header className="mb-6 rounded-xl border border-cyan-500/30 bg-slate-900 p-4">
      <p className="text-sm text-slate-400">
        Usuário atual
      </p>

      <h2 className="text-xl font-bold text-cyan-400">
        {usuario.nome}
      </h2>

      <p className="text-slate-300">
        Perfil: {usuario.perfil}
      </p>
    </header>
  )
}

export default Header