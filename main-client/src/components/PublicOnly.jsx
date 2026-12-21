import { Navigate, Outlet, useLocation } from 'react-router'
import { useMe } from '../queries/auth'

function PublicOnly() {
  const { data: user, isPending } = useMe()
  const location = useLocation()

  if (isPending) return null
  if (user) {
    const destination = location.state?.from?.pathname ?? '/'
    return <Navigate to={destination} replace />
  }
  return <Outlet />
}

export default PublicOnly