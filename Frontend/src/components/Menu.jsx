import { Link } from 'react-router-dom'

function Menu({ usuario, onSair }) {
  return (
    <nav className="flex flex-wrap items-center gap-4 border-b border-slate-800 bg-slate-900 p-4">
      <Link to="/" className="text-cyan-400">
        Início
      </Link>

      <Link to="/pedidos" className="text-cyan-400">
        Pedidos
      </Link>

      <Link to="/pedidos/novo" className="text-cyan-400">
        Novo pedido
      </Link>

      <Link to="/perfil" className="text-cyan-400">
        Perfil
      </Link>

      {usuario.perfil === 'admin' && (
        <>
          <Link to="/produtos" className="text-pink-400">
            Produtos
          </Link>

          <Link to="/mesas" className="text-pink-400">
            Mesas
          </Link>
        </>
      )}

      <button
        onClick={onSair}
        className="ml-auto rounded-lg border border-slate-700 px-3 py-1 text-sm font-bold hover:bg-slate-800"
      >
        Sair
      </button>
    </nav>
  )
}

export default Menu
