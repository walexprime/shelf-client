import { useState } from 'react'
import { Link } from 'react-router'
import { FaTrash } from 'react-icons/fa'
import { useLists, useCreateList, useDeleteList } from '../queries/lists'
import { getErrorMessage } from '../api/errors'

function ListsPage() {
  const { data: lists, isPending, isError, error } = useLists()
  const create = useCreateList()
  const remove = useDeleteList()
  const [name, setName] = useState('')

  async function handleSubmit(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    try {
      await create.mutateAsync({ name: trimmed })
      setName('')
    } catch {
      // shown below
    }
  }

  function handleDelete(list) {
    if (window.confirm(`Delete the list "${list.name}"? The books stay on your shelf.`)) {
      remove.mutate(list.id)
    }
  }

  return (
    <div className="mx-auto max-w-2xl">
      <h1 className="mb-6 text-2xl font-bold">My lists</h1>

      <form onSubmit={handleSubmit} className="mb-2 flex gap-2">
        <input
          value={name}
          onChange={e => setName(e.target.value)}
          maxLength={80}
          placeholder="New list, e.g. Summer 2026"
          className="flex-1 rounded-md border border-gray-300 px-3 py-2 text-sm focus:ring-2 focus:ring-indigo-300 focus:outline-none"
        />
        <button
          type="submit"
          disabled={create.isPending || !name.trim()}
          className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          Create
        </button>
      </form>
      {create.isError && (
        <p role="alert" className="mb-4 text-sm text-red-600">
          {getErrorMessage(create.error)}
        </p>
      )}

      <div className="mt-6">
        {isPending && <p className="text-gray-500">Loading...</p>}
        {isError && <p className="text-red-600">{getErrorMessage(error)}</p>}

        {lists?.length === 0 && (
          <p className="rounded-xl border border-dashed border-gray-300 p-10 text-center text-gray-500">
            No lists yet. Create your first one above.
          </p>
        )}

        <ul className="space-y-2">
          {lists?.map(list => (
            <li
              key={list.id}
              className="flex items-center justify-between rounded-lg border border-gray-200 bg-white px-4 py-3"
            >
              <Link to={`/lists/${list.id}`} className="font-medium text-indigo-600 hover:underline">
                {list.name}
              </Link>
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-500">
                  {list.bookCount} {list.bookCount === 1 ? 'book' : 'books'}
                </span>
                <button
                  onClick={() => handleDelete(list)}
                  aria-label={`Delete ${list.name}`}
                  className="text-gray-400 hover:text-red-600"
                >
                  <FaTrash size={13} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default ListsPage