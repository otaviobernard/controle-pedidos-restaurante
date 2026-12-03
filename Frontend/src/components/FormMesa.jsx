import { useState } from 'react'

function FormMesa({ mesa, onSalvar, onCancelar, salvando }) {
  const [formulario, setFormulario] = useState(mesa)

  function handleChange(event) {
    const { name, value } = event.target

    setFormulario({
      ...formulario,
      [name]: value,
    })
  }

  function handleSubmit(event) {
    event.preventDefault()

    onSalvar({
      ...formulario,
      numero: Number(formulario.numero),
      capacidade: Number(formulario.capacidade),
    })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-6 rounded-xl border border-slate-800 bg-slate-900 p-6"
    >
      <h3 className="text-xl font-bold">
        {mesa.id_mesa ? 'Editar mesa' : 'Nova mesa'}
      </h3>

      <label htmlFor="numero" className="mt-4 block font-bold">
        Número
      </label>

      <input
        id="numero"
        type="number"
        name="numero"
        min="1"
        value={formulario.numero}
        onChange={handleChange}
        required
        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
      />

      <label htmlFor="capacidade" className="mt-4 block font-bold">
        Capacidade (lugares)
      </label>

      <input
        id="capacidade"
        type="number"
        name="capacidade"
        min="1"
        value={formulario.capacidade}
        onChange={handleChange}
        required
        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
      />

      <label htmlFor="status" className="mt-4 block font-bold">
        Status
      </label>

      <select
        id="status"
        name="status"
        value={formulario.status}
        onChange={handleChange}
        className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
      >
        <option value="livre">Livre</option>
        <option value="ocupada">Ocupada</option>
      </select>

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

export default FormMesa
