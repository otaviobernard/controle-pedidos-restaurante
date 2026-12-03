import { useState } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { excluirProduto, listarProdutos, salvarProduto } from '../api/produtos'
import FormProduto from '../components/FormProduto'
import Mensagem from '../components/Mensagem'
import Preco from '../components/Preco'

const produtoNovo = { nome: '', descricao: '', preco: '', ativo: true }

function Produtos() {
  const queryClient = useQueryClient()

  // null = formulário fechado; objeto = produto sendo criado ou editado
  const [emEdicao, setEmEdicao] = useState(null)
  const [aviso, setAviso] = useState(null)

  const { data: produtos, isLoading, isError } = useQuery({
    queryKey: ['produtos'],
    queryFn: listarProdutos,
  })

  const salvar = useMutation({
    mutationFn: salvarProduto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['produtos'] })
      setEmEdicao(null)
      setAviso({ tipo: 'sucesso', texto: 'Produto salvo com sucesso!' })
    },
    onError: (erro) => setAviso({ tipo: 'erro', texto: erro.message }),
  })

  const excluir = useMutation({
    mutationFn: excluirProduto,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['produtos'] })
      setAviso({ tipo: 'sucesso', texto: 'Produto excluído.' })
    },
    onError: (erro) => setAviso({ tipo: 'erro', texto: erro.message }),
  })

  function abrirFormulario(produto) {
    setAviso(null)
    setEmEdicao(produto)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  function handleExcluir(produto) {
    if (window.confirm(`Excluir o produto "${produto.nome}"?`)) {
      excluir.mutate(produto.id_produto)
    }
  }

  return (
    <section>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">
          Produtos
        </h2>

        <button
          onClick={() => abrirFormulario(produtoNovo)}
          className="rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950"
        >
          Novo produto
        </button>
      </div>

      {emEdicao && (
        <FormProduto
          key={emEdicao.id_produto ?? 'novo'}
          produto={emEdicao}
          onSalvar={salvar.mutate}
          onCancelar={() => setEmEdicao(null)}
          salvando={salvar.isPending}
        />
      )}

      {aviso && <Mensagem tipo={aviso.tipo}>{aviso.texto}</Mensagem>}
      {isLoading && <Mensagem tipo="carregando">Carregando produtos...</Mensagem>}
      {isError && <Mensagem tipo="erro">Não foi possível carregar os produtos.</Mensagem>}

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {produtos?.map((produto) => (
          <article
            key={produto.id_produto}
            className={`rounded-xl border border-slate-800 bg-slate-900 p-4 ${produto.ativo ? '' : 'opacity-60'}`}
          >
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-lg font-bold text-cyan-400">
                {produto.nome}
              </h3>

              <span className="font-bold">
                <Preco valor={produto.preco} />
              </span>
            </div>

            <p className="mt-1 text-slate-400">
              {produto.descricao}
            </p>

            {!produto.ativo && (
              <p className="mt-2 text-sm font-bold text-red-400">
                Fora do cardápio
              </p>
            )}

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => abrirFormulario(produto)}
                className="rounded-lg border border-slate-700 px-3 py-1 font-bold hover:bg-slate-800"
              >
                Editar
              </button>

              <button
                onClick={() => handleExcluir(produto)}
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

export default Produtos
