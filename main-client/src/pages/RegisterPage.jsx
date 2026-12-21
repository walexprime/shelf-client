import { useState } from 'react'
import { Link } from 'react-router'
import { FaBookOpen } from 'react-icons/fa'
import FormField from '../components/Formfield'
import { useRegister } from '../queries/auth'
import { getErrorMessage } from '../api/errors'

const inputClass = hasError =>
  `rounded-md border px-3 py-2 text-sm focus:ring-2 focus:outline-none ${
    hasError
      ? 'border-red-400 focus:ring-red-200'
      : 'border-gray-300 focus:ring-indigo-300'
  }`

function RegisterPage() {
  const register = useRegister()
  const [form, setForm] = useState({ name: '', email: '', password: '' })

  // Per-field messages from the server, e.g. { password: 'must be at least 8 characters' }
  const fieldErrors = register.error?.response?.data?.details ?? {}
  const generalError =
    register.isError && Object.keys(fieldErrors).length === 0
      ? getErrorMessage(register.error) // e.g. 409 "That item already exists" or 429
      : null

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    register.mutate(form)
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-50 px-4">
      <form
        onSubmit={handleSubmit}
        noValidate
        className="w-full max-w-sm space-y-4 rounded-xl border border-gray-200 bg-white p-6 shadow-sm"
      >
        <h1 className="flex items-center gap-2 text-2xl font-bold text-indigo-600">
          <FaBookOpen /> Create account
        </h1>

        {generalError && (
          <p role="alert" className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">
            {generalError}
          </p>
        )}

        <FormField label="Name" htmlFor="name" error={fieldErrors.name}>
          <input
            id="name"
            name="name"
            autoComplete="name"
            value={form.name}
            onChange={handleChange}
            className={inputClass(fieldErrors.name)}
          />
        </FormField>

        <FormField label="Email" htmlFor="email" error={fieldErrors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            value={form.email}
            onChange={handleChange}
            className={inputClass(fieldErrors.email)}
          />
        </FormField>

        <FormField label="Password" htmlFor="password" error={fieldErrors.password}>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            value={form.password}
            onChange={handleChange}
            className={inputClass(fieldErrors.password)}
          />
        </FormField>

        <button
          type="submit"
          disabled={register.isPending}
          className="w-full rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {register.isPending ? 'Creating account...' : 'Register'}
        </button>

        <p className="text-center text-sm text-gray-500">
          Already registered?{' '}
          <Link to="/login" className="text-indigo-600 hover:underline">
            Log in
          </Link>
        </p>
      </form>
    </div>
  )
}

export default RegisterPage