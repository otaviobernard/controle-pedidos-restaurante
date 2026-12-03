import { Link } from 'react-router-dom'

function NaoEncontrada() {
  return (
    <section>
      <h2 className="text-2xl font-bold text-red-400">
        Página não encontrada
      </h2>

      <Link
        to="/"
        className="mt-4 inline-block text-cyan-400"
      >
        Voltar para Início
      </Link>
    </section>
  )
}

export default NaoEncontrada
