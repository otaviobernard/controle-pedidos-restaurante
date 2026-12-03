import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import { listarPedidos } from '../api/pedidos'
import UsuarioContext from '../context/UsuarioContext'
import Dashboard from '../components/Dashboard'
import Mensagem from '../components/Mensagem'

function Inicio() {
  const usuario = useContext(UsuarioContext)

  const { data: pedidos, isLoading, isError } = useQuery({
    queryKey: ['pedidos'],
    queryFn: listarPedidos,
  })

  return (
    <section>
      <h2 className="text-2xl font-bold">
        Olá, {usuario.nome}!
      </h2>

      <p className="mt-2 text-slate-400">
        {usuario.perfil === 'admin'
          ? 'Acompanhe todos os pedidos e gerencie produtos e mesas.'
          : 'Registre seus pedidos e acompanhe o status de cada um.'}
      </p>

      {isLoading && <Mensagem tipo="carregando">Carregando resumo...</Mensagem>}
      {isError && <Mensagem tipo="erro">Não foi possível carregar o resumo.</Mensagem>}
      {pedidos && <Dashboard pedidos={pedidos} />}

      <Link
        to="/pedidos/novo"
        className="mt-6 inline-block rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950"
      >
        Fazer novo pedido
      </Link>
    </section>
  )
}

export default Inicio
