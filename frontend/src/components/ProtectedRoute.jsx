import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import PageLoader from './PageLoader'

/**
 * Wraps admin-only routes.
 * Shows a loader while checking auth, redirects to /admin/login if not authenticated.
 */
const ProtectedRoute = ({ children }) => {
  const { isAdmin, loading } = useAuth()
  const location = useLocation()

  if (loading) return <PageLoader />

  if (!isAdmin) {
    return <Navigate to="/admin/login" state={{ from: location }} replace />
  }

  return children
}

export default ProtectedRoute
