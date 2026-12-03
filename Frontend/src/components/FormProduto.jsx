import { useState } from 'react'

function FormProduto({ produto, onSalvar, onCancelar, salvando }) {
  const [formulario, setFormulario] = useState(produto)

  function handleChange(event) {
    const { name, value, type, checked } = event.target

    setFormulario({
      ...formulario,
      [name]: type === 'checkbox' ? checked : value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    onSalvar({
      ...formulario,
      preco: Number(formulario.preco),
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6"
    >
      <h3 className="text-xl font-bold">
        {produto.id_produto ? 'Editar produto' : 'Novo produto'}
      </h3>

      <label htmlFor="nome" className="mt-4 block font-bold">
        Nome
      </label>

      <input
        id="nome"
        name="nome"
        value={formulario.nome}
        onChange={handleChange}
        required
        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
      />

      <label htmlFor="descricao" className="mt-4 block font-bold">
        Descrição
      </label>

      <input
        id="descricao"
        name="descricao"
        value={formulario.descricao ?? ''}
        onChange={handleChange}
        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
      />

      <label htmlFor="preco" className="mt-4 block font-bold">
        Preço (R$)
      </label>

      <input
        id="preco"
        type="number"
        name="preco"
        min="0"
        step="0.01"
        value={formulario.preco}
        onChange={handleChange}
        required
        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
      />

      <label className="mt-4 flex items-center gap-2 font-bold">
        <input
          type="checkbox"
          name="ativo"
          checked={formulario.ativo}
          onChange={handleChange}
          className="h-5 w-5"
        />
        Disponível no cardápio
      </label>

      <div className="mt-5 flex gap-3">
        <button
          type="submit"
          disabled={salvando}
          className="rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950 disabled:opacity-50"
        >
          {salvando ? 'Salvando...' : 'Salvar'}
        </button>

        <button
          type="button"
          onClick={onCancelar}
          className="rounded-lg border border-slate-700 px-4 py-2 font-bold hover:bg-slate-800"
        >
          Cancelar
        </button>
      </div>
    </form>
  )
}

export default FormProduto
