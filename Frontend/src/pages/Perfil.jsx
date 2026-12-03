import { useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import UsuarioContext from '../context/UsuarioContext'
import Header from '../components/Header'

const permissoes = {
  admin: [
    'Gerenciar produtos e mesas',
    'Ver todos os pedidos',
    'Mudar o status e excluir pedidos',
    'Registrar pedidos',
  ],
  usuario: [
    'Registrar pedidos',
    'Acompanhar os próprios pedidos',
  ],
}

function Perfil() {
  const usuario = useContext(UsuarioContext)
  const navigate = useNavigate()

  function voltarInicio() {
    navigate('/')
  }

  return (
    <section>
      <h2 className="mb-6 text-2xl font-bold">
        Perfil
      </h2>

      <Header />

      <dl className="rounded-xl border border-slate-800 bg-slate-900 p-4">
        <dt className="text-sm text-slate-400">E-mail</dt>
        <dd>{usuario.email}</dd>

        <dt className="mt-3 text-sm text-slate-400">Cadastrado em</dt>
        <dd>{new Date(usuario.created_at).toLocaleDateString('pt-BR')}</dd>

        <dt className="mt-3 text-sm text-slate-400">O que você pode fazer</dt>
        <dd>
          <ul className="list-inside list-disc">
            {permissoes[usuario.perfil].map((permissao) => (
              <li key={permissao}>{permissao}</li>
            ))}
          </ul>
        </dd>
      </dl>

      <button
        onClick={voltarInicio}
        className="mt-4 rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950"
      >
        Voltar para Início
      </button>
    </section>
  )
}

export default Perfil
