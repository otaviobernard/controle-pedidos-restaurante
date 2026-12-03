import { useState } from 'react'
import { cadastrar, entrar } from '../api/auth'
import Mensagem from '../components/Mensagem'

function Login({ onEntrar }) {
  const [modo, setModo] = useState('entrar')
  const [formulario, setFormulario] = useState({
    nome: '',
    email: '',
    senha: '',
  })
  const [carregando, setCarregando] = useState(false)
  const [aviso, setAviso] = useState(null)

  function trocarModo(novoModo) {
    setModo(novoModo)
    setAviso(null)
  }

  function handleChange(event) {
    const { name, value } = event.target

    setFormulario({
      ...formulario,
      [name]: value,
    })
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setCarregando(true)
    setAviso(null)

    try {
      const token = modo === 'entrar'
        ? await entrar(formulario)
        : await cadastrar(formulario)

      onEntrar(token)
    } catch (erro) {
      setAviso({ tipo: 'erro', texto: erro.message })
    } finally {
      setCarregando(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-6 text-white">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-xl border border-slate-800 bg-slate-900 p-6"
      >
        <h1 className="text-2xl font-bold text-cyan-400">
          Restaurante
        </h1>

        <p className="text-slate-400">
          Controle de pedidos
        </p>

        <div className="mt-6 grid grid-cols-2 gap-2 rounded-lg bg-slate-950 p-1">
          <button
            type="button"
            onClick={() => trocarModo('entrar')}
            className={`rounded-md py-2 font-bold ${modo === 'entrar' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'}`}
          >
            Entrar
          </button>

          <button
            type="button"
            onClick={() => trocarModo('cadastrar')}
            className={`rounded-md py-2 font-bold ${modo === 'cadastrar' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400'}`}
          >
            Criar conta
          </button>
        </div>

        {modo === 'cadastrar' && (
          <>
            <label htmlFor="nome" className="mt-4 block font-bold">
              Nome
            </label>

            <input
              id="nome"
              name="nome"
              value={formulario.nome}
              onChange={handleChange}
              required
              autoComplete="name"
              className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
            />
          </>
        )}

        <label htmlFor="email" className="mt-4 block font-bold">
          E-mail
        </label>

        <input
          id="email"
          type="email"
          name="email"
          value={formulario.email}
          onChange={handleChange}
          required
          autoComplete="email"
          className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
        />

        <label htmlFor="senha" className="mt-4 block font-bold">
          Senha
        </label>

        <input
          id="senha"
          type="password"
          name="senha"
          value={formulario.senha}
          onChange={handleChange}
          required
          minLength={6}
          autoComplete={modo === 'entrar' ? 'current-password' : 'new-password'}
          className="mt-2 w-full rounded-lg border border-slate-700 bg-slate-950 p-3"
        />

        <button
          type="submit"
          disabled={carregando}
          className="mt-6 w-full rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950 disabled:opacity-50"
        >
          {carregando ? 'Aguarde...' : modo === 'entrar' ? 'Entrar' : 'Criar conta'}
        </button>

        {aviso && (
          <Mensagem tipo={aviso.tipo}>
            {aviso.texto}
          </Mensagem>
        )}
      </form>
    </main>
  )
}

export default Login
