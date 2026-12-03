import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { excluirMesa, listarMesas, salvarMesa } from '../api/mesas'
import FormMesa from '../components/FormMesa'
import Mensagem from '../components/Mensagem'

const mesaNova = { numero: '', capacidade: '', status: 'livre' }

function Mesas() {
  const queryClient = useQueryClient()

  // null = formulário fechado; objeto = mesa sendo criada ou editada
  const [emEdicao, setEmEdicao] = useState(null)
  const [aviso, setAviso] = useState(null)

  const { data: mesas, isLoading, isError } = useQuery({
    queryKey: ['mesas'],
    queryFn: listarMesas,
  })

  const salvar = useMutation({
    mutationFn: salvarMesa,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mesas'] })
      setEmEdicao(null)
      setAviso({ tipo: 'sucesso', texto: 'Mesa salva com sucesso!' })
    },
    onError: (erro) => setAviso({ tipo: 'erro', texto: erro.message }),
  })

  const excluir = useMutation({
    mutationFn: excluirMesa,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['mesas'] })
      setAviso({ tipo: 'sucesso', texto: 'Mesa excluída.' })
    },
    onError: (erro) => setAviso({ tipo: 'erro', texto: erro.message }),
  })

  function abrirFormulario(mesa) {
    setAviso(null)
    setEmEdicao(mesa)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleExcluir(mesa) {
    if (window.confirm(`Excluir a mesa ${mesa.numero}?`)) {
      excluir.mutate(mesa.id_mesa)
    }
  }

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">
          Mesas
        </h2>

        <button
          onClick={() => abrirFormulario(mesaNova)}
          className="rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950"
        >
          Nova mesa
        </button>
      </div>

      {emEdicao && (
        <FormMesa
          key={emEdicao.id_mesa ?? 'nova'}
          mesa={emEdicao}
          onSalvar={salvar.mutate}
          onCancelar={() => setEmEdicao(null)}
          salvando={salvar.isPending}
        />
      )}

      {aviso && <Mensagem tipo={aviso.tipo}>{aviso.texto}</Mensagem>}
      {isLoading && <Mensagem tipo="carregando">Carregando mesas...</Mensagem>}
      {isError && <Mensagem tipo="erro">Não foi possível carregar as mesas.</Mensagem>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {mesas?.map((mesa) => (
          <article
            key={mesa.id_mesa}
            className="rounded-xl border border-slate-800 bg-slate-900 p-4"
          >
            <h3 className="text-lg font-bold text-cyan-400">
              Mesa {mesa.numero}
            </h3>

            <p className="text-slate-400">
              {mesa.capacidade} lugares
            </p>

            <p className={mesa.status === 'livre' ? 'mt-2 font-bold text-green-400' : 'mt-2 font-bold text-red-400'}>
              {mesa.status === 'livre' ? 'Livre' : 'Ocupada'}
            </p>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => abrirFormulario(mesa)}
                className="rounded-lg border border-slate-700 px-3 py-1 font-bold hover:bg-slate-800"
              >
                Editar
              </button>

              <button
                onClick={() => handleExcluir(mesa)}
                className="rounded-lg bg-red-500/20 px-3 py-1 font-bold text-red-300 hover:bg-red-500/30"
              >
                Excluir
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Mesas
