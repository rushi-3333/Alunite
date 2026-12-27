import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/contexts/AuthContext'

interface ProtectedRouteProps {
  children: React.ReactNode
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
  const { user, loading, userRole } = useAuth()
  const {pathname}=useLocation()

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return <Navigate to="/login" replace />
  }

  const required = {admin:"admin",alumni:"alumni",students:"student"}[pathname.split("/")[1]]
  if(required && !userRole)return <p role="status">Checking permissions…</p>
  if(required && userRole!==required)return <Navigate to="/dashboard" replace />
  return <>{children}</>
}

export default ProtectedRoute