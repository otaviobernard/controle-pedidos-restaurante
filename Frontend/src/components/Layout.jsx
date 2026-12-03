import { Outlet } from 'react-router-dom'
import Menu from './Menu'

function Layout({ usuario, onSair }) {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Menu usuario={usuario} onSair={onSair} />

      <header className="border-b border-slate-800 bg-slate-900/60 p-4">
        <div className="mx-auto max-w-4xl">
          <p className="font-bold">
            {usuario.nome}
          </p>

          <p className="text-sm text-slate-400">
            Perfil: {usuario.perfil}
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-4xl p-6">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
