import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { listarMesas } from '../api/mesas'
import { criarPedido } from '../api/pedidos'
import { listarProdutos } from '../api/produtos'
import Mensagem from '../components/Mensagem'
import Preco from '../components/Preco'

function NovoPedido() {
  const queryClient = useQueryClient()
  const [idMesa, setIdMesa] = useState('')
  const [quantidades, setQuantidades] = useState({})

  const mesas = useQuery({ queryKey: ['mesas'], queryFn: listarMesas })
  const produtos = useQuery({ queryKey: ['produtos'], queryFn: listarProdutos })

  const criar = useMutation({
    mutationFn: criarPedido,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['pedidos'] })
      setIdMesa('')
      setQuantidades({})
    },
  })

  const disponiveis = produtos.data?.filter((produto) => produto.ativo) ?? []

  const itens = disponiveis
    .filter((produto) => quantidades[produto.id_produto] > 0)
    .map((produto) => ({
      id_produto: produto.id_produto,
      quantidade: quantidades[produto.id_produto],
      preco_unitario: produto.preco,
    }))

  const total = itens.reduce(
    (soma, item) => soma + item.quantidade * item.preco_unitario,
    0,
  )

  function alterarQuantidade(idProduto, diferenca) {
    setQuantidades({
      ...quantidades,
      [idProduto]: Math.max(0, (quantidades[idProduto] ?? 0) + diferenca),
    })
  }

  function handleSubmit(event) {
    event.preventDefault()
    criar.mutate({ id_mesa: Number(idMesa), itens })
  }

  if (mesas.isLoading || produtos.isLoading) {
    return <Mensagem tipo="carregando">Carregando cardápio...</Mensagem>
  }

  if (mesas.isError || produtos.isError) {
    return <Mensagem tipo="erro">Não foi possível carregar mesas e produtos.</Mensagem>
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2 className="text-2xl font-bold">
        Novo pedido
      </h2>

      <label htmlFor="mesa" className="mt-6 block font-bold">
        Mesa
      </label>

      <select
        id="mesa"
        value={idMesa}
        onChange={(event) => setIdMesa(event.target.value)}
        required
        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
      >
        <option value="">Selecione a mesa</option>

        {mesas.data.map((mesa) => (
          <option key={mesa.id_mesa} value={mesa.id_mesa}>
            Mesa {mesa.numero} ({mesa.capacidade} lugares, {mesa.status})
          </option>
        ))}
      </select>

      <h3 className="mt-6 font-bold">
        Itens
      </h3>

      {disponiveis.length === 0 && (
        <p className="mt-2 text-slate-400">
          Nenhum produto disponível no cardápio.
        </p>
      )}

      <div className="mt-2 space-y-2">
        {disponiveis.map((produto) => (
          <div
            key={produto.id_produto}
            className="flex items-center justify-between gap-3 rounded-xl border border-slate-800 bg-slate-900 p-3"
          >
            <div>
              <p className="font-bold">{produto.nome}</p>
              <p className="text-sm text-slate-400">
                <Preco valor={produto.preco} />
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => alterarQuantidade(produto.id_produto, -1)}
                aria-label={`Tirar um ${produto.nome}`}
                className="h-9 w-9 rounded-lg bg-slate-800 font-bold"
              >
                −
              </button>

              <span className="w-6 text-center">
                {quantidades[produto.id_produto] ?? 0}
              </span>

              <button
                type="button"
                onClick={() => alterarQuantidade(produto.id_produto, 1)}
                aria-label={`Adicionar um ${produto.nome}`}
                className="h-9 w-9 rounded-lg bg-cyan-500 font-bold text-slate-950"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xl font-bold">
          Total: <Preco valor={total} />
        </p>

        <button
          type="submit"
          disabled={itens.length === 0 || criar.isPending}
          className="rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950 disabled:opacity-50"
        >
          {criar.isPending ? 'Enviando...' : 'Fazer pedido'}
        </button>
      </div>

      {criar.isError && <Mensagem tipo="erro">{criar.error.message}</Mensagem>}

      {criar.isSuccess && (
        <Mensagem tipo="sucesso">
          Pedido registrado!{' '}
          <Link to="/pedidos" className="underline">
            Acompanhar em Pedidos
          </Link>
        </Mensagem>
      )}
    </form>
  )
}

export default NovoPedido
