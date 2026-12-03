function Dashboard({ pedidos }) {
  const emAndamento = pedidos.filter(
    (pedido) => pedido.status === 'aberto' || pedido.status === 'preparando',
  ).length

  const entregues = pedidos.filter(
    (pedido) => pedido.status === 'entregue',
  ).length

  return (
    <section className="mt-6 grid gap-4 sm:grid-cols-3">
      <div className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <p className="text-slate-400">Total de pedidos</p>
        <p className="text-3xl font-bold">{pedidos.length}</p>
      </div>

      <div className="rounded-xl border border-yellow-500/40 bg-slate-900 p-4">
        <p className="text-slate-400">Em andamento</p>
        <p className="text-3xl font-bold text-yellow-400">{emAndamento}</p>
      </div>

      <div className="rounded-xl border border-green-500/40 bg-slate-900 p-4">
        <p className="text-slate-400">Entregues</p>
        <p className="text-3xl font-bold text-green-400">{entregues}</p>
      </div>
    </section>
  )
}

export default Dashboard
