import Preco from './Preco'

const cores = {
  aberto: 'bg-yellow-500/20 text-yellow-300',
  preparando: 'bg-cyan-500/20 text-cyan-300',
  entregue: 'bg-green-500/20 text-green-300',
  cancelado: 'bg-red-500/20 text-red-300',
}

function PedidoCard({ pedido, ehAdmin, onMudarStatus, onExcluir }) {
  return (
    <article className="rounded-xl border border-slate-800 bg-slate-900 p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="text-lg font-bold">
            Pedido #{pedido.id_pedido} · Mesa {pedido.mesa_numero}
          </h3>

          <p className="text-sm text-slate-400">
            {new Date(pedido.data_pedido).toLocaleString('pt-BR')}
            {ehAdmin && ` · ${pedido.usuario_nome}`}
          </p>
        </div>

        <span className={`rounded-full px-3 py-1 text-sm font-bold capitalize ${cores[pedido.status]}`}>
          {pedido.status}
        </span>
      </div>

      <ul className="mt-3 space-y-1 text-slate-300">
        {pedido.itens.map((item) => (
          <li key={item.id_item_pedido} className="flex justify-between gap-2">
            <span>{item.quantidade}x {item.produto_nome}</span>
            <span><Preco valor={item.quantidade * item.preco_unitario} /></span>
          </li>
        ))}
      </ul>

      <p className="mt-3 border-t border-slate-800 pt-3 text-right font-bold">
        Total: <Preco valor={pedido.valor_total} />
      </p>

      {ehAdmin && (
        <div className="mt-3 flex flex-wrap gap-2">
          <select
            aria-label={`Status do pedido ${pedido.id_pedido}`}
            value={pedido.status}
            onChange={(event) => onMudarStatus(pedido.id_pedido, event.target.value)}
            className="rounded-lg border border-slate-700 bg-slate-950 p-2"
          >
            <option value="aberto">Aberto</option>
            <option value="preparando">Preparando</option>
            <option value="entregue">Entregue</option>
            <option value="cancelado">Cancelado</option>
          </select>

          <button
            onClick={() => onExcluir(pedido)}
            className="rounded-lg bg-red-500/20 px-3 py-2 font-bold text-red-300 hover:bg-red-500/30"
          >
            Excluir
          </button>
        </div>
      )}
    </article>
  )
}

export default PedidoCard
