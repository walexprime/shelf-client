import { Link, Navigate, Outlet, useLocation } from 'react-router'
import { useMe } from '../queries/auth'
import { getErrorMessage } from '../api/errors'

function RequireAuth() {
  const { data: user, isPending, isError, error, refetch } = useMe()
  const location = useLocation()

  if (isPending) {
    return <p className="py-24 text-center text-gray-500">Checking your session...</p>
  }

  // The server couldn't be reached at all: not the same as "logged out"
  if (isError) {
    return (
      <div className="flex flex-col items-center gap-3 py-24 text-center">
        <p className="font-semibold text-red-700">Couldn't reach the server</p>
        <p className="text-sm text-gray-600">{getErrorMessage(error)}</p>
        <button
          onClick={() => refetch()}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
        >
          Try again
        </button>
        <Link
          to="/login"
          className="text-sm text-indigo-600 hover:underline"
        >
          Go to login page
        </Link>
      </div>
    )
  }

  if (!user) {
    // Remember where they were headed, so login can send them back
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}

export default RequireAuth