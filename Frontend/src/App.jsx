import { useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import { sair as apagarToken } from './api/auth'
import { buscarPerfil } from './api/perfis'
import UsuarioContext from './context/UsuarioContext'
import Layout from './components/Layout'
import Mensagem from './components/Mensagem'
import RotaAdmin from './components/RotaAdmin'
import RotaPrivada from './components/RotaPrivada'
import Inicio from './pages/Inicio'
import Login from './pages/Login'
import Mesas from './pages/Mesas'
import NaoEncontrada from './pages/NaoEncontrada'
import NovoPedido from './pages/NovoPedido'
import Pedidos from './pages/Pedidos'
import Perfil from './pages/Perfil'
import Produtos from './pages/Produtos'

function App() {
  const queryClient = useQueryClient()

  // token (JWT) que a API devolve no login; null = ninguém logado
  const [token, setToken] = useState(() => localStorage.getItem('token'))

  const perfil = useQuery({
    queryKey: ['perfil', token],
    queryFn: buscarPerfil,
    enabled: Boolean(token),
    retry: false,
  })

  function sair() {
    apagarToken()
    queryClient.clear() // o próximo usuário não vê os dados do anterior
    setToken(null)
  }

  if (perfil.isLoading) {
    return (
      <main className="min-h-screen bg-slate-950 p-6 text-white">
        <Mensagem tipo="carregando">Carregando...</Mensagem>
      </main>
    )
  }

  if (perfil.isError) {
    return (
      <main className="min-h-screen bg-slate-950 p-6 text-white">
        <Mensagem tipo="erro">{perfil.error.message}</Mensagem>

        <button
          onClick={sair}
          className="mt-4 rounded-lg bg-cyan-500 px-4 py-2 font-bold text-slate-950"
        >
          Sair
        </button>
      </main>
    )
  }

  const usuario = token ? perfil.data : null

  return (
    <UsuarioContext.Provider value={usuario}>
      <Routes>
        <Route
          path="/login"
          element={usuario ? <Navigate to="/" replace /> : <Login onEntrar={setToken} />}
        />

        <Route
          element={
            <RotaPrivada usuario={usuario}>
              <Layout usuario={usuario} onSair={sair} />
            </RotaPrivada>
          }
        >
          <Route path="/" element={<Inicio />} />
          <Route path="/pedidos" element={<Pedidos />} />
          <Route path="/pedidos/novo" element={<NovoPedido />} />
          <Route path="/perfil" element={<Perfil />} />

          <Route
            path="/produtos"
            element={
              <RotaAdmin usuario={usuario}>
                <Produtos />
              </RotaAdmin>
            }
          />

          <Route
            path="/mesas"
            element={
              <RotaAdmin usuario={usuario}>
                <Mesas />
              </RotaAdmin>
            }
          />

          <Route
            path="*"
            element={<NaoEncontrada />}
          />
        </Route>
      </Routes>
    </UsuarioContext.Provider>
  )
}

export default App
