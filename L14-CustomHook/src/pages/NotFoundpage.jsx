import { Link } from "react-router";

function NotFoundPage() {
  return (
    <div className="py-16 text-center">
      <p className="text-6xl font-bold text-indigp-600">404</p>
      <p className="mt-2 text-2xl font-semibold">Page not found</p>
      <p className="mt-2 text-gray-500">That address dosen't exite</p>
      <Link 
        to="/"
        className="mt-6 inline-block rounded-md bg-indigo-600 px-4 py-2 text-sm text-white hover:bg-indigo-700"
      >
      Go home
      </Link>
    </div>
  )
}

export default NotFoundPage