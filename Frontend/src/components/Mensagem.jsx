const estilos = {
  carregando: 'border-cyan-500/40 bg-cyan-950/30 text-cyan-400',
  erro: 'border-red-500/40 bg-red-950/30 text-red-400',
  sucesso: 'border-green-500/40 bg-green-950/30 text-green-400',
}

function Mensagem({ tipo, children }) {
  return (
    <p
      role={tipo === 'erro' ? 'alert' : 'status'}
      className={`mt-4 rounded-lg border p-3 font-bold ${estilos[tipo]}`}
    >
      {children}
    </p>
  )
}

export default Mensagem
