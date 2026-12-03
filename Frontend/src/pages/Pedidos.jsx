import { useContext, useState } from 'react'
import { Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { atualizarStatus, excluirPedido, listarPedidos } from '../api/pedidos'
import UsuarioContext from '../context/UsuarioContext'
import Mensagem from '../components/Mensagem'
import PedidoCard from '../components/PedidoCard'

function Pedidos() {
  const usuario = useContext(UsuarioContext)
  const ehAdmin = usuario.perfil === 'admin'
  const queryClient = useQueryClient()
  const [aviso, setAviso] = useState(null)

  // a API já devolve só os pedidos permitidos: todos para o admin, os próprios para o usuário
  const { data: pedidos, isLoading, isError } = useQuery({
    queryKey: ['pedidos'],
    queryFn: listarPedidos,
    refetchInterval: 10000, // acompanha mudanças de status sem recarregar a página
  })

  const mudarStatus = useMutation({
    mutationFn: atualizarStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pedidos'] })
      setAviso({ tipo: 'sucesso', texto: 'Status atualizado!' })
    },
    onError: (erro) => setAviso({ tipo: 'erro', texto: erro.message }),
  })

  const excluir = useMutation({
    mutationFn: excluirPedido,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pedidos'] })
      setAviso({ tipo: 'sucesso', texto: 'Pedido excluído.' })
    },
    onError: (erro) => setAviso({ tipo: 'erro', texto: erro.message }),
  })

  function handleExcluir(pedido) {
    if (window.confirm(`Excluir o pedido #${pedido.id_pedido}?`)) {
      excluir.mutate(pedido.id_pedido)
    }
  }

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">
          {ehAdmin ? 'Todos os pedidos' : 'Meus pedidos'}
        </h2>

        <Link
          to="/pedidos/novo"
          className="rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950"
        >
          Novo pedido
        </Link>
      </div>

      {aviso && <Mensagem tipo={aviso.tipo}>{aviso.texto}</Mensagem>}
      {isLoading && <Mensagem tipo="carregando">Carregando pedidos...</Mensagem>}
      {isError && <Mensagem tipo="erro">Não foi possível carregar os pedidos.</Mensagem>}

      {pedidos?.length === 0 && (
        <p className="mt-6 text-slate-400">
          Nenhum pedido ainda.
        </p>
      )}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {pedidos?.map((pedido) => (
          <PedidoCard
            key={pedido.id_pedido}
            pedido={pedido}
            ehAdmin={ehAdmin}
            onMudarStatus={(id_pedido, status) => mudarStatus.mutate({ id_pedido, status })}
            onExcluir={handleExcluir}
          />
        ))}
      </div>
    </section>
  )
}

export default Pedidos
