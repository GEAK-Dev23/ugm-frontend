import { Navigate, useLocation } from 'react-router-dom'
import useAuthStore from '../../store/authStore'

/**
 * Protège les routes membres.
 * Si non connecté → redirige vers /connexion
 * et mémorise la page demandée pour rediriger après connexion.
 */
function AuthGuard({ children }) {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/connexion"
        state={{ from: location }}
        replace
      />
    )
  }

  return children
}

export default AuthGuard
