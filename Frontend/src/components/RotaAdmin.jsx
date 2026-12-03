import { Navigate } from 'react-router-dom'

function RotaAdmin({ usuario, children }) {
  if (usuario.perfil !== 'admin') {
    return <Navigate to="/" replace />
  }

  return children
}

export default RotaAdmin
