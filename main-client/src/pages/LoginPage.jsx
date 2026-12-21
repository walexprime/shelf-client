import { useState } from 'react'
import { Link } from 'react-router'
import { FaBookOpen } from 'react-icons/fa'
import FormField from '../components/Formfield'
import { useLogin } from '../queries/auth'
import { getErrorMessage } from '../api/errors'

const inputClass =
  'rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none'

function LoginPage() {
  const login = useLogin()
  const [form, setForm] = useState({ email: '', password: '' })

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    login.mutate(form) // on success, PublicOnly redirects us
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <h1 className="flex items-center gap-2 text-2xl font-bold text-indigo-600">
          <FaBookOpen /> Shelf
        </h1>
        <p className="text-sm text-gray-500">Log in to your reading list.</p>

        {login.isError && (
          <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {getErrorMessage(login.error)}
          </p>
        )}

        <FormField label="Email" htmlFor="email">
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            value={form.email}
            onChange={handleChange}
            className={inputClass}
          />
        </FormField>

        <FormField label="Password" htmlFor="password">
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            required
            value={form.password}
            onChange={handleChange}
            className={inputClass}
          />
        </FormField>

        <button
          type="submit"
          disabled={login.isPending}
          className="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {login.isPending ? 'Logging in...' : 'Log in'}
        </button>

        <p className="text-center text-sm text-gray-500">
          No account?{' '}
          <Link to="/register" className="text-indigo-600 hover:underline">
            Register
          </Link>
        </p>
      </form>
    </div>
  )
}

export default LoginPage